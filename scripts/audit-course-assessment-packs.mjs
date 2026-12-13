import { readFile } from "node:fs/promises";
const source = await readFile("platform/api/prisma/extended-course-assessment-packs.ts", "utf8");
const keys = [...source.matchAll(/^\s+\["([^"]+)", \{$/gm)].map(match => match[1]);
const blocks = [...source.matchAll(/^\s+questions: \[([\s\S]*?)^\s+\]/gm)].map(match => match[1]);
let failed = keys.length !== 40 || blocks.length !== 40;
for (let i = 0; i < blocks.length; i++) {
  const block = blocks[i];
  const count = (block.match(/"prompt":/g) || []).length;
  if (count !== 3 || !block.includes('"correctAnswer"') || !block.includes('"explanation"')) {
    console.error("Invalid question pack for " + keys[i] + ": expected three keyed questions.");
    failed = true;
  }
}
const total = blocks.reduce((n, block) => n + (block.match(/"prompt":/g) || []).length, 0);
console.log("Course-specific assessment audit: " + keys.length + " course packs; " + blocks.length + " question sets; " + total + " targeted questions.");
if (failed) process.exitCode = 1;
