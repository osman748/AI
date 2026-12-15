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
  const question = lesson.quiz.questions[0];
  assert.ok(question, "First imported lesson quiz must contain a question");
  const assignment = await prisma.assignment.findFirst({ where: { courseId: course.id } });
  assert.ok(assignment, "Supplemental course assignment must exist");

  const instructor = await prisma.user.create({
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

  await prisma.course.update({ where: { id: course.id }, data: { title: "Instructor-edited course title", published: true } });
  await prisma.lesson.update({
    where: { id: lesson.id },
    data: { title: "Instructor-edited lesson title", summary: "Instructor-authored summary", body: "INSTRUCTOR_EDIT_MARKER", published: true }
  });
  await prisma.quiz.update({
    where: { id: lesson.quiz.id },
    data: { title: "Instructor-edited quiz title", description: "Instructor-authored quiz description", published: true }
  });
  await prisma.quizQuestion.update({
    where: { id: question.id },
    data: { prompt: "INSTRUCTOR_EDIT_MARKER: instructor-authored assessment prompt" }
  });
  await prisma.assignment.update({
    where: { id: assignment.id },
    data: { instructions: "INSTRUCTOR_EDIT_MARKER: instructor-authored assignment instructions", published: true }
  });

  const staleLesson = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: "Instructor-created supplemental lesson",
      summary: "Synthetic instructor-owned record",
      body: "Must remain present even when the importer reasserts the unpublished release gate.",
      position: 999,
      published: true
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

  const afterCourse = await prisma.course.findUnique({ where: { id: course.id } });
  const afterLesson = await prisma.lesson.findUnique({ where: { id: lesson.id }, include: { quiz: { include: { questions: { orderBy: { position: "asc" } } } } } });
  const afterAssignment = await prisma.assignment.findUnique({ where: { id: assignment.id } });

  assert.equal(afterCourse?.title, "French — Beginner A1-aligned Foundation", "Importer should reapply repository-managed course metadata");
  assert.equal(afterCourse?.published, false, "Supplemental course release gate must remain closed");
  assert.notEqual(afterLesson?.title, "Instructor-edited lesson title", "Importer currently overwrites instructor-edited lesson title");
  assert.notEqual(afterLesson?.body, "INSTRUCTOR_EDIT_MARKER", "Importer currently overwrites instructor-edited lesson body");
  assert.notEqual(afterLesson?.body, expectedLessonBody, "The source lesson should be restored from curriculum markdown");
  assert.equal(afterLesson?.published, false, "Supplemental lesson must remain unpublished");
  assert.notEqual(afterLesson?.quiz?.title, "Instructor-edited quiz title", "Importer currently overwrites instructor-edited quiz metadata");
  assert.ok(!afterLesson?.quiz?.questions[0]?.prompt.includes("INSTRUCTOR_EDIT_MARKER"), "Importer currently overwrites instructor-edited assessment prompts");
  assert.notEqual(afterLesson?.quiz?.questions[0]?.prompt, expectedQuestionPrompt, "Assessment prompt should be restored from the source curriculum");
  assert.equal(afterLesson?.quiz?.published, false, "Supplemental quiz must remain unpublished");
  assert.notEqual(afterAssignment?.instructions, "INSTRUCTOR_EDIT_MARKER: instructor-authored assignment instructions", "Importer currently overwrites supplemental assignment instructions");
  assert.equal(afterAssignment?.published, false, "Supplemental assignment must remain unpublished");

  assert.ok(await prisma.lesson.findUnique({ where: { id: staleLesson.id } }), "Importer must not delete instructor-created lesson rows");
  assert.equal((await prisma.lesson.findUnique({ where: { id: staleLesson.id } }))?.published, false, "Stale supplemental lesson must be unpublished");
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

  console.log("PASS: repeat import is row-count idempotent and preserves synthetic learner enrollment, progress, submission, quiz attempt and answer.");
  console.log("RISK CONFIRMED: repository import overwrites instructor-edited lesson, assessment and assignment content and reasserts the supplemental unpublished gate. This is a characterization test, not a claim that instructor edits are protected.");
} finally {
  await prisma.$disconnect();
}
