import { readFile } from "node:fs/promises";

const source = await readFile("platform/api/prisma/extended-assignment-packs.ts", "utf8");
const keys = [...source.matchAll(/^\s+\["([^"]+)", \{$/gm)].map(match => match[1]);
const titles = source.split("\n").filter(line => line.trimStart().startsWith("title: ")).map(line => JSON.parse(line.trim().slice(7).replace(/,$/, "")));
const instructions = source.split("\n").filter(line => line.trimStart().startsWith("instructions: ")).map(line => JSON.parse(line.trim().slice(14).replace(/,$/, "")));
const required = ["Purpose and task","Required submission","Academic standards","Resources and access","Assessment rubric (100 points)","Accessibility and integrity"];

const yearTwoSource = await readFile("platform/api/prisma/year-two-assignment-packs.ts", "utf8");
const yearTwoEntries = yearTwoSource.split("\n").filter(line => line.startsWith("  \"")).map(line => { const match = line.match(/^  "([^"]+)": [{] title: (".*"), instructions: (".*") [}],$/); return match ? { key: match[1], title: JSON.parse(match[2]), instructions: JSON.parse(match[3]) } : null; }).filter(Boolean);

let failed = false;

function rubricWeightTotal(instructions) {
  const marker = "Assessment rubric (100 points)";
  const start = instructions.indexOf(marker);
  if (start < 0) return null;
  const line = instructions.slice(start + marker.length).split("\\n").map(value => value.trim()).find(Boolean) || "";
  const weights = [...line.matchAll(/\\b(\\d{1,2})\\b(?=\\s*(?:;|\\.|$))/g)].map(match => Number(match[1]));
  return weights.length ? weights.reduce((sum, value) => sum + value, 0) : null;
}
function checkRubric(instructions, label) {
  const total = rubricWeightTotal(instructions);
  if (total !== 100) {
    console.error(label + " rubric must total 100 points; parsed " + String(total));
    failed = true;
  }
}

if (keys.length !== 40 || new Set(keys).size !== 40) { console.error("Expected 40 unique faculty/year assignment keys; found " + keys.length); failed = true; }
if (titles.length !== 40 || new Set(titles).size !== 40) { console.error("Expected 40 unique assignment titles; found " + titles.length); failed = true; }
if (instructions.length !== 40) { console.error("Expected 40 complete assignment instruction blocks; found " + instructions.length); failed = true; }
for (let i = 0; i < instructions.length; i++) {
  const body = instructions[i];
  const missing = required.filter(marker => !body.includes(marker));
  checkRubric(body, "Year 3–7 " + keys[i]);
  if (body.length < 1500 || missing.length) { console.error("Assignment brief " + keys[i] + " failed: " + (body.length < 1500 ? "under 1,500 characters; " : "") + missing.join(", ")); failed = true; }
}
console.log("Course-specific assignment audit: " + instructions.length + "/40 briefs; unique titles " + new Set(titles).size + "; minimum length " + (instructions.length ? Math.min(...instructions.map(x => x.length)) : 0) + " characters.");

const yearTwoRequired = required;
if (yearTwoEntries.length !== 8 || new Set(yearTwoEntries.map(x => x.key)).size !== 8) { console.error("Expected 8 unique Year 2 assignment packs; found " + yearTwoEntries.length); failed = true; }
if (new Set(yearTwoEntries.map(x => x.title)).size !== 8) { console.error("Year 2 assignment titles are not unique."); failed = true; }
for (const entry of yearTwoEntries) {
  const missing = yearTwoRequired.filter(marker => !entry.instructions.includes(marker));
  checkRubric(entry.instructions, "Year 2 " + entry.key);
  if (entry.instructions.length < 1500 || missing.length) { console.error("Year 2 assignment brief " + entry.key + " failed: " + (entry.instructions.length < 1500 ? "under 1,500 characters; " : "") + missing.join(", ")); failed = true; }
}
console.log("Year 2 assignment audit: " + yearTwoEntries.length + "/8 discipline-specific briefs; minimum length " + (yearTwoEntries.length ? Math.min(...yearTwoEntries.map(x => x.instructions.length)) : 0) + " characters.");

const seedSource = await readFile("platform/api/prisma/seed.ts", "utf8");
const yearOneSlugs = ["year-1-programming-foundations","mathematics-foundations","physics-foundations","engineering-foundations","chemistry-foundations","biology-foundations","arts-humanities-foundations","social-sciences-foundations","business-management-foundations"];
function readQuotedJson(source, start) {
  if (source[start] !== '"') throw new Error("Expected JSON string at " + start);
  let end = start + 1, escaped = false;
  for (; end < source.length; end++) {
    const ch = source[end];
    if (escaped) { escaped = false; continue; }
    if (ch.charCodeAt(0) === 92) { escaped = true; continue; }
    if (ch === '"') break;
  }
  if (end >= source.length) throw new Error("Unterminated JSON string");
  return JSON.parse(source.slice(start, end + 1));
}
const yearOneEntries = yearOneSlugs.map(slug => {
  const courseStart = seedSource.indexOf(`slug:"${slug}"`);
  if (courseStart < 0) throw new Error("Missing Year 1 assessment course " + slug);
  const assignmentStart = seedSource.indexOf("assignment:{", courseStart);
  if (assignmentStart < 0) throw new Error("Missing Year 1 assignment " + slug);
  const block = seedSource.slice(assignmentStart);
  const titleStart = block.indexOf("title:") + 6;
  const title = readQuotedJson(block, titleStart);
  const instructionsStart = block.indexOf("instructions:") + 13;
  const instructions = readQuotedJson(block, instructionsStart);
  return { slug, title, instructions };
});
if (yearOneEntries.length !== 9 || new Set(yearOneEntries.map(x => x.title)).size !== 9) { console.error("Expected 9 unique Year 1 assignments; found " + yearOneEntries.length); failed = true; }
for (const entry of yearOneEntries) {
  const missing = required.filter(marker => !entry.instructions.includes(marker));
  checkRubric(entry.instructions, "Year 1 " + entry.slug);
  if (entry.instructions.length < 1500 || missing.length) { console.error("Year 1 assignment " + entry.slug + " failed: " + (entry.instructions.length < 1500 ? "under 1,500 characters; " : "") + missing.join(", ")); failed = true; }
}
console.log("Year 1 assignment audit: " + yearOneEntries.length + "/9 discipline-specific briefs; minimum length " + (yearOneEntries.length ? Math.min(...yearOneEntries.map(x => x.instructions.length)) : 0) + " characters.");

const csSlugs = ["year-2-programming-data-structures","year-3-operating-systems-networks","year-4-computation-language-engineering","year-5-application-cloud-engineering","year-6-advanced-systems-ai-security","year-7-specialisation-research"];
const csAssignmentEntries = csSlugs.map(slug => {
  const courseStart = seedSource.indexOf(`slug:"${slug}"`);
  if (courseStart < 0) throw new Error("Missing CS assignment course " + slug);
  const assignmentStart = seedSource.indexOf("assignment:{", courseStart);
  if (assignmentStart < 0) throw new Error("Missing CS assignment " + slug);
  const block = seedSource.slice(assignmentStart);
  const title = readQuotedJson(block, block.indexOf("title:") + 6);
  const instructions = readQuotedJson(block, block.indexOf("instructions:") + 13);
  return { slug, title, instructions };
});
if (csAssignmentEntries.length !== 6 || new Set(csAssignmentEntries.map(x => x.title)).size !== 6) { console.error("Expected 6 unique CS Years 2–7 assignments; found " + csAssignmentEntries.length); failed = true; }
for (const entry of csAssignmentEntries) {
  const missing = required.filter(marker => !entry.instructions.includes(marker));
  checkRubric(entry.instructions, "Computer Science " + entry.slug);
  if (entry.instructions.length < 1500 || missing.length) { console.error("CS assignment " + entry.slug + " failed: " + (entry.instructions.length < 1500 ? "under 1,500 characters; " : "") + missing.join(", ")); failed = true; }
}
console.log("CS assignment audit: " + csAssignmentEntries.length + "/6 Years 2–7 briefs; minimum length " + (csAssignmentEntries.length ? Math.min(...csAssignmentEntries.map(x => x.instructions.length)) : 0) + " characters.");



if (failed) process.exitCode = 1;
