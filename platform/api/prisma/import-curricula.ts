import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { extendedCourses } from "./extended-courses.js";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Curriculum markdown is part of the deployed application content; import it on every API release.
// Keep this importer release coupled to curriculum markdown commits so Render re-imports the latest lessons.
const prisma = new PrismaClient();
const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "../../..");
const courses: Array<{ year: number; slug: string; files: string[]; mode: "day"; discipline?: string; prefix?: string }> = [
  { year: 1, slug: "year-1-programming-foundations", files: ["lessons/year-1/README.md"], mode: "day" },
  { year: 2, slug: "year-2-programming-data-structures", files: ["lessons/year-2/README.md"], mode: "day" },
  { year: 3, slug: "year-3-operating-systems-networks", files: ["lessons/year-3/README.md"], mode: "day" },
  { year: 4, slug: "year-4-computation-language-engineering", files: ["lessons/year-4/README.md"], mode: "day" },
  { year: 5, slug: "year-5-application-cloud-engineering", files: ["lessons/year-5/README.md"], mode: "day" },
  { year: 6, slug: "year-6-advanced-systems-ai-security", files: ["lessons/year-6/DAILY-CURRICULUM.md"], mode: "day" },
  { year: 7, slug: "year-7-common-research-capstone", files: ["lessons/year-7/CS-COMMON-RESEARCH-CAPSTONE.md"], mode: "day", prefix: "Common core · " },
  { year: 7, slug: "year-7-track-a-enterprise-databases", files: ["lessons/year-7/track-a.md"], mode: "day" },
  { year: 7, slug: "year-7-track-b-bioinformatics", files: ["lessons/year-7/track-b.md"], mode: "day" },
  { year: 7, slug: "year-7-track-c1-cybersecurity", files: ["lessons/year-7/track-c1.md"], mode: "day" },
  { year: 7, slug: "year-7-track-c2-embedded-systems", files: ["lessons/year-7/track-c2.md"], mode: "day" },
  { year: 7, slug: "year-7-track-c3-graphics-gpu", files: ["lessons/year-7/track-c3.md"], mode: "day" },
  { year: 1, slug: "mathematics-foundations", files: ["lessons/mathematics/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "physics-foundations", files: ["lessons/physics/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "engineering-foundations", files: ["lessons/engineering/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "chemistry-foundations", files: ["lessons/chemistry/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "biology-foundations", files: ["lessons/biology/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "arts-humanities-foundations", files: ["lessons/arts-humanities/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "social-sciences-foundations", files: ["lessons/social-sciences/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "business-management-foundations", files: ["lessons/business-management/FOUNDATIONS.md"], mode: "day" },
  { year: 2, slug: "mathematics-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Mathematics" },
  { year: 2, slug: "physics-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Physics" },
  { year: 2, slug: "engineering-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Engineering" },
  { year: 2, slug: "chemistry-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Chemistry" },
  { year: 2, slug: "biology-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Biology" },
  { year: 2, slug: "arts-humanities-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Arts & Humanities" },
  { year: 2, slug: "social-sciences-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Social Sciences" },
  { year: 2, slug: "business-management-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Business & Management" }
];
const facultyYearSevenExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-7/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-7/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-7/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-7/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-7/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-7/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-7/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-7/TEACHING-EXPANSION.md"
};
const facultyYearSixExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-6/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-6/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-6/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-6/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-6/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-6/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-6/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-6/TEACHING-EXPANSION.md"
};
const facultyYearFiveExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-5/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-5/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-5/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-5/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-5/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-5/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-5/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-5/TEACHING-EXPANSION.md"
};
const facultyYearFourExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-4/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-4/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-4/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-4/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-4/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-4/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-4/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-4/TEACHING-EXPANSION.md"
};
const facultyYearThreeExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-3/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-3/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-3/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-3/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-3/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-3/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-3/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-3/TEACHING-EXPANSION.md"
};

for (const course of extendedCourses) {
  const facultyExpansion = course.year === 3 && course.discipline
    ? facultyYearThreeExpansions[course.discipline]
    : course.year === 4 && course.discipline
      ? facultyYearFourExpansions[course.discipline]
      : course.year === 5 && course.discipline
        ? facultyYearFiveExpansions[course.discipline]
        : course.year === 6 && course.discipline
          ? facultyYearSixExpansions[course.discipline]
          : course.year === 7 && course.discipline
            ? facultyYearSevenExpansions[course.discipline]
            : undefined;
  courses.push({
    year: course.year,
    slug: course.slug,
    files: [facultyExpansion || `lessons/interdisciplinary/year-${course.year}/DAILY-CURRICULUM.md`],
    mode: "day",
    discipline: facultyExpansion ? undefined : course.discipline,
    prefix: facultyExpansion && course.discipline ? `${course.discipline} · ` : undefined
  });
}

function extractSections(markdown, mode, prefix = "") {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const sections = [];
  let current = null;
  const isHeading = mode === "day"
    ? /^#{2,3}\s+.*\bDay\s+\d+\s*(?::|[—–-])/i
    : /^##\s+(?:(?:Module|Quarter|Track|Specialisation|Specialization|Capstone|Research)\b|\d+\.)/i;
  const isCourseBoundary = /^#{1,2}\s+(?:Unit\s+\d+|Integrated capstone|Assessment and progression|Assessment rubric|Course assessment rubric|References and access notes|Faculty release checklist)\b/i;
  for (const line of lines) {
    if (isHeading.test(line)) {
      if (current && current.body.trim()) sections.push(current);
      current = { title: prefix + line.replace(/^#{2,3}\s+/, "").trim(), body: line + "\n" };
    } else if (current && isCourseBoundary.test(line)) {
      sections.push(current);
      current = null;
    } else if (current) {
      current.body += line + "\n";
    }
  }
  if (current && current.body.trim()) sections.push(current);
  return sections;
}

type AssessmentQuestion = { prompt: string; answer: string; explanation: string; options: string[] };

function cleanAssessmentText(value: string, limit = 320): string {
  return value.replace(/\r/g, " ").replace(/\s+/g, " ").replace(/\*\*/g, "").trim().slice(0, limit).trim();
}

function extractCoreSummary(body: string): string {
  const core = body.match(/\*\*Core study:\*\*\s*([\s\S]*?)(?=\n\*\*(?:Worked application|Practice|Check|Self-check answer|Study references):\*\*|$)/i)?.[1];
  const conceptual = body.match(/(?:^|\n)#{2,4}\s*(?:Conceptual instruction|Core instruction|Core concept|Instruction)\s*\n([\s\S]*?)(?=\n#{2,4}\s|$)/i)?.[1];
  const boldConceptual = body.match(/\*\*(?:Conceptual instruction|Core instruction|Instruction)\.?\*\*\s*([\s\S]*?)(?=\n\*\*|\n#{2,4}\s|$)/i)?.[1];
  const instruction = body.match(/\*\*Instruction\.?\*\*\s*([\s\S]*?)(?=\n\*\*(?:Worked example|Guided practice|Independent practice|Knowledge check|Homework|References):?\*\*|$)/i)?.[1];
  const paragraph = body.split(/\n\s*\n/).map(part => part.trim()).find(part =>
    part.length > 60 && !part.startsWith("#") && !part.startsWith("```") &&
    !/^\*\*(?:Estimated study time|Prerequisites|Tools|Learning outcomes|Knowledge check|Mastery evidence)/i.test(part)
  );
  const plainText = body.replace(/^#{1,6}\s.*$/gm, " ").replace(/\*\*/g, " ").split(/\n+/).map(part => part.trim()).find(part =>
    part.length > 60 && !/^(?:Estimated study time|Prerequisites|Tools|Learning outcomes|Knowledge check|Mastery evidence|References)/i.test(part)
  );
  return cleanAssessmentText(core || conceptual || boldConceptual || instruction || paragraph || plainText || "", 300);
}

function parseKnowledgeCheck(body: string): AssessmentQuestion[] {
  const inline = body.match(/\*\*Knowledge check:\*\*\s*([^\n]*?)\s*\*\*Answer:\*\*\s*([^\n]+)/i);
  if (inline) {
    const prompt = cleanAssessmentText(inline[1], 500);
    const answer = cleanAssessmentText(inline[2], 500);
    if (prompt.length >= 15 && answer.length >= 8) return [{ prompt, answer, explanation: `The lesson provides this answer: ${answer}`, options: [] }];
  }
  const block = body.match(/(?:^|\n)#{2,4}\s*(?:\d+\.\s*)?Knowledge check\s*\n([\s\S]*?)(?=\n#{2,4}\s|\n\*\*Mastery evidence|\n\*\*Homework|\n\*\*Suggested open resources|$)/i)?.[1];
  if (!block) return [];
  const chunks = block.split(/(?=^\s*\d+\.\s+)/m).filter(chunk => /^\s*\d+\.\s+/.test(chunk));
  const questions: AssessmentQuestion[] = [];
  for (const chunk of chunks) {
    let prompt = cleanAssessmentText(chunk.match(/^\s*\d+\.\s*([^\n]+)/)?.[1] || "", 500);
    if (prompt.length < 15) prompt = "Based on this lesson, " + prompt;
    if (!prompt) continue;
    const choices = [...chunk.matchAll(/^\s*-\s*([A-D])\.\s*(.+)$/gm)].map(match => ({ key: match[1], value: cleanAssessmentText(match[2], 300) }));
    const correct = chunk.match(/\*\*Correct:\s*([A-D])\.\*\*\s*([^\n]+)/i);
    const answerBlock = chunk.match(/\*\*Answer:\*\*\s*([\s\S]*?)(?=\n\s*\d+\.\s|$)/i)?.[1];
    let answer = "";
    let explanation = "";
    if (correct && choices.length) {
      answer = choices.find(choice => choice.key === correct[1].toUpperCase())?.value || "";
      explanation = cleanAssessmentText(correct[2], 500);
    } else if (answerBlock) {
      answer = cleanAssessmentText(answerBlock, 500);
      explanation = answer;
    }
    if (answer.length >= 8) {
      if (explanation.length < 20) explanation = `The lesson supports this answer: ${answer}`;
      questions.push({ prompt, answer, explanation, options: choices.map(choice => choice.value) });
    }
  }
  return questions;
}

function makeAssessmentOptions(answer: string, candidates: string[], title: string, supplied: string[] = []): string[] {
  const options: string[] = [];
  for (const value of [answer, ...supplied, ...candidates]) {
    const option = value === answer ? answer.trim() : cleanAssessmentText(value, 300);
    if (option.length >= 8 && !options.some(existing => existing.toLowerCase() === option.toLowerCase())) options.push(option);
    if (options.length === 4) break;
  }
  const safeTitle = cleanAssessmentText(title, 100);
  const fallbacks = [
    `This explanation does not address the central concept of ${safeTitle}.`,
    `This claim omits the assumptions and evidence needed for ${safeTitle}.`,
    `This response confuses ${safeTitle} with an unrelated process.`
  ];
  for (const fallback of fallbacks) {
    if (options.length === 4) break;
    if (!options.includes(fallback) && fallback !== answer) options.push(fallback);
  }
  return options;
}

function buildAssessmentQuestions(section: { title: string; body: string }, allSections: Array<{ title: string; body: string }>): AssessmentQuestion[] {
  let check = section.body.match(/\*\*Check:\*\*\s*([^\n]+)/i)?.[1]?.trim();
  if (check && check.length < 15) check = "Based on this lesson, " + check;
  const selfAnswer = section.body.match(/\*\*Self-check answer:\*\*\s*([\s\S]*?)(?=\n\*\*Study references:\*\*|\n#{1,4}\s|$)/i)?.[1];
  const parsed = parseKnowledgeCheck(section.body);
  const pool = allSections.flatMap(other => {
    const answers = parseKnowledgeCheck(other.body).map(question => question.answer);
    const summary = extractCoreSummary(other.body);
    return [...answers, summary].filter(Boolean);
  });
  if (check && selfAnswer && cleanAssessmentText(selfAnswer).length >= 8) {
    const answer = cleanAssessmentText(selfAnswer, 500);
    return [{
      prompt: cleanAssessmentText(check, 500),
      answer,
      explanation: `The lesson's self-check answer is: ${answer}`,
      options: makeAssessmentOptions(answer, pool, section.title)
    }];
  }
  if (parsed.length) {
    return parsed.map(question => ({
      ...question,
      options: makeAssessmentOptions(question.answer, pool, section.title, question.options)
    }));
  }
  const answer = extractCoreSummary(section.body);
  if (!answer) throw new Error(`No content-grounded assessment answer could be derived for lesson: ${section.title}`);
  return [{
    prompt: `Which statement best summarizes the central idea of ${section.title}?`,
    answer,
    explanation: `This answer is drawn from the lesson's own instructional explanation: ${answer}`,
    options: makeAssessmentOptions(answer, pool, section.title)
  }];
}

async function main() {
  let total = 0;
  for (const spec of courses) {
    const course = await prisma.course.findUnique({ where: { slug: spec.slug } });
    if (!course) throw new Error(`Missing seeded course: ${spec.slug}`);
    let sections = [];
    for (const relative of spec.files) {
      const markdown = await readFile(path.join(repoRoot, relative), "utf8");
      const prefix = spec.prefix || (spec.year === 7 ? `${path.basename(relative, ".md").toUpperCase()} · ` : "");
      const disciplineMarkdown = spec.discipline
        ? markdown.split(/^## /m).filter(section => section.startsWith(`${spec.discipline} · Day `)).map(section => `## ${section}`).join("\n")
        : markdown;
      sections.push(...extractSections(disciplineMarkdown, spec.mode, prefix));
    }
    if (!sections.length) {
      console.warn(`No importable instructional sections found for year ${spec.year}; existing records left intact.`);
      continue;
    }
    const existingLessons = await prisma.lesson.findMany({
      where: { courseId: course.id },
      select: {
        id: true, title: true, body: true, position: true, published: true,
        quiz: { select: { id: true, title: true, description: true, published: true, passingScore: true, questions: { orderBy: { position: "asc" }, select: { prompt: true, options: true, correctAnswer: true, explanation: true, points: true, position: true } } } }
      }
    });
    const existingByPosition = new Map(existingLessons.map(lesson => [lesson.position, lesson]));
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const position = i + 1;
      const summary = section.body.split("\n").find(x => x.trim() && !x.startsWith("#"))?.slice(0, 500) || section.title;
      const existing = existingByPosition.get(position);
      const lesson = existing && existing.title === section.title && existing.body === section.body && existing.published
        ? existing
        : await prisma.lesson.upsert({
            where: { courseId_position: { courseId: course.id, position } },
            update: { title: section.title, summary, body: section.body, published: true },
            create: { courseId: course.id, title: section.title, summary, body: section.body, position, published: true }
          });
      const title = `${section.title} — knowledge check`;
      const description = "Lesson-specific formative assessment with content-derived answer keys and explanations.";
      const assessmentQuestions = buildAssessmentQuestions(section, sections);
      const currentQuiz = existing?.quiz;
      const currentQuestions = currentQuiz?.questions || [];
      const quizIsCurrent = Boolean(
        currentQuiz && currentQuiz.title === title && currentQuiz.description === description &&
        currentQuiz.published && currentQuiz.passingScore === 80 &&
        currentQuestions.length === assessmentQuestions.length &&
        assessmentQuestions.every((question, index) => {
          const current = currentQuestions[index];
          return current && current.position === index + 1 && current.prompt === question.prompt &&
            JSON.stringify(current.options) === JSON.stringify(question.options) &&
            current.correctAnswer === question.answer && current.explanation === question.explanation && current.points === 2;
        })
      );
      if (!quizIsCurrent) {
        const lessonQuiz = await prisma.quiz.upsert({
          where: { lessonId: lesson.id },
          update: { title, description, published: true, passingScore: 80 },
          create: { courseId: course.id, lessonId: lesson.id, title, description, published: true, passingScore: 80 }
        });
        for (let questionIndex = 0; questionIndex < assessmentQuestions.length; questionIndex++) {
          const question = assessmentQuestions[questionIndex];
          const position = questionIndex + 1;
          await prisma.quizQuestion.upsert({
            where: { quizId_position: { quizId: lessonQuiz.id, position } },
            update: { prompt: question.prompt, options: question.options, correctAnswer: question.answer, explanation: question.explanation, points: 2 },
            create: { quizId: lessonQuiz.id, prompt: question.prompt, options: question.options, correctAnswer: question.answer, explanation: question.explanation, points: 2, position }
          });
        }
      }
    }
    total += sections.length;
    console.log(`Imported ${sections.length} instructional sections for ${course.discipline} / ${course.title}.`);
  }
  console.log(`Curriculum import complete: ${total} detailed instructional sections across the CS pathway and additional disciplines.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
