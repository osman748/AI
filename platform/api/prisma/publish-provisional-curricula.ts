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

try {
  await prisma.$transaction(async tx => {
    const courses = await tx.course.findMany({
      where: { slug: { in: slugs } },
      include: {
        _count: { select: { enrollments: true } },
        lessons: {
          select: {
            id: true, published: true, sourceManaged: true,
            _count: { select: { progress: true, evidence: true, mastery: true } },
            quiz: { select: { id: true, published: true, sourceManaged: true, _count: { select: { attempts: true } } } }
          }
        },
        quizzes: {
          where: { lessonId: null },
          select: { id: true, published: true, sourceManaged: true, _count: { select: { attempts: true } } }
        },
        assignments: {
          select: { id: true, published: true, sourceManaged: true, _count: { select: { submissions: true } } }
        }
      }
    });
    if (courses.length !== 19) throw new Error("Expected 19 supplemental courses before atomic publication; found " + courses.length);
    const states = [];
    for (const course of courses) {
      states.push(course.published);
      for (const lesson of course.lessons) {
        states.push(lesson.published);
        if (!lesson.quiz) throw new Error(course.slug + ": lesson is missing its quiz");
        states.push(lesson.quiz.published);
      }
      for (const quiz of course.quizzes) states.push(quiz.published);
      for (const assignment of course.assignments) states.push(assignment.published);
    }
    if (states.some(state => typeof state !== "boolean")) throw new Error("A supplemental record is missing a publication state.");
    const uniqueStates = new Set(states);
    if (uniqueStates.size !== 1) throw new Error("Mixed publication states detected; refusing partial release.");
    if (states[0] === true) {
      console.log("All supplemental records are already published; atomic publication is an idempotent no-op.");
      return;
    }
    const courseIds = courses.map(course => course.id);
    for (const course of courses) {
      if (!course.sourceManaged || course._count.enrollments > 0) throw new Error(course.slug + ": course ownership or learner activity prevents release.");
      if (course.lessons.length !== 20) throw new Error(course.slug + ": expected 20 lessons before release.");
      if (course.quizzes.length !== 1 || course.quizzes[0]._count.attempts > 0 || !course.quizzes[0].sourceManaged) throw new Error(course.slug + ": course mastery quiz is missing, instructor-managed or has learner attempts.");
      if (course.assignments.length !== 1 || course.assignments[0]._count.submissions > 0 || !course.assignments[0].sourceManaged) throw new Error(course.slug + ": assignment is missing, instructor-managed or has learner submissions.");
      for (const lesson of course.lessons) {
        if (!lesson.sourceManaged || lesson._count.progress || lesson._count.evidence || lesson._count.mastery) throw new Error(course.slug + ": lesson ownership or learner activity prevents release.");
        if (!lesson.quiz.sourceManaged || lesson.quiz._count.attempts > 0) throw new Error(course.slug + ": lesson quiz ownership or learner activity prevents release.");
      }
    }
    const courseResult = await tx.course.updateMany({ where: { id: { in: courseIds }, sourceManaged: true, published: false }, data: { published: true } });
    const lessonResult = await tx.lesson.updateMany({ where: { courseId: { in: courseIds }, sourceManaged: true, published: false }, data: { published: true } });
    const quizResult = await tx.quiz.updateMany({ where: { courseId: { in: courseIds }, sourceManaged: true, published: false }, data: { published: true } });
    const assignmentResult = await tx.assignment.updateMany({ where: { courseId: { in: courseIds }, sourceManaged: true, published: false }, data: { published: true } });
    if (courseResult.count !== 19 || lessonResult.count !== 380 || quizResult.count !== 399 || assignmentResult.count !== 19) {
      throw new Error("Atomic publication counts do not match the expected release inventory; transaction will roll back.");
    }
    console.log("Atomic publication staged and committed: 19 courses, 380 lessons, 399 quizzes and 19 assignments.");
  }, { maxWait: 10000, timeout: 120000 });
} finally {
  await prisma.$disconnect();
}
