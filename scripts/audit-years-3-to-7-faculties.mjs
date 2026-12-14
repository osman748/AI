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
for (let year = 3; year <= 4; year++) {
  for (const faculty of faculties) {
    const relative = "lessons/" + faculty.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-") + "/year-" + year + "/TEACHING-EXPANSION.md";
    const expansion = await readFile(relative, "utf8");
    const lessons = expansion.split(/^## Day\s+/m).slice(1);
    const issues = [];
    if (lessons.length !== 20) issues.push("expected 20 importer-visible teaching lessons, found " + lessons.length);
    const markers = ["**Learning outcomes:**","**Core study:**","**Worked example:**","**Guided practice:**","**Independent work:**","**Check:**","**Self-check answer:**","**Study references:**","**Evidence:**"];
    for (const lesson of lessons) {
      const title = lesson.split("\n", 1)[0];
      if (lesson.length < 2500) issues.push(title + " is under the 2,500-character instructional-depth threshold (" + lesson.length + ")");
      for (const marker of markers) {
        if (!lesson.includes(marker)) { issues.push(title + " missing " + marker); break; }
      }
    }
    console.log("Year " + year + " / " + faculty + " importer-visible expansion: " + (issues.length ? "FAIL — " + issues.join("; ") : "PASS — 20 lessons, 2,500+ characters each, worked examples, practice, checks, references and evidence"));
    if (issues.length) failed = true;
  }
}

// Academic review pass 2: source traceability, release hygiene and safety framing.
for (let year = 3; year <= 4; year++) {
  for (const faculty of faculties) {
    const relative = "lessons/" + faculty.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-") + "/year-" + year + "/TEACHING-EXPANSION.md";
    const expansion = await readFile(relative, "utf8");
    const lessons = expansion.split(/^## Day\s+/m).slice(1);
    const issues = [];
    const forbidden = [/\bTODO\b/i, /\bTBD\b/i, /lorem ipsum/i, /example\.com/i, /coming soon/i];
    const preamble = expansion.split(/^## Day\s+/m, 1)[0];
    if (["Engineering", "Chemistry", "Biology"].includes(faculty) && !/safety|supervis|risk assessment|biosafety/i.test(preamble)) {
      issues.push("applied-science course introduction lacks an explicit safety/supervision boundary");
    }
    for (const lesson of lessons) {
      const title = lesson.split("\n", 1)[0];
      const urls = [...lesson.matchAll(/https:\/\/[^\s)]+/g)];
      if (!urls.length) issues.push(title + " has no directly accessible study-resource URL");
      if (/http:\/\//.test(lesson)) issues.push(title + " contains a non-HTTPS resource URL");
      for (const pattern of forbidden) if (pattern.test(lesson)) issues.push(title + " contains a placeholder or unfinished-content marker");
      if (!lesson.includes("**Evidence:**")) issues.push(title + " lacks a learner evidence/deliverable requirement");
    }
    console.log("Year " + year + " / " + faculty + " academic review pass 2: " + (issues.length ? "FAIL — " + issues.join("; ") : "PASS — traceable HTTPS resources, evidence requirements, release hygiene and safety framing"));
    if (issues.length) failed = true;
  }
}


// Years 5–7: audit the actual faculty teaching expansions consumed by the importer.
// The parallel interdisciplinary DAILY-CURRICULUM files are overview maps; they are not
// accepted as substitutes for these detailed course lessons.
for (let year = 5; year <= 7; year++) {
  for (const faculty of faculties) {
    const slug = faculty.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-");
    const relative = "lessons/" + slug + "/year-" + year + "/TEACHING-EXPANSION.md";
    const expansion = await readFile(relative, "utf8");
    const lessons = expansion.split(/^## Day\\s+/m).slice(1);
    const issues = [];
    if (lessons.length !== 20) issues.push("expected 20 importer-visible teaching lessons, found " + lessons.length);
    const markers = ["**Learning outcomes:**","**Core study:**","**Worked example:**","**Guided practice:**","**Independent work:**","**Check:**","**Self-check answer:**","**Study references:**"];
    const workedExamples = new Set();
    const paragraphFrequency = new Map();
    let totalUrls = 0;
    for (const lesson of lessons) {
      const title = lesson.split("\\n", 1)[0];
      if (lesson.length < 3000) issues.push(title + " is under the 3,000-character university lesson threshold (" + lesson.length + ")");
      for (const marker of markers) if (!lesson.includes(marker)) { issues.push(title + " missing " + marker); break; }
      if (!lesson.includes("**Evidence:**") && !lesson.includes("**Evidence to retain:**")) issues.push(title + " lacks a learner evidence/deliverable requirement");
      const example = lesson.match(/\\*\\*Worked example:\\*\\*([\\s\\S]*?)(?=\\n\\*\\*Guided practice:)/);
      if (!example || example[1].trim().length < 120) issues.push(title + " lacks a substantive worked example");
      else workedExamples.add(example[1].trim());
      const urls = [...lesson.matchAll(/https:\\/\\/[^\\s)]+/g)];
      totalUrls += urls.length;
      if (urls.length < 2) issues.push(title + " has fewer than two HTTPS study references");
      if (/http:\\/\\//.test(lesson)) issues.push(title + " contains a non-HTTPS study reference");
      const evidence = /\\*\\*Evidence(?: to retain)?:\\*\\*[\\s\\S]*?(?=\\n\\*\\*|$)/.test(lesson);
      if (!evidence) issues.push(title + " evidence requirement is not readable as a labelled section");
      const forbidden = [/\\bTODO\\b/i,/\\bTBD\\b/i,/lorem ipsum/i,/example\\.com/i,/coming soon/i];
      for (const pattern of forbidden) if (pattern.test(lesson)) issues.push(title + " contains an unfinished-content placeholder");
      for (const paragraph of lesson.split(/\\n\\n+/).map(value => value.trim()).filter(value => value.length > 350 && !value.startsWith("**"))) {
        paragraphFrequency.set(paragraph, (paragraphFrequency.get(paragraph) || 0) + 1);
      }
    }
    if (workedExamples.size < 18) issues.push("worked examples are not sufficiently distinct (" + workedExamples.size + " unique across " + lessons.length + " lessons)");
    const repeatedBoilerplate = [...paragraphFrequency.entries()].filter(([paragraph,count]) => count >= 10);
    if (repeatedBoilerplate.length) issues.push(repeatedBoilerplate.length + " long non-labelled paragraphs repeat in 10 or more lessons; replace generic boilerplate with discipline- and topic-specific instruction");
    if (["Engineering","Chemistry","Biology"].includes(faculty) && !/safety|supervis|risk assessment|biosafety|ethics approval/i.test(expansion.split(/^## Day\\s+/m,1)[0])) {
      issues.push("applied-science introduction lacks an explicit safety/supervision boundary");
    }
    console.log("Year " + year + " / " + faculty + " importer-visible academic review: " + (issues.length ? "FAIL — " + issues.join("; ") : "PASS — 20 lessons, 3,000+ characters each, distinct worked examples, two or more HTTPS resources, evidence and safety checks") + " (" + totalUrls + " HTTPS references)");
    if (issues.length) failed = true;
  }
}

// Academic review pass 2 for Years 5–7: source traceability and release hygiene.
for (let year = 5; year <= 7; year++) {
  for (const faculty of faculties) {
    const slug = faculty.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-");
    const relative = "lessons/" + slug + "/year-" + year + "/TEACHING-EXPANSION.md";
    const expansion = await readFile(relative, "utf8");
    const lessons = expansion.split(/^## Day\\s+/m).slice(1);
    const issues = [];
    for (const lesson of lessons) {
      const title = lesson.split("\\n",1)[0];
      const urls = [...lesson.matchAll(/https:\\/\\/[^\\s)]+/g)];
      if (!urls.length) issues.push(title + " has no HTTPS study reference");
      if (/http:\\/\\//.test(lesson)) issues.push(title + " has a non-HTTPS reference");
      if (!/edition|version|chapter|course|record|dataset|DOI|accession|standard/i.test(lesson.match(/\\*\\*Study references:\\*\\*[\\s\\S]*?(?=\\n\\*\\*Evidence|$)/)?.[0] || "")) {
        issues.push(title + " resource guidance lacks an edition, version, chapter, course, record or stable identifier cue");
      }
    }
    const preamble = expansion.split(/^## Day\\s+/m,1)[0];
    if (["Engineering","Chemistry","Biology"].includes(faculty) && !/safety|supervis|risk assessment|biosafety|ethics approval/i.test(preamble)) {
      issues.push("applied-science preamble lacks a safety or approval boundary");
    }
    console.log("Year " + year + " / " + faculty + " academic review pass 2: " + (issues.length ? "FAIL — " + issues.join("; ") : "PASS — HTTPS sources, traceability cues, safety boundaries and release hygiene"));
    if (issues.length) failed = true;
  }
}

if (failed) process.exitCode = 1;
