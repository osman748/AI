import { readFile } from "node:fs/promises";
const faculties = ["Mathematics","Physics","Engineering","Chemistry","Biology","Arts & Humanities","Social Sciences","Business & Management"];
let failed = false;
for (let year = 3; year <= 7; year++) {
  const source = await readFile(`lessons/interdisciplinary/year-${year}/DAILY-CURRICULUM.md`, "utf8");
  for (const faculty of faculties) {
    const lessons = source.split(/^## /m).filter(section => section.startsWith(faculty + " · Day "));
    const issues = [];
    if (lessons.length !== 20) issues.push(`expected 20 lessons, found ${lessons.length}`);
    for (const lesson of lessons) {
      for (const marker of ["**Learning outcomes:**","**Core study:**","**Worked application:**","**Practice:**","**Check:**","**Self-check answer:**","**Study references:**"]) {
        if (!lesson.includes(marker)) { issues.push(lesson.split("\\n",1)[0] + " missing " + marker); break; }
      }
      if (lesson.length < 900) issues.push(lesson.split("\\n",1)[0] + " is too short for a developed lesson");
    }
    console.log(`Year ${year} / ${faculty}: ${issues.length ? "FAIL — " + issues.join("; ") : "PASS — 20 developed lessons with resources and checks"}`);
    if (issues.length) failed = true;
  }
}

const commonCorePath = "lessons/year-7/CS-COMMON-RESEARCH-CAPSTONE.md";
const commonCore = (await readFile(commonCorePath, "utf8")).split(/^## Assessment and progression\\s*$/m)[0];
const commonCoreDays = commonCore.split(/(?=^## Day \\d+\\s+[—-])/m).filter(section => /^## Day \\d+\\s+[—-]/m.test(section));
const coreMarkers = [
  [/\\*\\*Outcomes:\\*\\*/i, "learning outcomes"],
  [/\\*\\*(?:Teacher-led instruction|Instruction):\\*\\*/i, "teacher-led instruction"],
  [/\\*\\*Worked example:\\*\\*/i, "worked example"],
  [/\\*\\*Guided practice:\\*\\*/i, "guided practice"],
  [/\\*\\*Independent task:\\*\\*/i, "independent task"],
  [/\\*\\*Knowledge check:\\*\\*/i, "knowledge check"],
  [/\\*\\*Answer:\\*\\*/i, "answer rationale"],
  [/\\*\\*Evidence:\\*\\*/i, "assessable evidence"],
  [/\\*\\*Extended classroom studio/i, "extended classroom studio"]
];
if (commonCoreDays.length !== 20) {
  console.error(`Year 7 CS common core: FAIL — expected 20 daily lessons, found ${commonCoreDays.length}`);
  failed = true;
} else {
  for (const lesson of commonCoreDays) {
    const title = lesson.split("\\n", 1)[0];
    const issues = coreMarkers.filter(([pattern]) => !pattern.test(lesson)).map(([, label]) => label);
    if (lesson.length < 1800) issues.push("lesson below 1,800 characters");
    console.log(`${title}: ${issues.length ? "FAIL — " + issues.join(", ") : "PASS — developed daily classroom studio"}`);
    if (issues.length) failed = true;
  }
}
const specialistTracks = [
  ["Track A", "lessons/year-7/track-a.md"],
  ["Track B", "lessons/year-7/track-b.md"],
  ["Track C1", "lessons/year-7/track-c1.md"],
  ["Track C2", "lessons/year-7/track-c2.md"],
  ["Track C3", "lessons/year-7/track-c3.md"]
];
for (const [label, path] of specialistTracks) {
  const markdown = await readFile(path, "utf8");
  const lessons = markdown.split(/(?=^## Day \\d+\\s*:)/m).filter(section => /^## Day \\d+\\s*:/m.test(section));
  const issues = [];
  if (lessons.length !== 10) issues.push(`expected 10 elective lessons, found ${lessons.length}`);
  for (const lesson of lessons) {
    for (const marker of ["Learning outcomes", "Independent practice", "Knowledge check", "Mastery evidence", "References"]) {
      if (!lesson.includes(marker)) { issues.push(lesson.split("\\n", 1)[0] + " missing " + marker); break; }
    }
    if (lesson.length < 3500) issues.push(lesson.split("\\n", 1)[0] + " is below the developed specialist-lesson threshold");
  }
  console.log(`Year 7 CS ${label}: ${issues.length ? "FAIL — " + issues.join("; ") : "PASS — 10 developed elective lessons"}`);
  if (issues.length) failed = true;
}

if (failed) process.exitCode = 1;
