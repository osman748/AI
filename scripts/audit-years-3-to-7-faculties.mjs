import { readFile } from "node:fs/promises";
const faculties = ["Mathematics","Physics","Engineering","Chemistry","Biology","Arts & Humanities","Social Sciences","Business & Management"];
let failed = false;
for (let year = 3; year <= 7; year++) {
  const source = await readFile(`lessons/interdisciplinary/year-${year}/DAILY-CURRICULUM.md`, "utf8");
  for (const faculty of faculties) {
    const lessons = source.split(/^## /m).filter(section => section.startsWith(faculty + " · Day "));
    const issues = [];
    if (lessons.length !== 12) issues.push(`expected 12 lessons, found ${lessons.length}`);
    for (const lesson of lessons) {
      for (const marker of ["**Learning outcomes:**","**Core study:**","**Worked application:**","**Practice:**","**Check:**","**Self-check answer:**","**Study references:**"]) {
        if (!lesson.includes(marker)) { issues.push(lesson.split("\\n",1)[0] + " missing " + marker); break; }
      }
      if (lesson.length < 900) issues.push(lesson.split("\\n",1)[0] + " is too short for a developed lesson");
    }
    console.log(`Year ${year} / ${faculty}: ${issues.length ? "FAIL — " + issues.join("; ") : "PASS — 12 developed lessons with resources and checks"}`);
    if (issues.length) failed = true;
  }
}
if (failed) process.exitCode = 1;
