import { readFile } from "node:fs/promises";

const faculties = [
  "mathematics", "physics", "engineering", "chemistry", "biology",
  "arts-humanities", "social-sciences", "business-management"
];
const appliedScience = new Set(["engineering", "chemistry", "biology"]);
const years = [5, 6, 7];
const requiredGroups = [
  ["**Learning outcomes:**"],
  ["**Core study:**"],
  ["**Worked example:**", "**Worked application:**"],
  ["**Guided practice:**", "**Practice:**"],
  ["**Independent work:**"],
  ["**Check:**"],
  ["**Self-check answer:**"],
  ["**Study references:**"],
  ["**Evidence", "**Evidence to retain:**"]
];
const forbidden = [/\bTODO\b/i, /\bTBD\b/i, /lorem ipsum/i, /example\.com/i, /coming soon/i];
let failures = 0;
let totalLessons = 0;
let totalHttps = 0;

function report(scope, issues) {
  if (issues.length) {
    failures += issues.length;
    console.error("FAIL " + scope + ": " + issues.join("; "));
  } else {
    console.log("PASS " + scope);
  }
}

for (const year of years) {
  for (const faculty of faculties) {
    const path = `lessons/${faculty}/year-${year}/TEACHING-EXPANSION.md`;
    let source;
    try {
      source = await readFile(path, "utf8");
    } catch (error) {
      report(`Year ${year} / ${faculty}`, [`missing teaching expansion: ${path}`]);
      continue;
    }

    const sections = source.split(/^## Day\\s+/m).slice(1);
    const issues = [];
    if (sections.length !== 20) {
      issues.push(`expected 20 daily lessons, found ${sections.length}`);
    }
    const preamble = source.split(/^## Day\\s+/m, 1)[0];
    if (appliedScience.has(faculty) && !/safety|supervis|risk assessment|biosafety/i.test(preamble)) {
      issues.push("course introduction lacks safety/supervision boundaries");
    }

    for (let index = 0; index < sections.length; index++) {
      const lesson = sections[index];
      const title = lesson.split("\\n", 1)[0].trim() || `Day ${index + 1}`;
      totalLessons++;
      if (lesson.length < 2500) issues.push(`${title}: under 2,500 characters (${lesson.length})`);
      for (const group of requiredGroups) {
        if (!group.some(marker => lesson.includes(marker))) {
          issues.push(`${title}: missing ${group.join(" or ")}`);
        }
      }
      const urls = [...lesson.matchAll(/https:\\/\\/[^\\s)]+/g)];
      totalHttps += urls.length;
      if (urls.length < 1) issues.push(`${title}: no HTTPS study reference`);
      if (/http:\\/\\//.test(lesson)) issues.push(`${title}: contains non-HTTPS URL`);
      for (const pattern of forbidden) {
        if (pattern.test(lesson)) issues.push(`${title}: unfinished-content placeholder detected`);
      }
    }
    report(`Year ${year} / ${faculty} (${sections.length} lessons)`, issues);
  }
}

console.log(`Audited ${totalLessons} lessons and ${totalHttps} HTTPS reference occurrences across Years 5–7.`);
if (failures) {
  console.error(`Curriculum audit failed with ${failures} issue(s).`);
  process.exitCode = 1;
} else {
  console.log("Curriculum audit passed.");
}
