import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const tracks = [
  { label: "French A1", slug: "language-french-a1", path: "lessons/languages/french-a1/DAILY-CURRICULUM.md" },
  { label: "French A2", slug: "language-french-a2", path: "lessons/languages/french-a2/DAILY-CURRICULUM.md" },
  { label: "French B1", slug: "language-french-b1", path: "lessons/languages/french-b1/DAILY-CURRICULUM.md" },
  { label: "French B2", slug: "language-french-b2", path: "lessons/languages/french-b2/DAILY-CURRICULUM.md" },
  { label: "French C1", slug: "language-french-c1", path: "lessons/languages/french-c1/DAILY-CURRICULUM.md" },
  { label: "French C2", slug: "language-french-c2", path: "lessons/languages/french-c2/DAILY-CURRICULUM.md" },
  { label: "Arabic MSA A1", slug: "language-arabic-msa", path: "lessons/languages/arabic-msa/DAILY-CURRICULUM.md" },
  { label: "Arabic MSA A2", slug: "language-arabic-a2", path: "lessons/languages/arabic-a2/DAILY-CURRICULUM.md" },
  { label: "Arabic MSA B1", slug: "language-arabic-b1", path: "lessons/languages/arabic-b1/DAILY-CURRICULUM.md" },
  { label: "Arabic MSA B2", slug: "language-arabic-b2", path: "lessons/languages/arabic-b2/DAILY-CURRICULUM.md" },
  { label: "Arabic MSA C1", slug: "language-arabic-c1", path: "lessons/languages/arabic-c1/DAILY-CURRICULUM.md" },
  { label: "Arabic MSA C2", slug: "language-arabic-c2", path: "lessons/languages/arabic-c2/DAILY-CURRICULUM.md" },
  { label: "Mandarin A1", slug: "language-mandarin-beginner", path: "lessons/languages/mandarin-beginner/DAILY-CURRICULUM.md" },
  { label: "Mandarin A2", slug: "language-mandarin-a2", path: "lessons/languages/mandarin-a2/DAILY-CURRICULUM.md" },
  { label: "Mandarin B1", slug: "language-mandarin-b1", path: "lessons/languages/mandarin-b1/DAILY-CURRICULUM.md" },
  { label: "Mandarin B2", slug: "language-mandarin-b2", path: "lessons/languages/mandarin-b2/DAILY-CURRICULUM.md" },
  { label: "Mandarin C1", slug: "language-mandarin-c1", path: "lessons/languages/mandarin-c1/DAILY-CURRICULUM.md" },
  { label: "Mandarin C2", slug: "language-mandarin-c2", path: "lessons/languages/mandarin-c2/DAILY-CURRICULUM.md" }
];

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

const importer = await readFile("platform/api/prisma/import-curricula.ts", "utf8");
const prerequisites = await readFile("platform/api/prisma/seed-course-prerequisites.ts", "utf8");
const expectedQuestions = [
  ...tracks.filter(track => !["language-french-a1", "language-arabic-msa", "language-mandarin-beginner"].includes(track.slug))
];
for (const track of tracks) {
  const markdown = await readFile(track.path, "utf8");
  const dayNumbers = [...markdown.matchAll(/^## Day (\d+):/gm)].map(match => Number(match[1]));
  assert.deepEqual(dayNumbers, Array.from({ length: 20 }, (_, index) => index + 1), `${track.label} must contain 20 consecutive daily lessons`);
  const sections = markdown.split(/^## Day \d+:/m).slice(1);
  for (let index = 0; index < sections.length; index++) {
    for (const field of required) assert.ok(sections[index].includes(field), `${track.label} day ${index + 1} is missing ${field}`);
    const urls = [...new Set(sections[index].match(/https:\/\/[^\\s)]+/g) || [])];
    assert.ok(urls.length >= 2, `${track.label} day ${index + 1} needs at least two traceable HTTPS study references`);
    assert.ok(sections[index].trim().length >= 550, `${track.label} day ${index + 1} is too short for a complete classroom session`);
  }
  assert.match(markdown, /provisional.*review pending/i, `${track.label} must disclose provisional status`);
  assert.match(markdown, /study references/i);
  if (track.label.startsWith("Arabic")) assert.match(markdown, /Modern Standard Arabic|MSA/i);
  if (track.label.startsWith("Mandarin")) assert.match(markdown, /not a CEFR certificate or HSK equivalence claim/i);
  assert.ok(importer.includes(track.slug), `Importer missing ${track.slug}`);
  const prerequisiteToken = track.slug.startsWith("language-french-") ? `"${track.slug.replace("language-french-", "")}"` : track.slug;
  assert.ok(prerequisites.includes(prerequisiteToken), `Prerequisite seeder missing ${track.slug}`);
  console.log(`PASS ${track.label}: 20 daily sessions with all classroom components.`);
}
for (const track of expectedQuestions) {
  assert.ok(importer.includes(`"${track.slug}": makeCourseQuizBank(`), `Missing level-specific mastery question bank for ${track.slug}`);
}
assert.ok(importer.includes('published: true'), "Existing core course publication must remain enabled.");
assert.ok(importer.includes('published: !spec.createIfMissing'), "Supplemental course and assessment records must remain staged unpublished until atomic final publication.");
assert.ok(importer.includes("external review pending"), "Published assessment descriptions must disclose pending external review.");
console.log("PASS: 18 language levels, 360 daily sessions, importer registration, level-specific mastery banks and progression prerequisites.");
