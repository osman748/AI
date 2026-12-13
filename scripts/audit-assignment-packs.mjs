import { extendedAssignmentPacks } from "../platform/api/prisma/extended-assignment-packs.js";

const disciplines = ["Mathematics","Physics","Engineering","Chemistry","Biology","Arts & Humanities","Social Sciences","Business & Management"];
let failed = false;
for (const discipline of disciplines) {
  for (let year = 3; year <= 7; year++) {
    const pack = extendedAssignmentPacks[`${discipline}:${year}`];
    const issues = [];
    if (!pack) issues.push("missing assignment pack");
    else {
      if (pack.title.length < 20) issues.push("title too short");
      if (pack.instructions.length < 1500) issues.push("instructions too short");
      for (const marker of ["Required submission","Academic standards","Resources and access","Assessment rubric","Accessibility and integrity"]) {
        if (!pack.instructions.includes(marker)) issues.push("missing " + marker);
      }
      if (/Applied Research and Practice Portfolio/.test(pack.title)) issues.push("generic portfolio title");
    }
    console.log(`${discipline} Year ${year}: ${issues.length ? "FAIL — " + issues.join("; ") : "PASS — course-specific project brief and rubric"}`);
    if (issues.length) failed = true;
  }
}
if (Object.keys(extendedAssignmentPacks).length !== 40) {
  console.error("Expected exactly 40 discipline/year assignment briefs.");
  failed = true;
}
if (failed) process.exitCode = 1;
