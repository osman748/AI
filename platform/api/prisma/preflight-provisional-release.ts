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
    include: { _count: { select: { enrollments: true } } }
  });
  const blocked = [];
  for (const course of courses) {
    if (!course.sourceManaged) blocked.push(course.slug + ": course is not repository-managed");
    if (course._count.enrollments > 0) blocked.push(course.slug + ": learner enrollments already exist");
    const lessons = await prisma.lesson.findMany({
      where: { courseId: course.id },
      include: {
        _count: { select: { progress: true, evidence: true, mastery: true } },
        quiz: { select: { id: true, sourceManaged: true, _count: { select: { attempts: true } } } }
      }
    });
    for (const lesson of lessons) {
      if (!lesson.sourceManaged) blocked.push(course.slug + " / " + lesson.title + ": lesson is not repository-managed");
      if (lesson._count.progress || lesson._count.evidence || lesson._count.mastery) blocked.push(course.slug + " / " + lesson.title + ": learner progress, evidence or mastery exists");
      if (lesson.quiz && (!lesson.quiz.sourceManaged || lesson.quiz._count.attempts > 0)) blocked.push(course.slug + " / " + lesson.title + ": lesson quiz is instructor-managed or has learner attempts");
    }
    const quizzes = await prisma.quiz.findMany({
      where: { courseId: course.id, lessonId: null },
      include: { _count: { select: { attempts: true } } }
    });
    for (const quiz of quizzes) {
      if (!quiz.sourceManaged || quiz._count.attempts > 0) blocked.push(course.slug + ": course mastery quiz is instructor-managed or has learner attempts");
    }
    const assignments = await prisma.assignment.findMany({
      where: { courseId: course.id },
      include: { _count: { select: { submissions: true } } }
    });
    for (const assignment of assignments) {
      if (!assignment.sourceManaged || assignment._count.submissions > 0) blocked.push(course.slug + ": assignment is instructor-managed or has learner submissions");
    }
  }
  if (blocked.length) throw new Error("Provisional release preflight blocked to protect existing ownership/activity:\n" + blocked.join("\n"));
  console.log("PASS: no conflicting instructor-owned content or learner activity in any existing supplemental course record.");
} finally {
  await prisma.$disconnect();
}
