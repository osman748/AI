import { readFile } from "node:fs/promises";

const source = await readFile("platform/api/prisma/extended-course-assessment-packs.ts", "utf8");
const keys = [...source.matchAll(/^\\s+\\["([^"]+)", \\{$/gm)].map(match => match[1]);
const blocks = [...source.matchAll(/^\\s+questions: \\[([\\s\\S]*?)^\\s+\\]/gm)].map(match => match[1]);
let failed = keys.length !== 40 || blocks.length !== 40 || new Set(keys).size !== keys.length;
let total = 0;

for (let i = 0; i < blocks.length; i++) {
  const entries = blocks[i].split("\\n").map(line => line.trim()).filter(line => line.startsWith("{"));
  if (entries.length !== 3) {
    console.error("Invalid question count for " + keys[i] + ": expected 3, found " + entries.length);
    failed = true;
    continue;
  }
  const prompts = new Set();
  for (const line of entries) {
    try {
      const question = JSON.parse(line.replace(/,$/, ""));
      total++;
      const options = Array.isArray(question.options) ? question.options : [];
      const issues = [];
      if (!question.prompt || question.prompt.trim().length < 20) issues.push("missing or short prompt");
      if (options.length !== 4) issues.push("must have exactly four answer options");
      if (new Set(options.map(value => String(value).trim().toLowerCase())).size !== options.length) issues.push("duplicate answer options");
      if (!options.includes(question.correctAnswer)) issues.push("correct answer is not one of the options");
      if (!question.correctAnswer || String(question.correctAnswer).trim().length < 8) issues.push("missing or short correct answer");
      if (!question.explanation || question.explanation.trim().length < 20) issues.push("missing or short answer rationale");
      const normalisedPrompt = String(question.prompt || "").trim().toLowerCase();
      if (prompts.has(normalisedPrompt)) issues.push("duplicate prompt within this course pack");
      prompts.add(normalisedPrompt);
      if (issues.length) {
        console.error("Invalid question in " + keys[i] + ": " + question.prompt + " — " + issues.join(", "));
        failed = true;
      }
    } catch (error) {
      console.error("Invalid JSON question in " + keys[i] + ": " + error.message);
      failed = true;
    }
  }
}
console.log("Course-specific assessment audit: " + keys.length + " course packs; " + blocks.length + " question sets; " + total + " questions checked for structure, unique prompts/options, answer keys and rationales.");
if (failed) process.exitCode = 1;
