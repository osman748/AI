import { readFile } from "node:fs/promises";
const source = await readFile("platform/api/prisma/extended-course-assessment-packs.ts", "utf8");
const keys = [...source.matchAll(/^\s+\["([^"]+)", \{$/gm)].map(match => match[1]);
const questions = [...source.matchAll(/^\s+questions: \[([\s\S]*?)^\s+\]/gm)].map(match => match[1]);
let failed = keys.length !== 40 || questions.length !== 40;
for (let i = 0; i < questions.length; i++) {
  const block = questions[i];
  const count = (block.match(/"prompt":/g) || []).length;
  if (count !== 3 || !block.includes('"correctAnswer"') || !block.includes('"explanation"')) {
    console.error("Invalid question pack for " + keys[i] + ": expected three keyed questions.");
    failed = true;
  }
}
console.log("Course-specific assessment audit: " + keys.length + " course packs; " + questions.length + " question sets; " + questions.reduce((n,b)=>n+(b.match(/"prompt":/g)||[]).length,0) + " targeted questions.");
if (failed) process.exitCode = 1;
