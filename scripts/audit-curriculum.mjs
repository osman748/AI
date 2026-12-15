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
  { year: 7, files: ["lessons/year-7/CS-COMMON-RESEARCH-CAPSTONE.md", "lessons/year-7/track-a.md", "lessons/year-7/track-b.md", "lessons/year-7/track-c1.md", "lessons/year-7/track-c2.md", "lessons/year-7/track-c3.md"] }
];

const heading = /^#{2,3}\s+.*\bDay\s+\d+\s*(?::|[—–-])/i;
const criteria = [
  ["learning outcomes", /learning outcomes|what you will be able to do|objectives|\*\*Outcomes:/i],
  ["instruction", /lesson:|lesson focus|lesson notes|learning objectives|what you will be able to do|concepts|teacher-led instruction|\*\*Instruction:\*\*|###\s+\d+\.|##\s+\d+\./i],
  ["worked example", /worked|example:/i],
  ["guided practice", /guided|practical session/i],
  ["independent practice", /independent practice|independent task|exercise \/ evidence|homework|practical:|independent exercise/i],
  ["knowledge check", /knowledge check|check for understanding|exit ticket|reflection/i],
  ["mastery evidence", /mastery|evidence|deliverable|submission|submit/i],
  ["references", /references|suggested open resources|suggested resources|further study/i]
];
const templatePatterns = [
  /Begin with the problem this topic solves/i,
  /Create a minimal example that isolates the concept/i,
  /Define the principal concept in your own words/i,
  /Complete one implementation or worked calculation without copying the guided example/i,
  /Work through one small example by hand, then reproduce it in code or a diagram/i,
  /Explain the central ideas in .* and relate them to/i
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
      const commonCoreReferences = file.endsWith("CS-COMMON-RESEARCH-CAPSTONE.md") ? source.slice(source.lastIndexOf("## Core references and standards")) : "";
      const checks = criteria.filter(([, pattern]) => pattern.test(body) || (commonCoreReferences && pattern.test(commonCoreReferences))).map(([name]) => name);
      const templateFlags = templatePatterns.flatMap((pattern, index) => pattern.test(body) ? [index + 1] : []);
      const referenceHeading = /(?:^#{2,4}\s+\d+\.\s+References|^\*\*Suggested open resources\*\*|^##\s+(?:Core )?References)/im;
      const referenceMatch = referenceHeading.exec(body);

      const referenceBody = referenceMatch ? body.slice(referenceMatch.index) : commonCoreReferences;
      const resourceUrls = (referenceBody.match(/https:\/\/[^\s)]+/g) || []).length;
      const referenceEntries = (referenceBody.match(/^\s*(?:[-*]|\d+[.)])\s+.+/gm) || []).length;
      const accessNotes = (referenceBody.match(/\b(?:free|paid|audit|registration|library access|access|licen[cs]e|subscription|preview)\b/gi) || []).length;
      const minimumChars = file.endsWith("CS-COMMON-RESEARCH-CAPSTONE.md") ? 1000 : 1500;
      all.push({ year: course.year, file, title: current.title, chars: body.length, minimumChars, checks, templateFlags, resourceUrls, referenceEntries, accessNotes });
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

console.log("NOVA CURRICULUM QUALITY AUDIT (automated screening only; it does not certify teaching quality)");
console.log("A candidate needs >= 1,500 characters (>= 1,000 for the Year 7 common research core), all eight component keyword checks, at least two HTTPS links in its references section, two reference entries, an access-status note and no generic lesson-template phrases. Link counts do not prove that a page is live, relevant, correctly scoped or licensed. Human review is still required.");
const expectedCounts = { 1: 20, 2: 20, 3: 20, 4: 20, 5: 20, 6: 100, 7: 70 };
let countMismatch = false;
for (let year = 1; year <= 7; year++) {
  const lessons = all.filter(x => x.year === year);
  const ready = lessons.filter(x => x.chars >= x.minimumChars && x.checks.length === criteria.length && x.templateFlags.length === 0 && x.resourceUrls >= 2 && x.referenceEntries >= 2 && x.accessNotes >= 1);
  const avg = lessons.length ? Math.round(lessons.reduce((sum, x) => sum + x.chars, 0) / lessons.length) : 0;
  console.log("Year " + year + ": " + ready.length + "/" + lessons.length + " automated-screen candidates; average " + avg + " characters; expected " + expectedCounts[year]);
  if (lessons.length !== expectedCounts[year]) countMismatch = true;
}
const duplicateKeys = all.map(x => x.year + ":" + x.title).filter((key, index, values) => values.indexOf(key) !== index);
if (duplicateKeys.length) {
  console.error("Duplicate lesson headings:", [...new Set(duplicateKeys)]);
  countMismatch = true;
}
const incomplete = all.filter(x => x.chars < x.minimumChars || x.checks.length !== criteria.length || x.templateFlags.length > 0 || x.resourceUrls < 2 || x.referenceEntries < 2 || x.accessNotes < 1);
console.log("Total: " + all.length + " sections; " + (all.length - incomplete.length) + " meet the automated screen; " + incomplete.length + " need authoring/review.");
console.log("Reference coverage: " + all.filter(x => x.resourceUrls >= 2 && x.referenceEntries >= 2 && x.accessNotes >= 1).length + "/" + all.length + " lessons have two HTTPS references and an access-status note. This is not a link or licence verification.");
for (const item of incomplete.slice(0, 100)) {
  const missing = criteria.filter(([name]) => !item.checks.includes(name)).map(([name]) => name);
  if (item.resourceUrls < 2) missing.push("at least two HTTPS links in references");
  if (item.referenceEntries < 2) missing.push("at least two reference entries");
  if (item.accessNotes < 1) missing.push("resource access-status note");
  const flags = item.templateFlags.length ? "generic-template phrases " + item.templateFlags.join(",") : "";
  console.log("NEEDS WORK [Y" + item.year + "] " + item.title + " — " + item.chars + " chars; missing: " + (missing.join(", ") || "none") + (flags ? "; " + flags : ""));
}
if (incomplete.length > 100) console.log("... and " + (incomplete.length - 100) + " additional sections");
if (countMismatch) {
  console.error("Curriculum section count/uniqueness check failed.");
  process.exitCode = 1;
}
if (incomplete.length) {
  console.error("Curriculum quality gate failed: " + incomplete.length + " lesson sections did not meet the automated screening criteria above.");
  process.exitCode = 1;
}
