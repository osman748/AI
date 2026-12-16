import { after, test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
after(async () => { await prisma.$disconnect(); });

const repoRoot = path.resolve(process.cwd(), "../..");
const yearTitles = [
  "Biblical Literacy, Canon, Genre and Study Methods",
  "Hebrew Bible / Old Testament: Texts, Contexts and Themes",
  "New Testament: Texts, Contexts and Early Christian Movements",
  "Biblical Languages, Manuscripts and Textual Criticism",
  "Hermeneutics, Biblical Theology and Interpretive Traditions",
  "Biblical Reception, Church History, Global Christianity and Public Life",
  "Advanced Exegesis, Research Design and Capstone"
];

test("Bible Studies draft has seven complete 20-session teaching files and remains provisional", async () => {
  for (let year = 1; year <= 7; year++) {
    const file = path.join(repoRoot, "lessons", "bible-studies", `year-${year}`, "DAILY-CURRICULUM.md");
    const content = await readFile(file, "utf8");
    const blueprint = await readFile(path.join(repoRoot, "curricula", "bible-studies", "BIBLE-STUDIES-SEVEN-YEAR-PROGRAMME.md"), "utf8");
    const blueprintLines = blueprint.split("\n");
    const yearStarts = [];
    for (let line = 0; line < blueprintLines.length; line++) {
      if (/^## Year \d+\b/.test(blueprintLines[line])) yearStarts.push(line);
    }
    assert.equal(yearStarts.length, 7);
    const start = yearStarts[year - 1];
    const end = year === 7 ? blueprintLines.length : yearStarts[year];
    const expectedRows = blueprintLines.slice(start, end).map(line => line.match(/^\|\s*(\d+)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|$/)).filter(Boolean);
    assert.equal(expectedRows.length, 20);

    assert.match(content, /\*\*Status:\*\* PROVISIONAL.*internal review only/i);
    assert.match(content, /requires biblical-studies\/theology review before publication/i);
    assert.match(content, /No learner is graded on religious identity/i);
    assert.match(content, new RegExp(yearTitles[year - 1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    const headings = content.match(/^## Day \d+:/gm) || [];
    assert.equal(headings.length, 20, `Year ${year} must have 20 day sessions`);
    const sections = content.split(/^## Day \d+:.*$/m).slice(1);
    for (const row of expectedRows) {
      const day = Number(row[1]);
      const focus = row[2].trim();
      const evidence = row[3].trim();
      assert.ok(content.includes(`## Day ${day}: ${focus}`), `Year ${year}, day ${day} must retain its blueprint focus`);
      assert.ok(sections[day - 1].includes(evidence), `Year ${year}, day ${day} must retain its prescribed evidence`);
    }
    for (const [index, section] of sections.entries()) {
      for (const heading of ["Learning outcomes", "Conceptual instruction", "Worked example", "Guided practice", "Independent practice", "Knowledge check", "Mastery evidence", "References", "Review note"]) {
        assert.ok(section.includes(heading), `Year ${year}, day ${index + 1} is missing ${heading}`);
      }
      assert.ok(section.length > 1000, `Year ${year}, day ${index + 1} is too shallow`);
    }
  }
});

test("Bible Studies is excluded from the automated provisional publication allow-list", async () => {
  const release = await readFile(path.join(process.cwd(), "prisma", "publish-provisional-curricula.ts"), "utf8");
  const importer = await readFile(path.join(process.cwd(), "prisma", "import-curricula.ts"), "utf8");
  for (let year = 1; year <= 7; year++) {
    const slug = `bible-studies-year-${year}`;
    assert.match(importer, new RegExp(slug));
    assert.match(importer, new RegExp(`"${slug}": makeCourseQuizBank`));
    const specLine = importer.split("\n").find(line => line.includes(`slug: "${slug}"`));
    assert.ok(specLine?.includes("publishOnImport: false"), `${slug} must remain a draft until specialist approval`);
  }
  assert.doesNotMatch(release, /bible-studies-year-/);
});


test("Bible Studies courses, lessons, assessments and resources stage in the database as unpublished", async () => {
  const courses = await prisma.course.findMany({
    where: { slug: { startsWith: "bible-studies-year-" } },
    select: {
      id: true,
      slug: true,
      published: true,
      lessons: {
        select: {
          published: true,
          quiz: { select: { published: true, questions: { select: { id: true } } } }
        }
      }
    }
  });
  assert.equal(courses.length, 7, "seven Bible Studies draft courses should be imported");
  assert.ok(courses.every(course => course.published === false), "Bible Studies courses must remain unpublished");
  assert.ok(courses.every(course => course.lessons.length === 20), "each year must have 20 lessons");
  assert.ok(courses.every(course => course.lessons.every(lesson => lesson.published === false && lesson.quiz?.published === false && lesson.quiz.questions.length >= 1)), "every lesson and knowledge check must remain unpublished and populated");
  const ids = courses.map(course => course.id);
  const [mastery, assignments, resources] = await Promise.all([
    prisma.quiz.findMany({ where: { courseId: { in: ids }, lessonId: null }, include: { questions: true } }),
    prisma.assignment.findMany({ where: { courseId: { in: ids } } }),
    prisma.courseResource.findMany({ where: { courseId: { in: ids } } })
  ]);
  assert.equal(mastery.length, 7);
  assert.ok(mastery.every(quiz => quiz.published === false && quiz.questions.length === 6));
  assert.equal(assignments.length, 7);
  assert.ok(assignments.every(assignment => assignment.published === false));
  assert.equal(resources.length, 21);
  assert.ok(resources.every(resource => resource.published === false));
});
