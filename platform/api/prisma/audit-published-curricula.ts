import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    include: {
      lessons: { where: { published: true }, include: { quiz: true } },
      quizzes: { where: { published: true } },
      assignments: { where: { published: true } }
    },
    orderBy: [{ year: "asc" }, { discipline: "asc" }]
  });
  const expectedDisciplines = ["Computer Science", "Mathematics", "Physics", "Engineering", "Chemistry", "Biology", "Arts & Humanities", "Social Sciences", "Business & Management"];
  const failures: string[] = [];
  for (let year = 1; year <= 7; year++) {
    for (const discipline of expectedDisciplines) {
      const course = courses.find(item => item.year === year && item.discipline === discipline);
      if (!course) {
        failures.push(`Missing published course: ${discipline}, Year ${year}`);
        continue;
      }
      if (course.lessons.length < 12) failures.push(`${course.slug}: expected at least 12 published lessons, found ${course.lessons.length}`);
      const withoutQuiz = course.lessons.filter(lesson => !lesson.quiz || !lesson.quiz.published);
      if (withoutQuiz.length) failures.push(`${course.slug}: ${withoutQuiz.length} published lessons lack a published lesson-linked quiz`);
      if (!course.quizzes.some(quiz => quiz.lessonId === null)) failures.push(`${course.slug}: missing course-level mastery quiz`);
      if (!course.assignments.length) failures.push(`${course.slug}: missing published assignment`);
    }
  }
  console.log(`Curriculum audit: ${courses.length} published courses checked.`);
  if (failures.length) {
    for (const failure of failures) console.error("FAIL: " + failure);
    throw new Error(`${failures.length} curriculum integrity issue(s) found.`);
  }
  console.log("PASS: seven years across nine disciplines; each course has at least 12 lessons, lesson-linked checks, a course mastery quiz and an assignment.");
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
