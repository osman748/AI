import { readFile } from "node:fs/promises";
import path from "node:path";

const pathways = [
  { discipline: "Mathematics", file: "lessons/mathematics/FOUNDATIONS.md", expected: 20 },
  { discipline: "Physics", file: "lessons/physics/FOUNDATIONS.md", expected: 20 },
  { discipline: "Engineering", file: "lessons/engineering/FOUNDATIONS.md", expected: 23 },
  { discipline: "Chemistry", file: "lessons/chemistry/FOUNDATIONS.md", expected: 22 },
  { discipline: "Biology", file: "lessons/biology/FOUNDATIONS.md", expected: 22 },
  { discipline: "Arts & Humanities", file: "lessons/arts-humanities/FOUNDATIONS.md", expected: 21 },
  { discipline: "Social Sciences", file: "lessons/social-sciences/FOUNDATIONS.md", expected: 20 },
  { discipline: "Business & Management", file: "lessons/business-management/FOUNDATIONS.md", expected: 20 }
];
const criteria = [
  ["learning outcomes", /learning outcomes|what you will be able to do|objectives/i],
  ["instruction", /instruction|concept|principle|definition|model/i],
  ["worked example", /worked example/i],
  ["guided practice", /guided practice/i],
  ["independent practice", /independent practice|independent capstone/i],
  ["knowledge check", /knowledge check/i],
  ["mastery evidence", /mastery evidence/i],
  ["references", /references/i]
];
const generic = [
  /Begin with the problem this topic solves/i,
  /Create a minimal example that isolates the concept/i,
  /Define the principal concept in your own words/i
];
let failed = false;
for (const pathway of pathways) {
  const source = await readFile(path.join(process.cwd(), pathway.file), "utf8");
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const lessons = [];
  let current = null;
  const flush = () => {
    if (!current) return;
    const body = current.lines.join("\n").trim();
    const missing = criteria.filter(([, pattern]) => !pattern.test(body)).map(([name]) => name);
    const refMatch = /(?:^#{2,4}\s+References|^\*\*References\*\*)/im.exec(body);
    const refs = refMatch ? body.slice(refMatch.index) : "";
    const urls = (refs.match(/https:\/\/[^\s)]+/g) || []).length;
    const entries = (refs.match(/^\s*(?:[-*]|\d+[.)])\s+.+/gm) || []).length;
    const access = /\b(?:free|paid|audit|registration|library access|licen[cs]e|subscription|preview)\b/i.test(refs);
    if (urls < 2) missing.push("two topic references with HTTPS links");
    if (entries < 2) missing.push("two reference entries");
    if (!access) missing.push("reference access/licence status");
    const template = generic.some(pattern => pattern.test(body));
    let outcome = null;
    if (pathway.discipline === "Social Sciences") {
      const outcomeMatch = /### Learning outcomes\\s+([\\s\\S]*?)(?=\\n### )/i.exec(body);
      const masteryMatch = /### Mastery evidence\\s+([\\s\\S]*?)(?=\\n### |$)/i.exec(body);
      if (!outcomeMatch || !outcomeMatch[1].trim()) missing.push("topic-specific learning outcome");
      else outcome = outcomeMatch[1].trim().replace(/\\s+/g, " ").toLowerCase();
      if (!masteryMatch || !masteryMatch[1].trim() || /^undefined$/i.test(masteryMatch[1].trim())) missing.push("concrete mastery evidence and rubric");
    }
    lessons.push({ title: current.title, chars: body.length, missing, template, outcome });
  };
  for (const line of lines) {
    if (/^#{2,3}\s+.*\bDay\s+\d+\s*:/i.test(line)) {
      flush();
      current = { title: line.replace(/^#{2,3}\s+/, "").trim(), lines: [line] };
    } else if (current) current.lines.push(line);
  }
  flush();
  if (pathway.discipline === "Social Sciences") {
    const outcomes = lessons.map(x => x.outcome).filter(Boolean);
    if (outcomes.length !== pathway.expected || new Set(outcomes).size !== pathway.expected) {
      failed = true;
      console.error("Social Sciences Year 1: expected 20 distinct topic-specific outcomes; found " + new Set(outcomes).size + " unique outcomes.");
    }
  }
  const incomplete = lessons.filter(x => x.chars < 1500 || x.missing.length || x.template);
  console.log(pathway.discipline + ": " + (lessons.length - incomplete.length) + "/" + lessons.length + " automated-screen candidates; expected " + pathway.expected);
  if (lessons.length !== pathway.expected || incomplete.length) {
    failed = true;
    for (const lesson of incomplete) console.log("NEEDS WORK [" + pathway.discipline + "] " + lesson.title + " — " + lesson.chars + " chars; " + lesson.missing.join(", ") + (lesson.template ? "; generic template phrase" : ""));
  }
}

const yearTwoFile = "lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md";
const yearTwoSource = await readFile(path.join(process.cwd(), yearTwoFile), "utf8");
const yearTwoDisciplines = ["Mathematics", "Physics", "Engineering", "Chemistry", "Biology", "Arts & Humanities", "Social Sciences", "Business & Management"];
const yearTwoSections = yearTwoSource.split(/(?=^## .*· Day \d+:)/m).filter(section => /^## .*· Day \d+:/m.test(section));
for (const discipline of yearTwoDisciplines) {
  const lessons = yearTwoSections.filter(section => section.startsWith("## " + discipline + " · Day "));
  const incomplete = [];
  for (const lesson of lessons) {
    const missing = [];
    const checks = [
      ["learning outcomes", /\*\*Learning outcomes:\*\*/i],
      ["core study", /\*\*Core study:\*\*/i],
      ["worked application", /\*\*Worked application:\*\*/i],
      ["practice", /\*\*Practice:\*\*/i],
      ["knowledge check", /\*\*Check:\*\*/i],
      ["study references", /\*\*Study references:\*\*/i],
      ["extended instruction and practical", /\*\*Extended instruction and practical:\*\*/i],
      ["further study links", /\*\*Further study:\*\*/i],
      ["access note", /\*\*Access note:\*\*/i]
    ];
    for (const [name, pattern] of checks) if (!pattern.test(lesson)) missing.push(name);
    const urls = (lesson.match(/https:\/\/[^\s)]+/g) || []).length;
    if (urls < 1) missing.push("at least one HTTPS resource link");
    if (lesson.length < 1250) missing.push("minimum 1,250 characters of teaching content");
    if (generic.some(pattern => pattern.test(lesson))) missing.push("generic template phrase");
    if (missing.length) incomplete.push({ title: lesson.split("\n")[0], missing, chars: lesson.length });
  }
  console.log("Year 2 " + discipline + ": " + (lessons.length - incomplete.length) + "/" + lessons.length + " lesson-quality candidates; expected 20.");
  if (lessons.length !== 20 || incomplete.length) {
    failed = true;
    for (const lesson of incomplete) console.log("NEEDS WORK [Year 2 " + discipline + "] " + lesson.title + " — " + lesson.chars + " chars; " + lesson.missing.join(", "));
  }
}

if (failed) process.exitCode = 1;
