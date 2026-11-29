import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const curriculum = [
  { year: 1, files: ["lessons/year-1/README.md"] },
  { year: 2, files: ["lessons/year-2/README.md"] },
  { year: 3, files: ["lessons/year-3/README.md"] },
  { year: 4, files: ["lessons/year-4/README.md"] },
  { year: 5, files: ["lessons/year-5/README.md"] },
  { year: 6, files: ["lessons/year-6/DAILY-CURRICULUM.md"] },
  { year: 7, files: ["lessons/year-7/track-a.md", "lessons/year-7/track-b.md", "lessons/year-7/track-c1.md", "lessons/year-7/track-c2.md", "lessons/year-7/track-c3.md"] }
];

const heading = /^#{2,3}\s+.*\bDay\s+\d+\s*:/i;
const criteria = [
  ["learning outcomes", /learning outcomes|what you will be able to do|objectives/i],
  ["instruction", /lesson:|lesson focus|lesson notes|learning objectives|what you will be able to do|concepts|###\s+\d+\.|##\s+\d+\./i],
  ["worked example", /worked example|worked trace|worked numerical|worked insertion|worked safety|example:/i],
  ["guided practice", /guided|practical session/i],
  ["independent practice", /independent practice|exercise \/ evidence|homework|practical:|independent exercise/i],
  ["knowledge check", /knowledge check|check for understanding|exit ticket|reflection/i],
  ["mastery evidence", /mastery|evidence|deliverable|submission|submit/i],
  ["references", /references|suggested open resources|suggested resources|further study/i]
];

const all = [];
for (const course of curriculum) {
  for (const file of course.files) {
    const source = await readFile(path.join(root, file), "utf8");
    const lines = source.replace(/\r\n/g, "\n").split("\n");
    let current = null;
    const flush = () => {
      if (!current) return;
      const body = current.lines.join("\n").trim();
      const checks = criteria.filter(([, pattern]) => pattern.test(body)).map(([name]) => name);
      all.push({ year: course.year, file, title: current.title, chars: body.length, checks });
    };
    for (const line of lines) {
      if (heading.test(line)) {
        flush();
        current = { title: (course.year === 7 ? path.basename(file) + ": " : "") + line.replace(/^#{2,3}\s+/, "").trim(), lines: [line] };
      } else if (current) current.lines.push(line);
    }
    flush();
  }
}

console.log("NOVA CURRICULUM QUALITY AUDIT (instructional-depth score is informational; section-count integrity is enforced)");
console.log("A section passes this automated screen at >= 1,500 characters and all eight component keyword checks; this is only a candidate for human review, not a completion certificate.");
const expectedCounts = { 1: 20, 2: 20, 3: 20, 4: 20, 5: 20, 6: 100, 7: 50 };
let countMismatch = false;
for (let year = 1; year <= 7; year++) {
  const lessons = all.filter(x => x.year === year);
  const ready = lessons.filter(x => x.chars >= 1500 && x.checks.length === criteria.length);
  const avg = lessons.length ? Math.round(lessons.reduce((sum, x) => sum + x.chars, 0) / lessons.length) : 0;
  console.log("Year " + year + ": " + ready.length + "/" + lessons.length + " automated-screen candidates; average " + avg + " characters; expected " + expectedCounts[year]);
  if (lessons.length !== expectedCounts[year]) countMismatch = true;
}
const duplicateKeys = all.map(x => x.year + ":" + x.title).filter((key, index, values) => values.indexOf(key) !== index);
if (duplicateKeys.length) {
  console.error("Duplicate lesson headings:", [...new Set(duplicateKeys)]);
  countMismatch = true;
}
const incomplete = all.filter(x => x.chars < 1500 || x.checks.length !== criteria.length);
console.log("Total: " + all.length + " sections; " + (all.length - incomplete.length) + " meet the automated review threshold; " + incomplete.length + " need authoring/review.");
for (const item of incomplete.slice(0, 80)) {
  const missing = criteria.filter(([name]) => !item.checks.includes(name)).map(([name]) => name);
  console.log("NEEDS WORK [Y" + item.year + "] " + item.title + " — " + item.chars + " chars; missing: " + (missing.join(", ") || "depth"));
}
if (incomplete.length > 80) console.log("... and " + (incomplete.length - 80) + " additional sections");
if (countMismatch) {
  console.error("Curriculum section count/uniqueness check failed.");
  process.exitCode = 1;
}
