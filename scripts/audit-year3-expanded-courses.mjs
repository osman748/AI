import { readFile } from "node:fs/promises";

const courses = [
  {
    discipline: "Year 7 Mathematics",
    importerKey: "Mathematics",
    file: "lessons/mathematics/year-7/TEACHING-EXPANSION.md",
    importerPath: "lessons/mathematics/year-7/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 7 Physics",
    importerKey: "Physics",
    file: "lessons/physics/year-7/TEACHING-EXPANSION.md",
    importerPath: "lessons/physics/year-7/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 7 Engineering",
    importerKey: "Engineering",
    file: "lessons/engineering/year-7/TEACHING-EXPANSION.md",
    importerPath: "lessons/engineering/year-7/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 7 Chemistry",
    importerKey: "Chemistry",
    file: "lessons/chemistry/year-7/TEACHING-EXPANSION.md",
    importerPath: "lessons/chemistry/year-7/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 7 Biology",
    importerKey: "Biology",
    file: "lessons/biology/year-7/TEACHING-EXPANSION.md",
    importerPath: "lessons/biology/year-7/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 7 Arts & Humanities",
    importerKey: "Arts & Humanities",
    file: "lessons/arts-humanities/year-7/TEACHING-EXPANSION.md",
    importerPath: "lessons/arts-humanities/year-7/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 7 Social Sciences",
    importerKey: "Social Sciences",
    file: "lessons/social-sciences/year-7/TEACHING-EXPANSION.md",
    importerPath: "lessons/social-sciences/year-7/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 7 Business & Management",
    importerKey: "Business & Management",
    file: "lessons/business-management/year-7/TEACHING-EXPANSION.md",
    importerPath: "lessons/business-management/year-7/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 6 Mathematics",
    importerKey: "Mathematics",
    file: "lessons/mathematics/year-6/TEACHING-EXPANSION.md",
    importerPath: "lessons/mathematics/year-6/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 6 Physics",
    importerKey: "Physics",
    file: "lessons/physics/year-6/TEACHING-EXPANSION.md",
    importerPath: "lessons/physics/year-6/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 6 Engineering",
    importerKey: "Engineering",
    file: "lessons/engineering/year-6/TEACHING-EXPANSION.md",
    importerPath: "lessons/engineering/year-6/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 6 Chemistry",
    importerKey: "Chemistry",
    file: "lessons/chemistry/year-6/TEACHING-EXPANSION.md",
    importerPath: "lessons/chemistry/year-6/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 6 Biology",
    importerKey: "Biology",
    file: "lessons/biology/year-6/TEACHING-EXPANSION.md",
    importerPath: "lessons/biology/year-6/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 6 Arts & Humanities",
    importerKey: "Arts & Humanities",
    file: "lessons/arts-humanities/year-6/TEACHING-EXPANSION.md",
    importerPath: "lessons/arts-humanities/year-6/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 6 Social Sciences",
    importerKey: "Social Sciences",
    file: "lessons/social-sciences/year-6/TEACHING-EXPANSION.md",
    importerPath: "lessons/social-sciences/year-6/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 6 Business & Management",
    importerKey: "Business & Management",
    file: "lessons/business-management/year-6/TEACHING-EXPANSION.md",
    importerPath: "lessons/business-management/year-6/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 5 Engineering",
    importerKey: "Engineering",
    file: "lessons/engineering/year-5/TEACHING-EXPANSION.md",
    importerPath: "lessons/engineering/year-5/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 5 Physics",
    importerKey: "Physics",
    file: "lessons/physics/year-5/TEACHING-EXPANSION.md",
    importerPath: "lessons/physics/year-5/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 5 Mathematics",
    importerKey: "Mathematics",
    file: "lessons/mathematics/year-5/TEACHING-EXPANSION.md",
    importerPath: "lessons/mathematics/year-5/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 5 Chemistry",
    importerKey: "Chemistry",
    file: "lessons/chemistry/year-5/TEACHING-EXPANSION.md",
    importerPath: "lessons/chemistry/year-5/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 5 Biology",
    importerKey: "Biology",
    file: "lessons/biology/year-5/TEACHING-EXPANSION.md",
    importerPath: "lessons/biology/year-5/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 5 Arts & Humanities",
    importerKey: "Arts & Humanities",
    file: "lessons/arts-humanities/year-5/TEACHING-EXPANSION.md",
    importerPath: "lessons/arts-humanities/year-5/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 5 Social Sciences",
    importerKey: "Social Sciences",
    file: "lessons/social-sciences/year-5/TEACHING-EXPANSION.md",
    importerPath: "lessons/social-sciences/year-5/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 5 Business & Management",
    importerKey: "Business & Management",
    file: "lessons/business-management/year-5/TEACHING-EXPANSION.md",
    importerPath: "lessons/business-management/year-5/TEACHING-EXPANSION.md",
    minimumChars: 3500,
    minimumReferences: 2,
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 4 Business & Management",
    importerKey: "Business & Management",
    file: "lessons/business-management/year-4/TEACHING-EXPANSION.md",
    importerPath: "lessons/business-management/year-4/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 4 Social Sciences",
    importerKey: "Social Sciences",
    file: "lessons/social-sciences/year-4/TEACHING-EXPANSION.md",
    importerPath: "lessons/social-sciences/year-4/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 4 Arts & Humanities",
    importerKey: "Arts & Humanities",
    file: "lessons/arts-humanities/year-4/TEACHING-EXPANSION.md",
    importerPath: "lessons/arts-humanities/year-4/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 4 Biology",
    importerKey: "Biology",
    file: "lessons/biology/year-4/TEACHING-EXPANSION.md",
    importerPath: "lessons/biology/year-4/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 4 Chemistry",
    importerKey: "Chemistry",
    file: "lessons/chemistry/year-4/TEACHING-EXPANSION.md",
    importerPath: "lessons/chemistry/year-4/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 4 Engineering",
    importerKey: "Engineering",
    file: "lessons/engineering/year-4/TEACHING-EXPANSION.md",
    importerPath: "lessons/engineering/year-4/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 4 Physics",
    importerKey: "Physics",
    file: "lessons/physics/year-4/TEACHING-EXPANSION.md",
    importerPath: "lessons/physics/year-4/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Year 4 Mathematics",
    importerKey: "Mathematics",
    file: "lessons/mathematics/year-4/TEACHING-EXPANSION.md",
    importerPath: "lessons/mathematics/year-4/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Mathematics",
    file: "lessons/mathematics/year-3/TEACHING-EXPANSION.md",
    importerPath: "lessons/mathematics/year-3/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Physics",
    file: "lessons/physics/year-3/TEACHING-EXPANSION.md",
    importerPath: "lessons/physics/year-3/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Engineering",
    file: "lessons/engineering/year-3/TEACHING-EXPANSION.md",
    importerPath: "lessons/engineering/year-3/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Chemistry",
    file: "lessons/chemistry/year-3/TEACHING-EXPANSION.md",
    importerPath: "lessons/chemistry/year-3/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Biology",
    file: "lessons/biology/year-3/TEACHING-EXPANSION.md",
    importerPath: "lessons/biology/year-3/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Arts & Humanities",
    file: "lessons/arts-humanities/year-3/TEACHING-EXPANSION.md",
    importerPath: "lessons/arts-humanities/year-3/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Social Sciences",
    file: "lessons/social-sciences/year-3/TEACHING-EXPANSION.md",
    importerPath: "lessons/social-sciences/year-3/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  },
  {
    discipline: "Business & Management",
    file: "lessons/business-management/year-3/TEACHING-EXPANSION.md",
    importerPath: "lessons/business-management/year-3/TEACHING-EXPANSION.md",
    required: ["Learning outcomes", "Core study", "Worked example", "Guided practice", "Independent work", "Check", "Self-check answer", "Study references"]
  }
];

const importer = await readFile("platform/api/prisma/import-curricula.ts", "utf8");
const failures = [];
if (!importer.includes("const isCourseBoundary =")) failures.push("Importer must close daily sections before unit and course-level headings.");
for (const course of courses) {
  const source = await readFile(course.file, "utf8");
  const sections = source.split(/(?=^## Day \d{2}:)/m).filter(section => /^## Day \d{2}:/m.test(section));
  const numbers = sections.map(section => Number(section.match(/^## Day (\d{2}):/m)?.[1]));
  if (sections.length !== 20 || numbers.some((number, index) => number !== index + 1)) {
    failures.push(`${course.discipline}: expected exactly 20 sequential daily sections; found ${sections.length} [${numbers.join(", ")}]`);
  }
  for (const [index, section] of sections.entries()) {
    const title = section.split("\n")[0];
    const lessonBody = section.split(/^#{1,2}\s+(?:Unit\s+\d+|Integrated capstone|Assessment rubric|Course assessment rubric|References and access notes|Faculty release checklist)\b/m)[0];
    if (/^#{1,2}\s+(?:Unit\s+\d+|Integrated capstone|Assessment rubric|Course assessment rubric|References and access notes|Faculty release checklist)\b/m.test(lessonBody)) {
      failures.push(`${course.discipline} ${title}: course-level section leaked into a lesson`);
    }
    for (const label of course.required) {
      if (label === "Learning outcomes" ? !lessonBody.includes("**Learning outcomes") : !lessonBody.includes(`**${label}:**`)) failures.push(`${course.discipline} ${title}: missing ${label}`);
    }
    const referenceBlock = lessonBody.match(/\*\*Study references:\*\*([\s\S]*?)(?=\n\*\*|$)/)?.[1] || "";
    const referenceCount = (referenceBlock.match(/https:\/\//g) || []).length;
    if (referenceCount < (course.minimumReferences ?? 1)) failures.push(`${course.discipline} ${title}: only ${referenceCount} day-level HTTPS references (minimum ${course.minimumReferences ?? 1})`);
    const answer = lessonBody.match(/\*\*Self-check answer:\*\*\s*([\s\S]*?)(?=\n\*\*Study references:\*\*|$)/)?.[1]?.trim() || "";
    if (answer.length < 25) failures.push(`${course.discipline} ${title}: self-check answer is too short`);
    if (lessonBody.length < (course.minimumChars ?? 650)) failures.push(`${course.discipline} ${title}: lesson body is too short (minimum ${course.minimumChars ?? 650} characters)`);
    if (/Select a bounded problem|Prepare an evidence-led exercise|Define the principal concept in your own words/i.test(lessonBody)) {
      failures.push(`${course.discipline} ${title}: generic placeholder language detected`);
    }
  }
  if (/\/year-[567]\//.test(course.file)) {
    const workedExamples = new Set();
    const paragraphFrequency = new Map();
    for (const section of sections) {
      const title = section.split("\n", 1)[0];
      const lessonBody = section.split(/^#{1,2}\s+(?:Unit\s+\d+|Integrated capstone|Assessment rubric|Course assessment rubric|References and access notes|Faculty release checklist)\b/m)[0];
      const yearFive = /\/year-5\//.test(course.file);
      const extendedExample = yearFive ? lessonBody.match(/\*\*Extended worked analysis:\*\*([\s\S]*?)(?=\n+\*\*Applied studio)/) : null;
      const example = extendedExample || lessonBody.match(/\*\*Worked example:\*\*([\s\S]*?)(?=\n+\*\*Guided practice:)/);
      const minimumExampleLength = yearFive && extendedExample ? 250 : yearFive ? 300 : 120;
      if (!example || example[1].trim().length < minimumExampleLength) failures.push(`${course.discipline} ${title}: substantive worked analysis is too short or missing`);
      else workedExamples.add(example[1].trim());
      const referenceBlock = lessonBody.match(/\*\*Study references:\*\*([\s\S]*?)(?=\n\*\*|$)/)?.[1] || "";
      if (!/edition|version|chapter|course|record|dataset|DOI|accession|standard|access date/i.test(referenceBlock)) {
        failures.push(`${course.discipline} ${title}: study references lack a traceability cue (edition, version, chapter, course, record, dataset or stable identifier)`);
      }
      for (const paragraph of lessonBody.split(/\n\n+/).map(value => value.trim()).filter(value => value.length > 350 && !value.startsWith("**"))) {
        paragraphFrequency.set(paragraph, (paragraphFrequency.get(paragraph) || 0) + 1);
      }
    }
    if (workedExamples.size < 18) failures.push(`${course.discipline}: only ${workedExamples.size}/20 worked examples are distinct`);
    const repeated = [...paragraphFrequency.entries()].filter(([paragraph, count]) => count >= 10);
    if (repeated.length) failures.push(`${course.discipline}: ${repeated.length} long generic paragraphs repeat in at least ten lessons`);
  }
  const key = course.importerKey || course.discipline;
  const importerKey = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
  const mapped = importer.includes(`${importerKey}: "${course.importerPath}"`);
  if (!mapped) failures.push(`${course.discipline}: importer mapping is missing`);
  console.log(`${course.discipline}: ${sections.length}/20 daily lessons; ${sections.filter(section => section.includes("**Self-check answer:**") && section.includes("**Study references:**")).length}/20 answer-and-reference complete.`);
}


const disciplineIsolationChecks = [
  {
    discipline: "Year 7 Mathematics",
    file: "lessons/mathematics/year-7/TEACHING-EXPANSION.md",
    forbidden: ["bounded chemical question", "target compound, material, process or measurement", "Research-grade chemical work", "chemical contribution", "Chemical understanding and originality", "authoritative chemical reference portal"]
  },
  {
    discipline: "Year 7 Physics",
    file: "lessons/physics/year-7/TEACHING-EXPANSION.md",
    forbidden: ["bounded chemical question", "target compound, material, process or measurement", "Research-grade chemical work", "chemical contribution", "Chemical understanding and originality", "authoritative chemical reference portal"]
  },
  {
    discipline: "Year 7 Engineering",
    file: "lessons/engineering/year-7/TEACHING-EXPANSION.md",
    forbidden: ["bounded chemical question", "target compound, material, process or measurement", "Research-grade chemical work", "chemical contribution", "Chemical understanding and originality", "authoritative chemical reference portal"]
  }
];

for (const check of disciplineIsolationChecks) {
  const source = await readFile(check.file, "utf8");
  for (const phrase of check.forbidden) {
    if (source.toLowerCase().includes(phrase.toLowerCase())) {
      failures.push(`${check.discipline}: cross-discipline boilerplate detected: "${phrase}"`);
    }
  }
}


function extractImporterDayBodies(markdown) {
  const sections = [];
  let current = null;
  const dayHeading = /^#{2,3}\s+.*\bDay\s+\d+\s*(?::|[—–-])/i;
  const courseBoundary = /^#{1,2}\s+(?:Unit\s+\d+|Integrated capstone|Assessment rubric|Course assessment rubric|References and access notes|Faculty release checklist)\b/i;
  for (const line of markdown.replace(/\r\n/g, "\n").split("\n")) {
    if (dayHeading.test(line)) {
      if (current?.body.trim()) sections.push(current);
      current = { title: line.replace(/^#{2,3}\s+/, "").trim(), body: line + "\n" };
    } else if (current && courseBoundary.test(line)) {
      sections.push(current);
      current = null;
    } else if (current) {
      current.body += line + "\n";
    }
  }
  if (current?.body.trim()) sections.push(current);
  return sections;
}

for (const file of [
  "lessons/mathematics/year-3/TEACHING-EXPANSION.md",
  "lessons/mathematics/year-4/TEACHING-EXPANSION.md"
]) {
  const markdown = await readFile(file, "utf8");
  const importedDays = extractImporterDayBodies(markdown);
  if (importedDays.length !== 20) {
    failures.push(file + ": importer would produce " + importedDays.length + " daily lessons; expected 20");
  }
  for (const day of importedDays) {
    if (day.body.trim().length < 2300) {
      failures.push(file + ": " + day.title + " imports only " + day.body.trim().length + " characters; expected at least 2300");
    }
  }
}

if (failures.length) {
  for (const failure of failures) console.error("FAIL: " + failure);
  process.exitCode = 1;
} else {
  console.log("PASS: expanded Year 3–7 faculty courses meet their enforced daily lesson, importer mapping, teaching-component, depth and reference requirements.");
}
