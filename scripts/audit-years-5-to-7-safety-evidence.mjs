import { readFile } from "node:fs/promises";

const faculties = [
  "mathematics", "physics", "engineering", "chemistry", "biology",
  "arts-humanities", "social-sciences", "business-management"
];
const appliedScience = new Set(["engineering", "chemistry", "biology"]);
const forbidden = [/\bTODO\b/i, /\bTBD\b/i, /lorem ipsum/i, /example\.com/i, /coming soon/i];
const failures = [];

for (const year of [5, 6, 7]) {
  for (const faculty of faculties) {
    const path = `lessons/${faculty}/year-${year}/TEACHING-EXPANSION.md`;
    const source = await readFile(path, "utf8");
    const preamble = source.split(/^## Day\s+/m, 1)[0];
    if (appliedScience.has(faculty) && !/safety|supervis|risk assessment|biosafety/i.test(preamble)) {
      failures.push(`${path}: missing explicit safety/supervision boundary in course introduction`);
    }

    const lessons = source.split(/^## Day\s+/m).slice(1);
    for (const [index, lesson] of lessons.entries()) {
      const title = lesson.split("\n", 1)[0].trim() || `Day ${index + 1}`;
      if (!lesson.includes("**Evidence")) failures.push(`${path} / ${title}: missing learner evidence/deliverable requirement`);
      if (/http:\/\//.test(lesson)) failures.push(`${path} / ${title}: non-HTTPS resource URL`);
      if (!/https:\/\//.test(lesson)) failures.push(`${path} / ${title}: no HTTPS study resource`);
      for (const pattern of forbidden) {
        if (pattern.test(lesson)) failures.push(`${path} / ${title}: unfinished-content placeholder detected`);
      }
    }
    console.log(`Year ${year} / ${faculty}: ${lessons.length} lessons checked for evidence, source hygiene and safety framing.`);
  }
}

if (failures.length) {
  for (const failure of failures) console.error("FAIL: " + failure);
  process.exitCode = 1;
} else {
  console.log("PASS: Years 5–7 faculty expansions meet evidence, HTTPS, placeholder and applied-science safety checks.");
}
