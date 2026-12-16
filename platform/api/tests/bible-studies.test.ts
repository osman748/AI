import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";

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
    assert.match(content, /PROVISIONAL.*review pending/i);
    assert.match(content, /No learner is graded on religious identity/i);
    assert.match(content, new RegExp(yearTitles[year - 1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    const headings = content.match(/^## Day \d+:/gm) || [];
    assert.equal(headings.length, 20, `Year ${year} must have 20 day sessions`);
    const sections = content.split(/^## Day \d+:.*$/m).slice(1);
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
    const specLine = importer.split("\\n").find(line => line.includes(`slug: "${slug}""));
    assert.ok(specLine?.includes("publishOnImport: false"), `${slug} must remain a draft until specialist approval`);
  }
  assert.doesNotMatch(release, /bible-studies-year-/);
});
