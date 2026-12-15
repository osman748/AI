import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const levels = ["a1", "a2", "b1", "b2", "c1", "c2"];
const required = [
  "**Learning outcomes:**",
  "**Core study:**",
  "**Worked application:**",
  "**Guided practice:**",
  "**Independent practice:**",
  "**Check:**",
  "**Self-check answer:**",
  "**Study references:**"
];

for (const level of levels) {
  const path = `lessons/languages/french-${level}/DAILY-CURRICULUM.md`;
  const markdown = await readFile(path, "utf8");
  const dayNumbers = [...markdown.matchAll(/^## Day (\d+):/gm)].map(match => Number(match[1]));
  assert.deepEqual(dayNumbers, Array.from({ length: 20 }, (_, index) => index + 1), `${level.toUpperCase()} must contain 20 consecutive daily lessons`);
  const sections = markdown.split(/^## Day \d+:/m).slice(1);
  for (let index = 0; index < sections.length; index++) {
    const section = sections[index];
    for (const field of required) assert.ok(section.includes(field), `${level.toUpperCase()} day ${index + 1} is missing ${field}`);
  }
  assert.match(markdown, /provisional.*review pending/i, `${level.toUpperCase()} must be visibly marked provisional while external review is pending`);
  assert.match(markdown, /not an? (?:official|external) CEFR (?:certificate|examination)/i);
  assert.match(markdown, /French educator/i);
  console.log(`PASS French ${level.toUpperCase()}: 20 structured daily lessons; all review and publication gates present.`);
}

const importer = await readFile("platform/api/prisma/import-curricula.ts", "utf8");
const prerequisites = await readFile("platform/api/prisma/seed-course-prerequisites.ts", "utf8");
for (const level of levels) {
  assert.ok(importer.includes(`language-french-${level}`), `Importer is missing French ${level.toUpperCase()}`);
  assert.ok(prerequisites.includes(`"${level}"`), `Prerequisite graph is missing French ${level.toUpperCase()}`);
}
console.log("PASS French A1–C2 importer registration and staged prerequisite graph.");
