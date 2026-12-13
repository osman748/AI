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
  { year: 7, slug: "year-7-specialisation-research", files: ["lessons/year-7/track-a.md","lessons/year-7/track-b.md","lessons/year-7/track-c1.md","lessons/year-7/track-c2.md","lessons/year-7/track-c3.md"], mode: "day" },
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
for (const course of extendedCourses) {
  courses.push({ year: course.year, slug: course.slug, files: [`lessons/interdisciplinary/year-${course.year}/DAILY-CURRICULUM.md`], mode: "day", discipline: course.discipline });
}

function extractSections(markdown, mode, prefix = "") {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const sections = [];
  let current = null;
  const isHeading = mode === "day"
    ? /^#{2,3}\s+.*\bDay\s+\d+\s*:/i
    : /^##\s+(?:(?:Module|Quarter|Track|Specialisation|Specialization|Capstone|Research)\b|\d+\.)/i;
  for (const line of lines) {
    if (isHeading.test(line)) {
      if (current && current.body.trim()) sections.push(current);
      current = { title: prefix + line.replace(/^#{2,3}\s+/, "").trim(), body: line + "\n" };
    } else if (current) {
      current.body += line + "\n";
    }
  }
  if (current && current.body.trim()) sections.push(current);
  return sections;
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
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const lesson = await prisma.lesson.upsert({
        where: { courseId_position: { courseId: course.id, position: i + 1 } },
        update: { title: section.title, summary: section.body.split("\n").find(x => x.trim() && !x.startsWith("#"))?.slice(0, 500) || section.title, body: section.body, published: true },
        create: { courseId: course.id, title: section.title, summary: section.body.split("\n").find(x => x.trim() && !x.startsWith("#"))?.slice(0, 500) || section.title, body: section.body, position: i + 1, published: true }
      });
      const check = section.body.match(/\*\*Check:\*\*\s*([^\n]+)/i)?.[1]?.trim() || `Which method best demonstrates understanding of ${section.title}?`;
      const answer = section.body.match(/\*\*Self-check answer:\*\*\s*([^\n]+)/i)?.[1]?.trim() || "State assumptions, show the reasoning, verify the result and acknowledge limitations.";
      const lessonQuiz = await prisma.quiz.upsert({
        where: { lessonId: lesson.id },
        update: { title: `${section.title} — knowledge check`, description: "Lesson-linked formative check based on this lesson's own self-check prompt.", published: true, passingScore: 80 },
        create: { courseId: course.id, lessonId: lesson.id, title: `${section.title} — knowledge check`, description: "Lesson-linked formative check based on this lesson's own self-check prompt.", published: true, passingScore: 80 }
      });
      const options = [answer, "Skip the assumptions and accept the first plausible conclusion.", "Use an unrelated example without explaining its relevance.", "Present a result without evidence, working or limitations."];
      await prisma.quizQuestion.upsert({
        where: { quizId_position: { quizId: lessonQuiz.id, position: 1 } },
        update: { prompt: check, options, correctAnswer: answer, explanation: "The strongest response is the one that makes its assumptions explicit, supports its reasoning and tests its limits.", points: 2 },
        create: { quizId: lessonQuiz.id, prompt: check, options, correctAnswer: answer, explanation: "The strongest response is the one that makes its assumptions explicit, supports its reasoning and tests its limits.", points: 2, position: 1 }
      });
    }
    total += sections.length;
    console.log(`Imported ${sections.length} instructional sections for ${course.discipline} / ${course.title}.`);
  }
  console.log(`Curriculum import complete: ${total} detailed instructional sections across the CS pathway and additional disciplines.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
