import { readFile } from "node:fs/promises";

const faculties = [
  "mathematics",
  "physics",
  "engineering",
  "chemistry",
  "biology",
  "arts-humanities",
  "social-sciences",
  "business-management"
];
const required = [
  /learning outcomes/i,
  /worked example/i,
  /guided practice/i,
  /independent practice|further practice/i,
  /knowledge check/i,
  /evidence/i,
  /references/i
];
const placeholders = [/\bTODO\b/i, /\bTBD\b/i, /lorem ipsum/i, /example\.com/i, /coming soon/i];
let failed = false;

for (const faculty of faculties) {
  const path = "lessons/" + faculty + "/FOUNDATIONS.md";
  const source = await readFile(path, "utf8");
  const lessons = source.split(/^## Day\s+\d+/m).slice(1);
  const preamble = source.split(/^## Day\s+\d+/m, 1)[0];
  const issues = [];
  if (lessons.length < 20) issues.push("expected at least 20 daily lessons, found " + lessons.length);
  for (const lesson of lessons) {
    const title = lesson.split("\n", 1)[0];
    if (lesson.length < 2500) issues.push(title + " is under the 2,500-character depth threshold (" + lesson.length + ")");
    for (const marker of required) {
      if (!marker.test(lesson)) {
        issues.push(title + " is missing required teaching or assessment evidence: " + marker);
        break;
      }
    }
    if (!/https:\/\/[^\s)]+/.test(lesson)) issues.push(title + " has no HTTPS study reference");
    if (/http:\/\//.test(lesson)) issues.push(title + " contains a non-HTTPS resource URL");
    for (const pattern of placeholders) {
      if (pattern.test(lesson)) {
        issues.push(title + " contains an unfinished-content placeholder");
        break;
      }
    }
  }
  if (["engineering", "chemistry", "biology"].includes(faculty) && !/safety|supervision|risk assessment|biosafety/i.test(preamble)) {
    issues.push("applied-science course introduction lacks a safety/supervision boundary");
  }
  console.log("Year 1 / " + faculty + ": " + (issues.length ? "FAIL — " + issues.join("; ") : "PASS — daily lessons, 2,500+ characters, outcomes, examples, practice, checks, evidence and HTTPS references"));
  if (issues.length) failed = true;
}

if (failed) process.exitCode = 1;
