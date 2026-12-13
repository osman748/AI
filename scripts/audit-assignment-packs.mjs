import { readFile } from "node:fs/promises";

const source = await readFile("platform/api/prisma/extended-assignment-packs.ts", "utf8");
const keys = [...source.matchAll(/^\s+\["([^"]+)", \{$/gm)].map(match => match[1]);
const titles = source.split("\n").filter(line => line.trimStart().startsWith("title: ")).map(line => JSON.parse(line.trim().slice(7).replace(/,$/, "")));
const instructions = source.split("\n").filter(line => line.trimStart().startsWith("instructions: ")).map(line => JSON.parse(line.trim().slice(14).replace(/,$/, "")));
const required = ["Purpose and task","Required submission","Academic standards","Resources and access","Assessment rubric (100 points)","Accessibility and integrity"];
let failed = false;
if (keys.length !== 40 || new Set(keys).size !== 40) { console.error("Expected 40 unique faculty/year assignment keys; found " + keys.length); failed = true; }
if (titles.length !== 40 || new Set(titles).size !== 40) { console.error("Expected 40 unique assignment titles; found " + titles.length); failed = true; }
if (instructions.length !== 40) { console.error("Expected 40 complete assignment instruction blocks; found " + instructions.length); failed = true; }
for (let i = 0; i < instructions.length; i++) {
  const body = instructions[i];
  const missing = required.filter(marker => !body.includes(marker));
  if (body.length < 1500 || missing.length) { console.error("Assignment brief " + keys[i] + " failed: " + (body.length < 1500 ? "under 1,500 characters; " : "") + missing.join(", ")); failed = true; }
}
console.log("Course-specific assignment audit: " + instructions.length + "/40 briefs; unique titles " + new Set(titles).size + "; minimum length " + (instructions.length ? Math.min(...instructions.map(x => x.length)) : 0) + " characters.");
if (failed) process.exitCode = 1;
