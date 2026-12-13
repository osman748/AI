import { readFile } from "node:fs/promises";
const file = "lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md";
const source = await readFile(file, "utf8");
const disciplines = ["Mathematics","Physics","Engineering","Chemistry","Biology","Arts & Humanities","Social Sciences","Business & Management"];
let failed = false;
for (const discipline of disciplines) {
  const sections = source.split(/^## /m).filter(section => section.startsWith(discipline + " · Day "));
  const days = sections.map(section => section.split("\n",1)[0]);
  const missing = [];
  if (days.length !== 12) missing.push("expected 12 day-by-day lessons, found " + days.length);
  for (const section of sections) {
    for (const marker of ["**Learning outcomes:**","**Core study:**","**Worked application:**","**Practice:**","**Check:**"]) {
      if (!section.includes(marker)) { missing.push(section.split("\n",1)[0] + " lacks " + marker); break; }
    }
  }
  const result = discipline + ": " + (missing.length ? "FAIL — " + missing.join("; ") : "PASS — 12 structured daily lessons");
  console.log(result);
  if (missing.length) failed = true;
}
if (failed) process.exitCode = 1;
