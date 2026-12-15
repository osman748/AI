import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    select: {
      slug: true,
      description: true,
      year: true,
      discipline: true,
      lessons: {
        where: { published: true },
        select: {
          title: true,
          quiz: { select: { published: true, questions: { select: { options: true, correctAnswer: true, prompt: true, explanation: true } } } }
        }
      },
      quizzes: { where: { published: true }, select: { lessonId: true, _count: { select: { questions: true } }, questions: { select: { prompt: true, options: true, correctAnswer: true, explanation: true } } } },
      assignments: { where: { published: true }, select: { id: true } }
    },
    orderBy: [{ year: "asc" }, { discipline: "asc" }]
  });
  const expectedDisciplines = ["Computer Science", "Mathematics", "Physics", "Engineering", "Chemistry", "Biology", "Arts & Humanities", "Social Sciences", "Business & Management"];
  const failures: string[] = [];
  for (let year = 1; year <= 7; year++) {
    for (const discipline of expectedDisciplines) {
      const course = courses.find(item => item.year === year && item.discipline === discipline && item.slug !== "cs-digital-forensics-foundation" && (year !== 7 || discipline !== "Computer Science" || item.slug === "year-7-common-research-capstone"));
      if (!course) {
        failures.push(`Missing published course: ${discipline}, Year ${year}`);
        continue;
      }
      if (year === 7 && discipline === "Computer Science" ? course.lessons.length !== 20 : course.lessons.length < 20) failures.push(`${course.slug}: expected ${year === 7 && discipline === "Computer Science" ? "exactly 20" : "at least 20"} published lessons, found ${course.lessons.length}`);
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

  const specialistTracks = courses.filter(course => course.year === 7 && course.discipline === "Computer Science" && course.slug.startsWith("year-7-track-"));
  if (specialistTracks.length !== 5) failures.push("Computer Science Year 7: expected five separately published specialist studios, found " + specialistTracks.length);
  for (const course of specialistTracks) {
    if (course.lessons.length !== 10) failures.push(course.slug + ": expected exactly 10 published specialist lessons, found " + course.lessons.length);
    const withoutQuiz = course.lessons.filter(lesson => !lesson.quiz || !lesson.quiz.published);
    if (withoutQuiz.length) failures.push(course.slug + ": " + withoutQuiz.length + " published specialist lessons lack a published lesson-linked quiz");
    for (const lesson of course.lessons) {
      const questions = lesson.quiz?.questions || [];
      if (!questions.length) { failures.push(course.slug + " / " + lesson.title + ": specialist lesson quiz has no questions"); continue; }
      for (const question of questions) {
        const options = Array.isArray(question.options) ? question.options.map(option => String(option).trim()) : [];
        const distinctOptions = new Set(options.map(option => option.toLowerCase()));
        if (options.length < 3 || distinctOptions.size !== options.length || !options.includes(question.correctAnswer)) {
          failures.push(course.slug + " / " + lesson.title + ": specialist assessment options are incomplete, duplicated or omit the correct answer");
          break;
        }
        if (question.prompt.trim().length < 15 || question.correctAnswer.trim().length < 8 || question.explanation.trim().length < 20) {
          failures.push(course.slug + " / " + lesson.title + ": specialist assessment prompt, answer or explanation is too thin");
          break;
        }
      }
    }
    if (!course.quizzes.some(quiz => quiz.lessonId === null)) failures.push(course.slug + ": missing course-level mastery quiz");
    if (!course.assignments.length) failures.push(course.slug + ": missing specialist capstone assignment");
  }
  const provisionalSlugs = [
    "language-french-a1", "language-french-a2", "language-french-b1", "language-french-b2", "language-french-c1", "language-french-c2",
    "language-arabic-msa", "language-arabic-a2", "language-arabic-b1", "language-arabic-b2", "language-arabic-c1", "language-arabic-c2",
    "language-mandarin-beginner", "language-mandarin-a2", "language-mandarin-b1", "language-mandarin-b2", "language-mandarin-c1", "language-mandarin-c2",
    "cs-digital-forensics-foundation"
  ];
  const provisionalPublishedCount = await prisma.course.count({ where: { slug: { in: provisionalSlugs }, published: true } });
  const expectFullSupplementalRelease = provisionalPublishedCount === provisionalSlugs.length;
  if (provisionalPublishedCount > 0 && !expectFullSupplementalRelease) {
    failures.push(`Partial provisional publication detected: ${provisionalPublishedCount} of ${provisionalSlugs.length} supplemental courses are published.`);
  }
  if (expectFullSupplementalRelease) {
    for (const slug of provisionalSlugs) {
    const course = courses.find(item => item.slug === slug);
    if (!course) { failures.push("Missing provisionally published supplemental course: " + slug); continue; }
    if (!course.description.startsWith("PROVISIONAL — external review pending.")) failures.push(slug + ": public description must disclose provisional review status.");
    if (course.lessons.length !== 20) failures.push(slug + ": expected exactly 20 published daily lessons, found " + course.lessons.length);
    for (const lesson of course.lessons) {
      const questions = lesson.quiz?.questions || [];
      if (!lesson.quiz?.published || !questions.length) failures.push(slug + " / " + lesson.title + ": missing published lesson-specific assessment.");
      for (const question of questions) {
        const options = Array.isArray(question.options) ? question.options.map(option => String(option).trim()) : [];
        if (options.length < 3 || new Set(options.map(option => option.toLowerCase())).size !== options.length || !options.includes(question.correctAnswer)) {
          failures.push(slug + " / " + lesson.title + ": lesson assessment options are invalid.");
          break;
        }
      }
    }
    const courseQuiz = course.quizzes.find(quiz => quiz.lessonId === null);
    if (!courseQuiz || courseQuiz._count.questions < 6) failures.push(slug + ": course mastery quiz must contain at least six published questions.");
    for (const question of courseQuiz?.questions || []) {
      const options = Array.isArray(question.options) ? question.options.map(option => String(option).trim()) : [];
      if (question.prompt.trim().length < 15 || question.correctAnswer.trim().length < 8 || question.explanation.trim().length < 20 || options.length !== 4 || new Set(options.map(option => option.toLowerCase())).size !== 4 || !options.includes(question.correctAnswer)) {
        failures.push(slug + ": course mastery quiz contains an incomplete or invalid question.");
        break;
      }
    }
    if (!course.assignments.length) failures.push(slug + ": missing published applied-learning assignment.");
    }
  }
  const expectedPublishedCourseCount = expectFullSupplementalRelease ? 87 : 68;
  if (courses.length !== expectedPublishedCourseCount) failures.push("Expected " + expectedPublishedCourseCount + " published courses for the current release state, found " + courses.length + ".");
  const forensics = courses.find(course => course.slug === "cs-digital-forensics-foundation");
  if (forensics && (!forensics.description.includes("synthetic training data") || !forensics.description.includes("real-evidence intake"))) {
    failures.push("Digital forensics must disclose synthetic-only practicals and disabled real-evidence intake.");
  }
  console.log(`Curriculum audit: ${courses.length} published courses checked.`);
  if (failures.length) {
    for (const failure of failures) console.error("FAIL: " + failure);
    throw new Error(`${failures.length} curriculum integrity issue(s) found.`);
  }
  console.log("PASS: seven years across nine disciplines; Year 7 CS has a 20-lesson common core and five separate 10-lesson electives, all with assessments and assignments.");
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
