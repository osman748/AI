import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";

const databaseUrl = process.env.DATABASE_URL;
assert.ok(databaseUrl, "DATABASE_URL is required");
const parsedUrl = new URL(databaseUrl);
assert.ok(["localhost", "127.0.0.1", "::1"].includes(parsedUrl.hostname), "Refusing to run against a non-local database");
assert.equal(parsedUrl.pathname.replace(/^\//, ""), "nova_import_test", "Refusing to run unless the database is named nova_import_test");

const prisma = new PrismaClient();

function runImporter(label) {
  console.log(`Running curriculum importer: ${label}`);
  execFileSync("npm", ["run", "db:import-curricula"], {
    cwd: process.cwd(),
    env: process.env,
    stdio: "inherit"
  });
}

try {
  const course = await prisma.course.findUnique({ where: { slug: "language-french-a1" } });
  assert.ok(course, "French supplemental course must exist after the initial import");
  const lesson = await prisma.lesson.findFirst({
    where: { courseId: course.id, position: 1 },
    include: { quiz: { include: { questions: { orderBy: { position: "asc" } } } } }
  });
  assert.ok(lesson?.quiz, "First imported lesson and its quiz must exist");
  assert.equal(course.sourceManaged, true, "New supplemental courses must be marked repository-managed");
  assert.equal(lesson.sourceManaged, true, "New imported lessons must be marked repository-managed");
  assert.equal(lesson.quiz.sourceManaged, true, "New imported quizzes must be marked repository-managed");
  const question = lesson.quiz.questions[0];
  assert.ok(question, "First imported lesson quiz must contain a question");
  assert.equal(question.sourceManaged, true, "New imported questions must be marked repository-managed");
  const assignment = await prisma.assignment.findFirst({ where: { courseId: course.id } });
  assert.ok(assignment, "Supplemental course assignment must exist");
  assert.equal(assignment.sourceManaged, true, "New imported assignments must be marked repository-managed");

  // A missing assessment may be created for an instructor-owned lesson without
  // taking ownership of or replacing the instructor's lesson content.
  const foundationsCourse = await prisma.course.findUnique({ where: { slug: "year-1-programming-foundations" } });
  assert.ok(foundationsCourse, "Year 1 programming foundations course must exist");
  const foundationsLesson = await prisma.lesson.findFirst({
    where: { courseId: foundationsCourse.id, position: 1 },
    include: { quiz: true }
  });
  assert.ok(foundationsLesson, "Synthetic instructor-owned foundation lesson must exist");
  if (foundationsLesson.quiz) {
    assert.equal(await prisma.quizAttempt.count({ where: { quizId: foundationsLesson.quiz.id } }), 0, "Fixture lesson quiz must have no learner attempts before deletion");
    await prisma.quiz.delete({ where: { id: foundationsLesson.quiz.id } });
  }
  await prisma.lesson.update({
    where: { id: foundationsLesson.id },
    data: { title: "Instructor-owned foundation lesson", summary: "Instructor-owned summary", body: "INSTRUCTOR_OWNED_FOUNDATION_MARKER", sourceManaged: false, published: true }
  });

  await prisma.user.create({
    data: {
      name: "Synthetic Instructor",
      email: "curriculum-import-instructor@example.invalid",
      passwordHash: "synthetic-fixture-not-a-real-credential",
      role: "INSTRUCTOR"
    }
  });
  const learner = await prisma.user.create({
    data: {
      name: "Synthetic Learner",
      email: "curriculum-import-learner@example.invalid",
      passwordHash: "synthetic-fixture-not-a-real-credential",
      role: "LEARNER"
    }
  });

  await prisma.course.update({ where: { id: course.id }, data: { title: "Instructor-edited course title", published: true, sourceManaged: false } });
  await prisma.lesson.update({
    where: { id: lesson.id },
    data: { title: "Instructor-edited lesson title", summary: "Instructor-authored summary", body: "INSTRUCTOR_EDIT_MARKER", published: true, sourceManaged: false }
  });
  await prisma.quiz.update({
    where: { id: lesson.quiz.id },
    data: { title: "Instructor-edited quiz title", description: "Instructor-authored quiz description", published: true, sourceManaged: false }
  });
  await prisma.quizQuestion.update({
    where: { id: question.id },
    data: { prompt: "INSTRUCTOR_EDIT_MARKER: instructor-authored assessment prompt", sourceManaged: false }
  });
  await prisma.assignment.update({
    where: { id: assignment.id },
    data: { instructions: "INSTRUCTOR_EDIT_MARKER: instructor-authored assignment instructions", published: true, sourceManaged: false }
  });

  const staleLesson = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: "Instructor-created supplemental lesson",
      summary: "Synthetic instructor-owned record",
      body: "Must remain present even when the importer reasserts the unpublished release gate.",
      position: 999,
      published: true,
      sourceManaged: false
    }
  });

  const enrollment = await prisma.enrollment.create({ data: { userId: learner.id, courseId: course.id, status: "ACTIVE" } });
  const progress = await prisma.lessonProgress.create({
    data: { userId: learner.id, lessonId: lesson.id, completed: true, completedAt: new Date("2026-12-01T12:00:00.000Z") }
  });
  const submission = await prisma.submission.create({
    data: { assignmentId: assignment.id, learnerId: learner.id, content: "Synthetic learner submission; preserve exactly." }
  });
  const attempt = await prisma.quizAttempt.create({
    data: { quizId: lesson.quiz.id, userId: learner.id, score: 2, totalPoints: 2 }
  });
  const answer = await prisma.quizAnswer.create({
    data: { attemptId: attempt.id, questionId: question.id, answer: question.correctAnswer, isCorrect: true, pointsAwarded: 2 }
  });

  const expectedLessonBody = lesson.body;
  const expectedQuestionPrompt = question.prompt;
  runImporter("repeat run against populated synthetic database");

  const repairedFoundationLesson = await prisma.lesson.findUnique({
    where: { id: foundationsLesson.id },
    include: { quiz: { include: { questions: true } } }
  });
  assert.equal(repairedFoundationLesson?.title, "Instructor-owned foundation lesson", "Importer must not replace instructor-owned lesson title while creating a missing quiz");
  assert.equal(repairedFoundationLesson?.body, "INSTRUCTOR_OWNED_FOUNDATION_MARKER", "Importer must not replace instructor-owned lesson body while creating a missing quiz");
  assert.equal(repairedFoundationLesson?.sourceManaged, false, "Creating a missing quiz must not transfer lesson ownership");
  assert.equal(repairedFoundationLesson?.published, true, "Creating a missing quiz must not change instructor publication state");
  assert.equal(repairedFoundationLesson?.quiz?.sourceManaged, true, "A missing importer-generated assessment must be marked repository-managed");
  assert.ok((repairedFoundationLesson?.quiz?.questions.length || 0) > 0, "A missing assessment must be populated with questions");

  const afterCourse = await prisma.course.findUnique({ where: { id: course.id } });
  const afterLesson = await prisma.lesson.findUnique({ where: { id: lesson.id }, include: { quiz: { include: { questions: { orderBy: { position: "asc" } } } } } });
  const afterAssignment = await prisma.assignment.findUnique({ where: { id: assignment.id } });

  assert.equal(afterCourse?.title, "Instructor-edited course title", "Importer must preserve instructor-owned course metadata");
  assert.equal(afterCourse?.published, true, "Importer must not silently change an instructor's course release decision");
  assert.equal(afterCourse?.sourceManaged, false, "Instructor-edited course ownership must remain explicit");
  assert.equal(afterLesson?.title, "Instructor-edited lesson title", "Importer must preserve instructor-owned lesson titles");
  assert.equal(afterLesson?.summary, "Instructor-authored summary", "Importer must preserve instructor-owned lesson summaries");
  assert.equal(afterLesson?.body, "INSTRUCTOR_EDIT_MARKER", "Importer must preserve instructor-owned lesson content");
  assert.equal(afterLesson?.published, true, "Importer must not silently unpublish instructor-owned lessons");
  assert.equal(afterLesson?.quiz?.title, "Instructor-edited quiz title", "Importer must preserve instructor-owned quiz metadata");
  assert.ok(afterLesson?.quiz?.questions[0]?.prompt.includes("INSTRUCTOR_EDIT_MARKER"), "Importer must preserve instructor-owned assessment prompts");
  assert.equal(afterLesson?.quiz?.published, true, "Importer must not silently unpublish instructor-owned quizzes");
  assert.equal(afterAssignment?.instructions, "INSTRUCTOR_EDIT_MARKER: instructor-authored assignment instructions", "Importer must preserve instructor-owned assignment instructions");
  assert.equal(afterAssignment?.published, true, "Importer must not silently unpublish instructor-owned assignments");
  assert.equal(afterAssignment?.sourceManaged, false, "Instructor-edited assignment ownership must remain explicit");

  assert.ok(await prisma.lesson.findUnique({ where: { id: staleLesson.id } }), "Importer must not delete instructor-created lesson rows");
  assert.equal((await prisma.lesson.findUnique({ where: { id: staleLesson.id } }))?.published, true, "Importer must not change instructor-created lesson publication state");
  assert.deepEqual(await prisma.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment, "Learner enrollment must be preserved");
  assert.deepEqual(await prisma.lessonProgress.findUnique({ where: { id: progress.id } }), progress, "Learner lesson progress must be preserved");
  assert.deepEqual(await prisma.submission.findUnique({ where: { id: submission.id } }), submission, "Learner assignment submission must be preserved");
  assert.deepEqual(await prisma.quizAttempt.findUnique({ where: { id: attempt.id } }), attempt, "Learner quiz attempt must be preserved");
  assert.deepEqual(await prisma.quizAnswer.findUnique({ where: { id: answer.id } }), answer, "Learner quiz answer must be preserved");

  const countsAfterFirstRepeat = await prisma.$transaction([
    prisma.lesson.count({ where: { courseId: course.id } }),
    prisma.quiz.count({ where: { courseId: course.id } }),
    prisma.assignment.count({ where: { courseId: course.id } }),
    prisma.quizQuestion.count({ where: { quiz: { courseId: course.id } } })
  ]);

  runImporter("third run to verify repeat-run idempotency");
  const countsAfterSecondRepeat = await prisma.$transaction([
    prisma.lesson.count({ where: { courseId: course.id } }),
    prisma.quiz.count({ where: { courseId: course.id } }),
    prisma.assignment.count({ where: { courseId: course.id } }),
    prisma.quizQuestion.count({ where: { quiz: { courseId: course.id } } })
  ]);
  assert.deepEqual(countsAfterSecondRepeat, countsAfterFirstRepeat, "Repeated import must not keep creating curriculum rows");

  console.log("PASS: repeat import is row-count idempotent, preserves instructor-owned course/lesson/quiz/question/assignment edits and publication decisions, and preserves learner enrollment, progress, submission, quiz attempt and answer.");
  console.log("PASS: newly imported content carries explicit repository ownership; instructor-owned and learner-used records are not overwritten or deleted.");
} finally {
  await prisma.$disconnect();
}
