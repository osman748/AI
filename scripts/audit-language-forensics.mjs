import { readFile } from "node:fs/promises";
import path from "node:path";

const pathways = [
  { name: "French A1", file: "lessons/languages/french-a1/DAILY-CURRICULUM.md", expected: 20 },
  { name: "Arabic MSA", file: "lessons/languages/arabic-msa/DAILY-CURRICULUM.md", expected: 20 },
  { name: "Mandarin beginner", file: "lessons/languages/mandarin-beginner/DAILY-CURRICULUM.md", expected: 20 },
  { name: "Digital forensics", file: "lessons/computer-science/digital-forensics/DAILY-CURRICULUM.md", expected: 20 }
];
const required = [
  ["learning outcomes", /\*\*Learning outcomes:\*\*/i],
  ["core instruction", /\*\*Core study:\*\*/i],
  ["worked application", /\*\*Worked application:\*\*/i],
  ["guided practice", /\*\*Guided practice:\*\*/i],
  ["independent practice", /\*\*Independent practice:\*\*/i],
  ["knowledge check", /\*\*Check:\*\*/i],
  ["self-check answer", /\*\*Self-check answer:\*\*/i],
  ["study references", /\*\*Study references:\*\*/i]
];
let failed = false;
for (const pathway of pathways) {
  const source = await readFile(path.join(process.cwd(), pathway.file), "utf8");
  const lessons = source.split(/(?=^## Day \d+:)/m).filter(section => /^## Day \d+:/m.test(section));
  const issues = [];
  if (lessons.length !== pathway.expected) issues.push(`expected ${pathway.expected} lessons; found ${lessons.length}`);
  for (const lesson of lessons) {
    const title = lesson.split("\n")[0];
    const missing = required.filter(([, pattern]) => !pattern.test(lesson)).map(([label]) => label);
    const urls = [...new Set(lesson.match(/https:\/\/[^\s)]+/g) || [])];
    if (urls.length < 2) missing.push("two traceable HTTPS study references");
    if (lesson.trim().length < 550) missing.push("minimum instructional depth (550 characters)");
    if (/lorem ipsum|TODO|placeholder lesson|insert lesson here/i.test(lesson)) missing.push("placeholder text");
    if (missing.length) issues.push(`${title}: ${missing.join(", ")}`);
  }
  if (pathway.name === "Arabic MSA") {
    for (const [label, pattern] of [
      ["RTL scope", /right-to-left/i],
      ["MSA vs dialect distinction", /dialect/i],
      ["vocalisation/diacritics", /diacritic|vocalis/i]
    ]) if (!pattern.test(source)) issues.push(`missing ${label}`);
  }
  if (pathway.name === "Mandarin beginner") {
    for (const [label, pattern] of [
      ["tone instruction", /tone/i],
      ["character literacy", /character/i],
      ["no false HSK equivalence", /not an HSK|not.*HSK/i]
    ]) if (!pattern.test(source)) issues.push(`missing ${label}`);
  }
  if (pathway.name === "French A1" && !/not an external CEFR|not.*CEFR certificate/i.test(source)) issues.push("must avoid external CEFR certification claim");
  if (pathway.name === "Digital forensics") {
    for (const [label, pattern] of [
      ["authorisation boundary", /authori[sz]ation/i],
      ["chain of custody", /chain of custody/i],
      ["integrity/hash", /hash/i],
      ["synthetic/approved evidence", /synthetic/i],
      ["limitations and alternative hypotheses", /alternative explanation/i],
      ["legal/privacy safeguards", /privacy/i]
    ]) if (!pattern.test(source)) issues.push(`missing ${label}`);
  }
  console.log(`${pathway.name}: ${lessons.length}/${pathway.expected} daily lessons; ${issues.length ? "FAIL" : "PASS"}`);
  for (const issue of issues) console.error(`  - ${issue}`);
  if (issues.length) failed = true;
}
if (failed) process.exitCode = 1;
