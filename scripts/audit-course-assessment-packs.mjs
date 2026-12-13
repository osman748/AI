import { readFile } from "node:fs/promises";
const source = await readFile("platform/api/prisma/extended-course-assessment-packs.ts", "utf8");
const keys = [...source.matchAll(/^\s+\["([^"]+)", \{$/gm)].map(match => match[1]);
const blocks = [...source.matchAll(/^\s+questions: \[([\s\S]*?)^\s+\]/gm)].map(match => match[1]);
let failed = keys.length !== 40 || blocks.length !== 40;
let total = 0;
for (let i = 0; i < blocks.length; i++) {
  const entries = blocks[i].split("\n").map(line => line.trim()).filter(line => line.startsWith("{"));
  if (entries.length !== 3) { console.error("Invalid question count for " + keys[i]); failed = true; continue; }
  for (const line of entries) {
    try {
      const question = JSON.parse(line.replace(/,$/, ""));
      total++;
      if (!question.prompt || question.prompt.length < 20 || question.options?.length !== 4 ||
          !question.options.includes(question.correctAnswer) || !question.explanation || question.explanation.length < 20) {
        console.error("Invalid question structure in " + keys[i] + ": " + question.prompt);
        failed = true;
      }
    } catch (error) {
      console.error("Invalid JSON question in " + keys[i] + ": " + error.message);
      failed = true;
    }
  }
}
console.log("Course-specific assessment audit: " + keys.length + " course packs; " + blocks.length + " question sets; " + total + " validated questions.");
if (failed) process.exitCode = 1;
