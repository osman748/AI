import { readFile } from "node:fs/promises";

const source = await readFile("lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md", "utf8");
const sections = source.split(/^## /m).slice(1);
const faculties = [
  "Mathematics",
  "Physics",
  "Engineering",
  "Chemistry",
  "Biology",
  "Arts & Humanities",
  "Social Sciences",
  "Business & Management"
];
const required = [
  "**Learning outcomes:**",
  "**Core study:**",
  "**Worked application:**",
  "**Practice:**",
  "**Check:**",
  "**Study references:**",
  "**Evidence:**",
  "**Further study:**",
  "**Access note:**"
];
const placeholders = [/\bTODO\b/i, /\bTBD\b/i, /lorem ipsum/i, /example\.com/i, /coming soon/i];
let failed = false;

for (const faculty of faculties) {
  const lessons = sections.filter(section => section.startsWith(faculty + " · Day "));
  const issues = [];
  if (lessons.length !== 20) issues.push("expected 20 daily lessons, found " + lessons.length);
  for (const lesson of lessons) {
    const title = lesson.split("\n", 1)[0];
    if (lesson.length < 2500) issues.push(title + " is under the 2,500-character depth threshold (" + lesson.length + ")");
    for (const marker of required) {
      if (!lesson.includes(marker)) {
        issues.push(title + " missing " + marker);
        break;
      }
    }
    if (!/https:\/\/[^\s)]+/.test(lesson)) issues.push(title + " has no HTTPS study-resource URL");
    if (/http:\/\//.test(lesson)) issues.push(title + " contains a non-HTTPS URL");
    for (const pattern of placeholders) {
      if (pattern.test(lesson)) {
        issues.push(title + " contains an unfinished-content placeholder");
        break;
      }
    }
  }
  if (["Engineering", "Chemistry", "Biology"].includes(faculty)) {
    const appliedScienceSafety = lessons.filter(lesson => /safety boundary|risk assessment|qualified supervision|biosafety/i.test(lesson)).length;
    if (appliedScienceSafety < 3) issues.push("applied-science safety framing appears in fewer than three daily lessons (" + appliedScienceSafety + ")");
  }
  console.log("Year 2 / " + faculty + ": " + (issues.length ? "FAIL — " + issues.join("; ") : "PASS — 20 lessons, 2,500+ characters, worked application, practice, evidence, references and release checks"));
  if (issues.length) failed = true;
}

if (failed) process.exitCode = 1;
