import { readFile } from "node:fs/promises";
import path from "node:path";

const pathways = [
  { name: "French A1", file: "lessons/languages/french-a1/DAILY-CURRICULUM.md", expected: 20 },
  { name: "Arabic MSA", file: "lessons/languages/arabic-msa/DAILY-CURRICULUM.md", expected: 20 },
  { name: "Mandarin beginner", file: "lessons/languages/mandarin-beginner/DAILY-CURRICULUM.md", expected: 20 },
  { name: "Digital forensics", file: "lessons/computer-science/digital-forensics/DAILY-CURRICULUM.md", expected: 20 }
];
const required = [
  ["learning outcomes", /\*\*Learning outcomes:\*\*/i],
  ["core instruction", /\*\*Core study:\*\*/i],
  ["worked application", /\*\*Worked application:\*\*/i],
  ["guided practice", /\*\*Guided practice:\*\*/i],
  ["independent practice", /\*\*Independent practice:\*\*/i],
  ["knowledge check", /\*\*Check:\*\*/i],
  ["self-check answer", /\*\*Self-check answer:\*\*/i],
  ["study references", /\*\*Study references:\*\*/i]
];
let failed = false;
for (const pathway of pathways) {
  const source = await readFile(path.join(process.cwd(), pathway.file), "utf8");
  const lessons = source.split(/(?=^## Day \d+:)/m).filter(section => /^## Day \d+:/m.test(section));
  const issues = [];
  if (lessons.length !== pathway.expected) issues.push(`expected ${pathway.expected} lessons; found ${lessons.length}`);
  for (const lesson of lessons) {
    const title = lesson.split("\n")[0];
    const missing = required.filter(([, pattern]) => !pattern.test(lesson)).map(([label]) => label);
    const urls = [...new Set(lesson.match(/https:\/\/[^\s)]+/g) || [])];
    if (urls.length < 2) missing.push("two traceable HTTPS study references");
    if (lesson.trim().length < 550) missing.push("minimum instructional depth (550 characters)");
    if (/lorem ipsum|TODO|placeholder lesson|insert lesson here/i.test(lesson)) missing.push("placeholder text");
    if (missing.length) issues.push(`${title}: ${missing.join(", ")}`);
  }
  if (pathway.name === "Arabic MSA") {
    for (const [label, pattern] of [
      ["RTL scope", /right-to-left/i],
      ["MSA vs dialect distinction", /dialect/i],
      ["vocalisation/diacritics", /diacritic|vocalis/i]
    ]) if (!pattern.test(source)) issues.push(`missing ${label}`);
  }
  if (pathway.name === "Mandarin beginner") {
    for (const [label, pattern] of [
      ["tone instruction", /tone/i],
      ["character literacy", /character/i],
      ["no false HSK equivalence", /not an HSK|not.*HSK/i],
      ["verified MIT true-beginner Mandarin course", /https:\/\/ocw\.mit\.edu\/courses\/21g-101-chinese-i-regular-fall-2014\//],
      ["verified Yale elementary Standard Chinese course", /https:\/\/campuspress\.yale\.edu\/chinese\/chns1100\//],
      ["Yale Chinese listening resource", /https:\/\/cls\.yale\.edu\/designed-for-you-chinese-listening-practice/]
    ]) if (!pattern.test(source)) issues.push(`missing ${label}`);
    if (/https:\/\/ocw\.mit\.edu\//.test(source) && !/https:\/\/ocw\.mit\.edu\/courses\//.test(source)) {
      issues.push("generic MIT OpenCourseWare homepage used instead of a course-specific Mandarin resource");
    }
  }
  if (pathway.name === "French A1" && !/not an external CEFR|not.*CEFR certificate/i.test(source)) issues.push("must avoid external CEFR certification claim");
  if (pathway.name === "Digital forensics") {
    if (!/Practical asset availability and assessment boundary/i.test(source)) issues.push("missing explicit practical-asset availability boundary");
    const unsupportedLabClaims = [
      ["unprovided deleted-file image lab", /Use a curated training image containing known deleted test files/i],
      ["unprovided Windows/Linux event-log pack", /Analyse synthetic Windows and Linux event records/i],
      ["unprovided full browser-profile image", /Examine a synthetic browser profile containing fictional visits and downloads/i],
      ["unprovided PCAP lab", /Inspect a training PCAP|Use Wireshark on a supplied PCAP/i],
      ["unprovided memory image", /Use a pre-acquired instructor memory image/i],
      ["unprovided sandbox report", /Review a synthetic sandbox report/i],
      ["unprovided mobile backup", /Examine a training backup with fictional contacts/i],
      ["unprovided cloud audit export", /Analyse synthetic cloud audit events showing/i],
      ["unprovided disk/PCAP capstone", /Given a synthetic endpoint image, PCAP and cloud audit export/i],
      ["unprovided disk-image examination", /examine a supplied disk image read-only|Examine an instructor-provided image in Autopsy/i],
      ["unprovided recovered-file results", /Classify recovered items as complete, partial/i],
      ["unprovided memory-analysis outputs", /Compare process-list and network-connection outputs|from a supplied output file/i],
      ["unprovided malware report", /interpret a benign training report|using only the supplied safe report/i],
      ["unprovided cloud object-access records", /Correlate identity, endpoint and object-access records/i]
    ];
    for (const [label, pattern] of unsupportedLabClaims) if (pattern.test(source)) issues.push("curriculum overstates availability of " + label);
    for (const [label, pattern] of [
      ["authorisation boundary", /authori[sz]ation/i],
      ["chain of custody", /chain of custody/i],
      ["integrity/hash", /hash/i],
      ["synthetic/approved evidence", /synthetic/i],
      ["limitations and alternative hypotheses", /alternative explanation/i],
      ["legal/privacy safeguards", /privacy/i]
    ]) if (!pattern.test(source)) issues.push(`missing ${label}`);
    if (!/Assessment rubric — current synthetic structured-log practical/i.test(source)) issues.push("assessment rubric must describe the currently validated structured-log practical");
    if (/^- Disk\/file-system practical:/m.test(source) || /^- Memory\/mobile\/cloud case exercises:/m.test(source)) issues.push("assessment rubric claims specialist labs that are not yet validated");
  }
  console.log(`${pathway.name}: ${lessons.length}/${pathway.expected} daily lessons; ${issues.length ? "FAIL" : "PASS"}`);
  for (const issue of issues) console.error(`  - ${issue}`);
  if (issues.length) failed = true;
}
const syntheticCasePath = "lessons/computer-science/digital-forensics/labs/CASE-01-SYNTHETIC-EVIDENCE.json";
const instructorGuidePath = "lessons/computer-science/digital-forensics/labs/CASE-01-INSTRUCTOR-GUIDE.md";
try {
  const syntheticCase = JSON.parse(await readFile(path.join(process.cwd(), syntheticCasePath), "utf8"));
  const guide = await readFile(path.join(process.cwd(), instructorGuidePath), "utf8");
  const events = syntheticCase.evidenceItems?.flatMap(item => item.events || []) || [];
  const addresses = events.flatMap(event => [event.sourceAddress, event.destinationAddress]).filter(Boolean);
  const domains = events.map(event => event.serviceLabel || event.url || "").filter(Boolean);
  if (syntheticCase.classification !== "TRAINING_ONLY_SYNTHETIC") throw new Error("case is not explicitly marked synthetic");
  if (syntheticCase.evidenceItems?.length !== 4 || events.length < 10) throw new Error("synthetic evidence set is incomplete");
  if (addresses.some(address => !/^(192\.0\.2\.|198\.51\.100\.|203\.0\.113\.)/.test(address))) throw new Error("dataset contains an address outside documentation-only ranges");
  if (domains.some(domain => !domain.includes("example.invalid"))) throw new Error("dataset contains a non-reserved training domain");
  if (!guide.includes("There is no single justified human attribution") || !guide.includes("two minutes")) throw new Error("instructor guide is missing its answer boundary or clock-offset instruction");
  console.log("Synthetic forensic case: PASS (fictional data, reserved domains/addresses and instructor answer boundary).");
} catch (error) {
  failed = true;
  console.error("Synthetic forensic case: FAIL — " + (error?.message || error));
}
const tabletopStudentPath = "lessons/computer-science/digital-forensics/labs/CASE-02-03-TABLETOP-EXERCISES.md";
const tabletopInstructorPath = "lessons/computer-science/digital-forensics/labs/CASE-02-03-INSTRUCTOR-GUIDE.md";
try {
  const studentCases = await readFile(path.join(process.cwd(), tabletopStudentPath), "utf8");
  const instructorCases = await readFile(path.join(process.cwd(), tabletopInstructorPath), "utf8");
  for (const [label, pattern] of [
    ["Case 02 transfer discrepancy", /Case 02 — Evidence transfer discrepancy/],
    ["Case 03 acquisition completeness", /Case 03 — Acquisition completeness/],
    ["explicit non-attribution boundary", /does not prove.*back door|does not prove that a person accessed or altered the device/i],
    ["integrity/completeness distinction", /do not independently prove acquisition completeness|establish neither that all source data were acquired/i]
  ]) {
    if (!pattern.test(studentCases + "\\n" + instructorCases)) throw new Error("missing " + label);
  }
  if (!/50 minutes/.test(instructorCases) || !/65 minutes/.test(instructorCases)) throw new Error("Case 02 time reconciliation is missing");
  if (!/not executable acquisition labs/i.test(studentCases)) throw new Error("tabletop exercises must not be represented as executable labs");
  console.log("Forensic tabletop cases: PASS (transfer, hash and acquisition-completeness boundaries documented).");
} catch (error) {
  failed = true;
  console.error("Forensic tabletop cases: FAIL — " + (error?.message || error));
}
const importerPath = "platform/api/prisma/import-curricula.ts";
try {
  const importer = await readFile(path.join(process.cwd(), importerPath), "utf8");
  const specs = ["language-french-a1", "language-arabic-msa", "language-mandarin-beginner", "cs-digital-forensics-foundation"];
  for (const slug of specs) {
    const index = importer.indexOf('slug: "' + slug + '"');
    if (index < 0) throw new Error("missing importer specification for " + slug);
    const spec = importer.slice(index, index + 1100);
    if (!/createIfMissing: true/.test(spec)) throw new Error(slug + " is not provisioned as a new supplemental pathway");
  }
  if (!/sourceManaged: true/.test(importer)) throw new Error("new imported curriculum records must carry repository ownership");
  if (!/published: true/.test(importer)) throw new Error("existing core curriculum publication must remain enabled");
  const stagedPublicationFields = importer.match(/published: !spec\.createIfMissing/g) || [];
  if (stagedPublicationFields.length < 5) throw new Error("course, lesson, lesson-quiz, mastery-quiz and assignment records must be staged unpublished before release");
  if (!/PROVISIONAL — external review pending/.test(importer) || !/external review pending/.test(importer)) throw new Error("supplemental content must disclose pending external review");
  if (!/prisma\.\$transaction\(async tx/.test(importer) ||
      !/tx\.course\.updateMany/.test(importer) ||
      !/tx\.lesson\.updateMany/.test(importer) ||
      !/tx\.quiz\.updateMany/.test(importer) ||
      !/tx\.assignment\.updateMany/.test(importer)) {
    throw new Error("supplemental courses, lessons, quizzes and assignments must be atomically published together after completeness validation");
  }
  if (/data:\s*\{\s*published:\s*false\s*\}/.test(importer)) {
    throw new Error("repeat imports must not bulk-reset instructor publication decisions");
  }
  if (!/sourceManaged/.test(importer) || !/existingHeader\.sourceManaged/.test(importer)) {
    throw new Error("repeat imports must respect explicit source-versus-instructor ownership");
  }
  console.log("Supplemental publication gate: PASS (new records remain unpublished until staged audit and atomic finalization; provisional notices and instructor-ownership guards remain active).");
} catch (error) {
  failed = true;
  console.error("Supplemental publication gate: FAIL — " + (error?.message || error));
}
const assessmentImporterPath = "platform/api/prisma/import-curricula.ts";
try {
  const importer = await readFile(path.join(process.cwd(), assessmentImporterPath), "utf8");
  const bankStart = importer.indexOf("const questions = languageCourseQuestionBanks[spec.slug] || (");
  const bankEnd = importer.indexOf("]);", bankStart);
  if (bankStart < 0 || bankEnd < 0) throw new Error("course mastery question-bank expression is missing or unterminated");
  const fallbackStart = importer.lastIndexOf(" : [", bankEnd);
  if (fallbackStart < bankStart) throw new Error("digital-forensics fallback mastery bank is missing");
  const forensicBank = importer.slice(fallbackStart, bankEnd);
  const prompts = [...forensicBank.matchAll(/prompt:\s*"([^"]+)"/g)].map(match => match[1]);
  const answers = [...forensicBank.matchAll(/answer:\s*"([^"]+)"/g)];
  const explanations = [...forensicBank.matchAll(/explanation:\s*"([^"]+)"/g)];
  const distractors = [...forensicBank.matchAll(/wrong:\s*\[/g)];
  if (prompts.length !== 6 || answers.length !== 6 || explanations.length !== 6 || distractors.length !== 6) {
    throw new Error("Digital-forensics fallback must contain six complete subject-specific questions with answers, explanations and distractors");
  }
  if (new Set(prompts).size !== prompts.length) throw new Error("Digital-forensics fallback contains duplicate mastery prompts");
  if (/quizQuestion\.deleteMany/.test(importer)) {
    throw new Error("quiz-question rows must not be deleted because historical learner answers reference them");
  }
  if (!/current\._count\.answers > 0/.test(importer) || !/courseQuiz\._count\.attempts === 0/.test(importer)) {
    throw new Error("assessment reconciliation must preserve questions and quizzes with learner history");
  }
  console.log("Course mastery assessments: PASS (six forensic fallback questions; all language levels are checked by the language curriculum audit; learner-linked question history is retained).");
} catch (error) {
  failed = true;
  console.error("Course mastery assessments: FAIL — " + (error?.message || error));
}
const parserPath = "lessons/computer-science/digital-forensics/labs/case01_analyze.py";
const workbookPath = "lessons/computer-science/digital-forensics/labs/CASE-01-STUDENT-WORKBOOK.md";
try {
  const parser = await readFile(path.join(process.cwd(), parserPath), "utf8");
  const workbook = await readFile(path.join(process.cwd(), workbookPath), "utf8");
  const requiredParser = [
    ["synthetic-only guard", /TRAINING_ONLY_SYNTHETIC/],
    ["source timestamp preservation", /original_timestamp/],
    ["separate normalised timestamp", /normalised_utc/],
    ["endpoint-only clock correction", /source == ENDPOINT_SOURCE/],
    ["SHA-256 manifest", /sha256/],
    ["offline-only behaviour", /network_activity.*None/s]
  ];
  const missing = requiredParser.filter(([, pattern]) => !pattern.test(parser)).map(([label]) => label);
  for (const [label, pattern] of [
    ["scope and authority", /scope and authority assumptions/i],
    ["hashing and preservation", /SHA-256/i],
    ["competing hypotheses", /competing hypotheses/i],
    ["no live endpoints", /Do not connect to any address or domain/i],
    ["reset procedure", /Reset is simple and reproducible/i]
  ]) if (!pattern.test(workbook)) missing.push("workbook: " + label);
  if (missing.length) throw new Error(missing.join(", "));
  console.log("Synthetic forensic lab pack: PASS (offline parser, timestamp preservation, hash manifest, student scope and reset instructions).");
} catch (error) {
  failed = true;
  console.error("Synthetic forensic lab pack: FAIL — " + (error?.message || error));
}
if (failed) process.exitCode = 1;
