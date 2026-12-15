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
  const courses = await prisma.course.findMany({
    where: { slug: { in: slugs } },
    include: {
      _count: { select: { enrollments: true } },
      lessons: { select: { published: true, sourceManaged: true, _count: { select: { progress: true, evidence: true, mastery: true } }, quiz: { select: { published: true, sourceManaged: true, _count: { select: { attempts: true } } } } } },
      quizzes: { where: { lessonId: null }, select: { published: true, sourceManaged: true, _count: { select: { attempts: true } } } },
      assignments: { select: { published: true, sourceManaged: true, _count: { select: { submissions: true } } } }
    }
  });
  let alreadyPublished = false;
  if (courses.length === 19) {
    const states = [];
    for (const course of courses) {
      states.push(course.published);
      for (const lesson of course.lessons) {
        states.push(lesson.published);
        if (lesson.quiz) states.push(lesson.quiz.published);
      }
      for (const quiz of course.quizzes) states.push(quiz.published);
      for (const assignment of course.assignments) states.push(assignment.published);
    }
    if (states.some(state => typeof state !== "boolean") || new Set(states).size !== 1) {
      throw new Error("Existing supplemental courses have mixed publication states; refusing to import or publish a partial release.");
    }
    alreadyPublished = states[0] === true;
  } else if (courses.some(course => course.published)) {
    throw new Error("Some supplemental courses are published while other course records are missing; manual reconciliation is required.");
  }

  if (alreadyPublished) {
    console.log("PASS: all 19 supplemental courses are already fully published; learner activity will be preserved and no preflight mutation is required.");
  } else {
    const blocked = [];
    for (const course of courses) {
      if (!course.sourceManaged) blocked.push(course.slug + ": course is not repository-managed");
      if (course._count.enrollments > 0) blocked.push(course.slug + ": learner enrollments already exist");
      for (const lesson of course.lessons) {
        if (!lesson.sourceManaged) blocked.push(course.slug + ": a lesson is not repository-managed");
        if (lesson._count.progress || lesson._count.evidence || lesson._count.mastery) blocked.push(course.slug + ": lesson progress, evidence or mastery exists");
        if (lesson.quiz && (!lesson.quiz.sourceManaged || lesson.quiz._count.attempts > 0)) blocked.push(course.slug + ": a lesson quiz is instructor-managed or has learner attempts");
      }
      for (const quiz of course.quizzes) {
        if (!quiz.sourceManaged || quiz._count.attempts > 0) blocked.push(course.slug + ": course mastery quiz is instructor-managed or has learner attempts");
      }
      for (const assignment of course.assignments) {
        if (!assignment.sourceManaged || assignment._count.submissions > 0) blocked.push(course.slug + ": assignment is instructor-managed or has learner submissions");
      }
    }
    if (blocked.length) throw new Error("Provisional release preflight blocked to protect existing ownership/activity:\n" + blocked.join("\n"));
    console.log("PASS: no conflicting instructor-owned content or learner activity in existing supplemental course records.");
  }
} finally {
  await prisma.$disconnect();
}
