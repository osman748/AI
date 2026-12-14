import { readFile } from "node:fs/promises";
const file = "lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md";
const source = await readFile(file, "utf8");
const disciplines = ["Mathematics","Physics","Engineering","Chemistry","Biology","Arts & Humanities","Social Sciences","Business & Management"];
let failed = false;
for (const discipline of disciplines) {
  const sections = source.split(/^## /m).filter(section => section.startsWith(discipline + " · Day "));
  const days = sections.map(section => section.split("\n",1)[0]);
  const missing = [];
  if (days.length !== 20) missing.push("expected 20 day-by-day lessons, found " + days.length);
  if (new Set(days).size !== 20) missing.push("day headings are duplicated");
  const requiredMarkers = ["**Learning outcomes:**","**Core study:**","**Worked application:**","**Practice:**","**Check:**","**Study references:**","**Extended instruction and practical:**","**Evidence:**","**Access note:**"];
  for (const section of sections) {
    const heading = section.split("\n",1)[0];
    if (section.length < 1500) missing.push(heading + " is under 1,500 characters");
    for (const marker of requiredMarkers) {
      if (!section.includes(marker)) missing.push(heading + " lacks " + marker);
    }
  }
  const result = discipline + ": " + (missing.length ? "FAIL — " + missing.join("; ") : "PASS — 20 structured daily lessons");
  console.log(result);
  if (missing.length) failed = true;
}
if (failed) process.exitCode = 1;
