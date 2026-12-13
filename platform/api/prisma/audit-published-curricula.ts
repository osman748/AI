import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    include: {
      lessons: { where: { published: true }, include: { quiz: { include: { questions: true } } } },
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
      if (course.lessons.length < 20) failures.push(`${course.slug}: expected at least 20 published lessons, found ${course.lessons.length}`);
      const withoutQuiz = course.lessons.filter(lesson => !lesson.quiz || !lesson.quiz.published);
      if (withoutQuiz.length) failures.push(`${course.slug}: ${withoutQuiz.length} published lessons lack a published lesson-linked quiz`);
      for (const lesson of course.lessons) {
        const questions = lesson.quiz?.questions || [];
        if (!lesson.quiz?.published || questions.length === 0) {
          failures.push(`${course.slug} / ${lesson.title}: lesson assessment has no published questions`);
          continue;
        }
        for (const question of questions) {
          const options = Array.isArray(question.options) ? question.options.map(option => String(option).trim()) : [];
          const distinctOptions = new Set(options.map(option => option.toLowerCase()));
          if (options.length < 3 || distinctOptions.size !== options.length || !options.includes(question.correctAnswer)) {
            failures.push(`${course.slug} / ${lesson.title}: assessment options are incomplete, duplicated or omit the correct answer`);
            break;
          }
          if (question.prompt.trim().length < 15 || question.correctAnswer.trim().length < 8 || question.explanation.trim().length < 20) {
            failures.push(`${course.slug} / ${lesson.title}: assessment prompt, answer or explanation is too thin`);
            break;
          }
          if (/State assumptions, show the reasoning|strongest response is the one that makes its assumptions|skip the assumptions and accept the first plausible conclusion/i.test(`${question.correctAnswer} ${question.explanation}`)) {
            failures.push(`${course.slug} / ${lesson.title}: generic placeholder assessment content remains`);
            break;
          }
        }
      }
      if (!course.quizzes.some(quiz => quiz.lessonId === null)) failures.push(`${course.slug}: missing course-level mastery quiz`);
      if (!course.assignments.length) failures.push(`${course.slug}: missing published assignment`);
    }
  }
  console.log(`Curriculum audit: ${courses.length} published courses checked.`);
  if (failures.length) {
    for (const failure of failures) console.error("FAIL: " + failure);
    throw new Error(`${failures.length} curriculum integrity issue(s) found.`);
  }
  console.log("PASS: seven years across nine disciplines; each course has at least 20 lessons, lesson-linked checks, a course mastery quiz and an assignment.");
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
