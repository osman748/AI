import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const slugs = [
  "language-french-a1",
  "language-french-a2",
  "language-french-b1",
  "language-french-b2",
  "language-french-c1",
  "language-french-c2",
  "language-arabic-msa",
  "language-arabic-a2",
  "language-arabic-b1",
  "language-arabic-b2",
  "language-arabic-c1",
  "language-arabic-c2",
  "language-mandarin-beginner",
  "language-mandarin-a2",
  "language-mandarin-b1",
  "language-mandarin-b2",
  "language-mandarin-c1",
  "language-mandarin-c2",
  "cs-digital-forensics-foundation"
];
const validQuestion = question => {
  const options = Array.isArray(question.options) ? question.options.map(option => String(option).trim()) : [];
  return question.prompt.trim().length >= 15 &&
    question.correctAnswer.trim().length >= 8 &&
    question.explanation.trim().length >= 20 &&
    options.length >= 3 &&
    new Set(options.map(option => option.toLowerCase())).size === options.length &&
    options.includes(question.correctAnswer);
};

const validLessonQuestion = question => {
  const options = Array.isArray(question.options) ? question.options.map(option => String(option).trim()) : [];
  return question.prompt.trim().length >= 10 &&
    question.correctAnswer.trim().length >= 2 &&
    question.explanation.trim().length >= 1 &&
    options.length >= 3 &&
    new Set(options.map(option => option.toLowerCase())).size === options.length &&
    options.includes(question.correctAnswer);
};

try {
  const courses = await prisma.course.findMany({
    where: { slug: { in: slugs } },
    select: {
      id: true, slug: true, title: true, description: true, published: true, sourceManaged: true,
      _count: { select: { enrollments: true } },
      lessons: {
        orderBy: { position: "asc" },
        select: {
          id: true, title: true, published: true, sourceManaged: true,
          _count: { select: { progress: true, evidence: true, mastery: true } },
          quiz: {
            select: {
              id: true, published: true, sourceManaged: true,
              _count: { select: { attempts: true } },
              questions: { select: { prompt: true, options: true, correctAnswer: true, explanation: true } }
            }
          }
        }
      },
      quizzes: {
        where: { lessonId: null },
        select: {
          id: true, published: true, sourceManaged: true,
          _count: { select: { attempts: true } },
          questions: { orderBy: { position: "asc" }, select: { prompt: true, options: true, correctAnswer: true, explanation: true } }
        }
      },
      assignments: {
        select: { id: true, title: true, instructions: true, published: true, sourceManaged: true, _count: { select: { submissions: true } } }
      }
    }
  });
  const failures = [];
  if (courses.length !== 19) failures.push("Expected 19 supplemental courses; found " + courses.length);
  let lessonTotal = 0;
  let unpublishedCount = 0;
  let publishedCount = 0;
  for (const course of courses) {
    if (!course.sourceManaged) failures.push(course.slug + ": course is not source-managed");
    if (!course.description.startsWith("PROVISIONAL — external review pending.")) failures.push(course.slug + ": missing provisional review notice");
    if (course.lessons.length !== 20) failures.push(course.slug + ": expected 20 lessons; found " + course.lessons.length);
    if (course.quizzes.length !== 1) failures.push(course.slug + ": expected exactly one course mastery quiz; found " + course.quizzes.length);
    if (course.assignments.length !== 1) failures.push(course.slug + ": expected exactly one portfolio/practical assignment; found " + course.assignments.length);
    lessonTotal += course.lessons.length;
    const courseQuiz = course.quizzes[0];
    if (courseQuiz) {
      if (!courseQuiz.sourceManaged) failures.push(course.slug + ": mastery quiz is not source-managed");
      if (courseQuiz.questions.length !== 6) failures.push(course.slug + ": mastery quiz must have exactly six questions");
      if (courseQuiz.questions.some(question => !validQuestion(question))) failures.push(course.slug + ": mastery quiz contains an invalid question or answer key");
    }
    const assignment = course.assignments[0];
    if (assignment) {
      if (!assignment.sourceManaged) failures.push(course.slug + ": assignment is not source-managed");
      if (assignment.instructions.length < 100 || !/rubric/i.test(assignment.instructions)) failures.push(course.slug + ": assignment instructions/rubric are incomplete");
    }
    const states = [course.published, ...course.lessons.map(lesson => lesson.published), ...course.lessons.map(lesson => lesson.quiz?.published), courseQuiz?.published, assignment?.published];
    if (states.some(state => typeof state !== "boolean")) failures.push(course.slug + ": missing course, lesson, quiz or assignment publication state");
    else if (new Set(states).size !== 1) failures.push(course.slug + ": mixed publication state; release must be staged or fully published atomically");
    else if (states[0] === false) unpublishedCount += 1;
    else publishedCount += 1;
    for (const lesson of course.lessons) {
      if (!lesson.sourceManaged) failures.push(course.slug + " / " + lesson.title + ": lesson is not source-managed");
      if (!lesson.quiz || !lesson.quiz.sourceManaged || lesson.quiz.questions.length < 1) failures.push(course.slug + " / " + lesson.title + ": missing source-managed lesson quiz");
      if (lesson.quiz?.questions.some(question => !validLessonQuestion(question))) failures.push(course.slug + " / " + lesson.title + ": lesson quiz has an invalid question or answer key");
      if (!lesson.published && (lesson._count.progress || lesson._count.evidence || lesson._count.mastery || lesson.quiz?._count.attempts)) {
        failures.push(course.slug + " / " + lesson.title + ": unpublished staged lesson unexpectedly has learner activity");
      }
    }
    if (!course.published && course._count.enrollments) failures.push(course.slug + ": unpublished staged course unexpectedly has learner enrollments");
    if (courseQuiz && !courseQuiz.published && courseQuiz._count.attempts) failures.push(course.slug + ": unpublished mastery quiz unexpectedly has attempts");
    if (assignment && !assignment.published && assignment._count.submissions) failures.push(course.slug + ": unpublished assignment unexpectedly has submissions");
  }
  if (lessonTotal !== 380) failures.push("Expected 380 supplemental daily lessons; found " + lessonTotal);
  if (unpublishedCount && publishedCount) failures.push("Some supplemental courses are published while others remain staged; manual reconciliation is required.");
  const forensics = courses.find(course => course.slug === "cs-digital-forensics-foundation");
  if (forensics && (!forensics.description.includes("synthetic training data") || !forensics.description.includes("real-evidence intake"))) {
    failures.push("Digital forensics must disclose synthetic-only practicals and disabled real-evidence intake.");
  }
  if (failures.length) throw new Error(failures.join("\n"));
  console.log("PASS: 19 supplemental courses, 380 daily lessons, 399 lesson/mastery quizzes, 19 assignments and consistent " + (unpublishedCount ? "unpublished staging" : "already-published") + " state.");
} finally {
  await prisma.$disconnect();
}
