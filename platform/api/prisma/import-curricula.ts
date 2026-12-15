import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { extendedCourses } from "./extended-courses.js";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Curriculum markdown is imported only by the controlled curriculum-release workflow or first-time bootstrap.
// Routine API deployments must not re-import the full corpus into production.
const prisma = new PrismaClient();
const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "../../..");
const courses: Array<{ year: number; slug: string; files: string[]; mode: "day"; discipline?: string; prefix?: string; title?: string; description?: string; createIfMissing?: boolean; assignmentInstructions?: string }> = [
  { year: 1, slug: "year-1-programming-foundations", files: ["lessons/year-1/README.md"], mode: "day" },
  { year: 2, slug: "year-2-programming-data-structures", files: ["lessons/year-2/README.md"], mode: "day" },
  { year: 3, slug: "year-3-operating-systems-networks", files: ["lessons/year-3/README.md"], mode: "day" },
  { year: 4, slug: "year-4-computation-language-engineering", files: ["lessons/year-4/README.md"], mode: "day" },
  { year: 5, slug: "year-5-application-cloud-engineering", files: ["lessons/year-5/README.md"], mode: "day" },
  { year: 6, slug: "year-6-advanced-systems-ai-security", files: ["lessons/year-6/DAILY-CURRICULUM.md"], mode: "day" },
  { year: 7, slug: "year-7-common-research-capstone", files: ["lessons/year-7/CS-COMMON-RESEARCH-CAPSTONE.md"], mode: "day", prefix: "Common core · " },
  { year: 7, slug: "year-7-track-a-enterprise-databases", files: ["lessons/year-7/track-a.md"], mode: "day" },
  { year: 7, slug: "year-7-track-b-bioinformatics", files: ["lessons/year-7/track-b.md"], mode: "day" },
  { year: 7, slug: "year-7-track-c1-cybersecurity", files: ["lessons/year-7/track-c1.md"], mode: "day" },
  { year: 7, slug: "year-7-track-c2-embedded-systems", files: ["lessons/year-7/track-c2.md"], mode: "day" },
  { year: 7, slug: "year-7-track-c3-graphics-gpu", files: ["lessons/year-7/track-c3.md"], mode: "day" },
  { year: 1, slug: "mathematics-foundations", files: ["lessons/mathematics/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "physics-foundations", files: ["lessons/physics/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "engineering-foundations", files: ["lessons/engineering/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "chemistry-foundations", files: ["lessons/chemistry/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "biology-foundations", files: ["lessons/biology/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "arts-humanities-foundations", files: ["lessons/arts-humanities/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "social-sciences-foundations", files: ["lessons/social-sciences/FOUNDATIONS.md"], mode: "day" },
  { year: 1, slug: "business-management-foundations", files: ["lessons/business-management/FOUNDATIONS.md"], mode: "day" },
  { year: 2, slug: "mathematics-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Mathematics" },
  { year: 2, slug: "physics-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Physics" },
  { year: 2, slug: "engineering-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Engineering" },
  { year: 2, slug: "chemistry-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Chemistry" },
  { year: 2, slug: "biology-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Biology" },
  { year: 2, slug: "arts-humanities-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Arts & Humanities" },
  { year: 2, slug: "social-sciences-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Social Sciences" },
  { year: 2, slug: "business-management-year-2", files: ["lessons/interdisciplinary/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Business & Management" },
  { year: 1, slug: "language-french-a1", files: ["lessons/languages/french-a1/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "French — Beginner A1-aligned Foundation", description: "PROVISIONAL — external review pending. A 20-session beginner French programme covering pronunciation, interaction, grammar, listening, reading, writing and intercultural awareness. Internal learning pathway; not an external CEFR certificate.", createIfMissing: true, assignmentInstructions: "Submit a beginner French portfolio containing a reviewed pronunciation recording, a short spoken introduction, a listening-comprehension grid, a reading response and a 60–80 word written message. Include a reflection identifying strengths and next steps. Use only approved audio and do not submit sensitive personal information. Rubric: listening 20, speaking 20, reading 20, writing 20, language in context 10, portfolio/reflection 10." },
  { year: 2, slug: "language-french-a2", files: ["lessons/languages/french-a2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "French — Elementary A2 Progression", description: "PROVISIONAL — external review pending. A 20-session elementary French pathway aligned to selected CEFR A2 communicative outcomes. Develops routine interaction, past and future reference, everyday transactions and short connected writing. Internal learning pathway; not an external CEFR examination or certificate.", createIfMissing: true, assignmentInstructions: "Submit an A2-aligned four-skill portfolio: a reviewed listening task, a recorded spoken task with transcript, a reading analysis, a level-appropriate written text, and a mediation or interaction task. Include source attribution, revision notes and a reflection on strengths and next steps. Use only licensed or teacher-approved audio and fictional/non-sensitive personal details. Rubric: listening 20, speaking 20, reading 20, writing 20, interaction/mediation 10, accuracy and register 10, reflection and portfolio 10. Internal pathway evidence only; not an official CEFR certificate." },
  { year: 3, slug: "language-french-b1", files: ["lessons/languages/french-b1/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "French — Independent B1 Progression", description: "PROVISIONAL — external review pending. A 20-session intermediate French pathway aligned to selected CEFR B1 outcomes: independent interaction, connected narration, explanation, opinion and practical problem solving. Internal learning pathway; not an external CEFR examination or certificate.", createIfMissing: true, assignmentInstructions: "Submit a B1-aligned four-skill portfolio: a reviewed listening task, a recorded spoken task with transcript, a reading analysis, a level-appropriate written text, and a mediation or interaction task. Include source attribution, revision notes and a reflection on strengths and next steps. Use only licensed or teacher-approved audio and fictional/non-sensitive personal details. Rubric: listening 20, speaking 20, reading 20, writing 20, interaction/mediation 10, accuracy and register 10, reflection and portfolio 10. Internal pathway evidence only; not an official CEFR certificate." },
  { year: 4, slug: "language-french-b2", files: ["lessons/languages/french-b2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "French — Upper-Intermediate B2 Progression", description: "PROVISIONAL — external review pending. A 20-session upper-intermediate French pathway aligned to selected CEFR B2 outcomes: sustained interaction, nuanced argument, synthesis and clear professional/academic communication. Internal learning pathway; not an external CEFR examination or certificate.", createIfMissing: true, assignmentInstructions: "Submit a B2-aligned four-skill portfolio: a reviewed listening task, a recorded spoken task with transcript, a reading analysis, a level-appropriate written text, and a mediation or interaction task. Include source attribution, revision notes and a reflection on strengths and next steps. Use only licensed or teacher-approved audio and fictional/non-sensitive personal details. Rubric: listening 20, speaking 20, reading 20, writing 20, interaction/mediation 10, accuracy and register 10, reflection and portfolio 10. Internal pathway evidence only; not an official CEFR certificate." },
  { year: 5, slug: "language-french-c1", files: ["lessons/languages/french-c1/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "French — Advanced C1 Progression", description: "PROVISIONAL — external review pending. A 20-session advanced French pathway aligned to selected CEFR C1 outcomes: flexible academic/professional discourse, critical synthesis, precise register control and complex argument. Internal learning pathway; not an external CEFR examination or certificate.", createIfMissing: true, assignmentInstructions: "Submit a C1-aligned four-skill portfolio: a reviewed listening task, a recorded spoken task with transcript, a reading analysis, a level-appropriate written text, and a mediation or interaction task. Include source attribution, revision notes and a reflection on strengths and next steps. Use only licensed or teacher-approved audio and fictional/non-sensitive personal details. Rubric: listening 20, speaking 20, reading 20, writing 20, interaction/mediation 10, accuracy and register 10, reflection and portfolio 10. Internal pathway evidence only; not an official CEFR certificate." },
  { year: 6, slug: "language-french-c2", files: ["lessons/languages/french-c2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "French — Proficient C2 Progression", description: "PROVISIONAL — external review pending. A 20-session proficient French pathway aligned to selected CEFR C2 outcomes: precise comprehension, nuanced expression, genre mastery, critical synthesis and sophisticated mediation. Internal learning pathway; not an external CEFR examination or certificate.", createIfMissing: true, assignmentInstructions: "Submit a C2-aligned four-skill portfolio: a reviewed listening task, a recorded spoken task with transcript, a reading analysis, a level-appropriate written text, and a mediation or interaction task. Include source attribution, revision notes and a reflection on strengths and next steps. Use only licensed or teacher-approved audio and fictional/non-sensitive personal details. Rubric: listening 20, speaking 20, reading 20, writing 20, interaction/mediation 10, accuracy and register 10, reflection and portfolio 10. Internal pathway evidence only; not an official CEFR certificate." },
  { year: 1, slug: "language-arabic-msa", files: ["lessons/languages/arabic-msa/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Arabic — Modern Standard Arabic A1 Foundation", description: "PROVISIONAL — external review pending. A 20-session MSA A1 foundation covering Arabic script, reading, pronunciation, core grammar, listening, interaction and writing. Dialect proficiency is a separate pathway.", createIfMissing: true, assignmentInstructions: "Submit an MSA foundation portfolio containing a letter-form recognition sheet, a short reading recording, a listening grid, a structured dialogue and a 5–7 sentence written profile. Demonstrate right-to-left script handling and explain one difference between MSA and a named spoken dialect. Use fictional or non-sensitive personal details. Rubric: script/reading 25, listening 20, interaction 15, writing 20, language in context 10, portfolio 10." },
  { year: 1, slug: "language-mandarin-beginner", files: ["lessons/languages/mandarin-beginner/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Mandarin Chinese — A1 Foundation", description: "PROVISIONAL — external review pending. A 20-session Standard Mandarin A1 foundation covering Pinyin, tones, basic communication, character recognition, reading and writing. Not an HSK-aligned or certified course.", createIfMissing: true, assignmentInstructions: "Submit a beginner Mandarin portfolio containing a tone-practice recording, a short spoken dialogue, a listening grid, a Pinyin-supported reading response, a character notebook and a short written introduction. Show tone awareness and distinguish Pinyin from character literacy. Rubric: listening/tone 25, speaking 25, reading/characters 20, writing 20, vocabulary/grammar 10." },
  { year: 2, slug: "language-arabic-a2", files: ["lessons/languages/arabic-a2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Arabic — MSA Elementary A2", description: "PROVISIONAL — external review pending. Internal MSA A2 pathway covering everyday formal communication, connected reading and writing, basic morphology and paragraph cohesion. Not a dialect course or an official CEFR certificate.", createIfMissing: true, assignmentInstructions: "Submit an MSA four-skill portfolio with a reading analysis, listening notes from an approved source, a spoken explanation and a formal written text. Include grammar annotations, source citations and a reflection distinguishing MSA from any dialect claims. Rubric: reading 20, listening 20, speaking 20, writing 25, grammar/register 10, reflection 5." },
  { year: 3, slug: "language-arabic-b1", files: ["lessons/languages/arabic-b1/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Arabic — MSA Intermediate B1", description: "PROVISIONAL — external review pending. Internal MSA B1 pathway covering independent formal communication, derived morphology, complex sentences, argument and source evaluation. Not a dialect course or an official CEFR certificate.", createIfMissing: true, assignmentInstructions: "Submit an MSA four-skill portfolio with a reading analysis, listening notes from an approved source, a spoken explanation and a formal written text. Include grammar annotations, source citations and a reflection distinguishing MSA from any dialect claims. Rubric: reading 20, listening 20, speaking 20, writing 25, grammar/register 10, reflection 5." },
  { year: 4, slug: "language-arabic-b2", files: ["lessons/languages/arabic-b2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Arabic — MSA Upper-Intermediate B2", description: "PROVISIONAL — external review pending. Internal MSA B2 pathway covering complex syntax, formal argument, media analysis, translation and academic communication. Not a dialect course or an official CEFR certificate.", createIfMissing: true, assignmentInstructions: "Submit an MSA four-skill portfolio with a reading analysis, listening notes from an approved source, a spoken explanation and a formal written text. Include grammar annotations, source citations and a reflection distinguishing MSA from any dialect claims. Rubric: reading 20, listening 20, speaking 20, writing 25, grammar/register 10, reflection 5." },
  { year: 5, slug: "language-arabic-c1", files: ["lessons/languages/arabic-c1/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Arabic — MSA Advanced C1", description: "PROVISIONAL — external review pending. Internal MSA C1 pathway covering advanced syntactic analysis, scholarly register, research synthesis, translation and discourse critique. Not a dialect course or an official CEFR certificate.", createIfMissing: true, assignmentInstructions: "Submit an MSA four-skill portfolio with a reading analysis, listening notes from an approved source, a spoken explanation and a formal written text. Include grammar annotations, source citations and a reflection distinguishing MSA from any dialect claims. Rubric: reading 20, listening 20, speaking 20, writing 25, grammar/register 10, reflection 5." },
  { year: 6, slug: "language-arabic-c2", files: ["lessons/languages/arabic-c2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Arabic — MSA Proficient C2", description: "PROVISIONAL — external review pending. Internal MSA C2 pathway covering editorial mastery, genre control, nuanced argument, literary interpretation and expert-level mediation. Not a dialect course or an official CEFR certificate.", createIfMissing: true, assignmentInstructions: "Submit an MSA four-skill portfolio with a reading analysis, listening notes from an approved source, a spoken explanation and a formal written text. Include grammar annotations, source citations and a reflection distinguishing MSA from any dialect claims. Rubric: reading 20, listening 20, speaking 20, writing 25, grammar/register 10, reflection 5." },
  { year: 2, slug: "language-mandarin-a2", files: ["lessons/languages/mandarin-a2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Standard Mandarin — Elementary A2", description: "PROVISIONAL — external review pending. Internal Standard Mandarin A2 pathway covering classifiers, time, aspect, modal verbs, comparisons and everyday written interaction. No HSK or CEFR equivalence is claimed.", createIfMissing: true, assignmentInstructions: "Submit a Standard Mandarin four-skill portfolio with a character-based reading response, listening notes from an approved source, a spoken interaction and a coherent written text. Include tone/Pinyin notes, character evidence, source citations and a register reflection. Rubric: reading/characters 20, listening 20, speaking 20, writing 25, tone/grammar 10, reflection 5." },
  { year: 3, slug: "language-mandarin-b1", files: ["lessons/languages/mandarin-b1/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Standard Mandarin — Intermediate B1", description: "PROVISIONAL — external review pending. Internal Standard Mandarin B1 pathway covering aspect contrasts, 把 and 被 constructions, complements, conditionals and independent communication. No HSK or CEFR equivalence is claimed.", createIfMissing: true, assignmentInstructions: "Submit a Standard Mandarin four-skill portfolio with a character-based reading response, listening notes from an approved source, a spoken interaction and a coherent written text. Include tone/Pinyin notes, character evidence, source citations and a register reflection. Rubric: reading/characters 20, listening 20, speaking 20, writing 25, tone/grammar 10, reflection 5." },
  { year: 4, slug: "language-mandarin-b2", files: ["lessons/languages/mandarin-b2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Standard Mandarin — Upper-Intermediate B2", description: "PROVISIONAL — external review pending. Internal Standard Mandarin B2 pathway covering complex complements, modality, formal writing, argument, media analysis and translation. No HSK or CEFR equivalence is claimed.", createIfMissing: true, assignmentInstructions: "Submit a Standard Mandarin four-skill portfolio with a character-based reading response, listening notes from an approved source, a spoken interaction and a coherent written text. Include tone/Pinyin notes, character evidence, source citations and a register reflection. Rubric: reading/characters 20, listening 20, speaking 20, writing 25, tone/grammar 10, reflection 5." },
  { year: 5, slug: "language-mandarin-c1", files: ["lessons/languages/mandarin-c1/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Standard Mandarin — Advanced C1", description: "PROVISIONAL — external review pending. Internal Standard Mandarin C1 pathway covering advanced syntax, academic register, research synthesis, discourse analysis and mediation. No HSK or CEFR equivalence is claimed.", createIfMissing: true, assignmentInstructions: "Submit a Standard Mandarin four-skill portfolio with a character-based reading response, listening notes from an approved source, a spoken interaction and a coherent written text. Include tone/Pinyin notes, character evidence, source citations and a register reflection. Rubric: reading/characters 20, listening 20, speaking 20, writing 25, tone/grammar 10, reflection 5." },
  { year: 6, slug: "language-mandarin-c2", files: ["lessons/languages/mandarin-c2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Language Learning Centre", title: "Standard Mandarin — Proficient C2", description: "PROVISIONAL — external review pending. Internal Standard Mandarin C2 pathway covering editorial mastery, genre control, nuanced style, research, translation and professional communication. No HSK or CEFR equivalence is claimed.", createIfMissing: true, assignmentInstructions: "Submit a Standard Mandarin four-skill portfolio with a character-based reading response, listening notes from an approved source, a spoken interaction and a coherent written text. Include tone/Pinyin notes, character evidence, source citations and a register reflection. Rubric: reading/characters 20, listening 20, speaking 20, writing 25, tone/grammar 10, reflection 5." },
  { year: 6, slug: "cs-digital-forensics-foundation", files: ["lessons/computer-science/digital-forensics/DAILY-CURRICULUM.md"], mode: "day", discipline: "Computer Science", title: "Digital Forensics and Incident Investigation", description: "PROVISIONAL — external review pending. A 20-session Computer Science specialisation in lawful evidence handling, endpoint, file-system, network, memory, mobile and cloud investigation, incident response, hypothesis testing and forensic reporting. All practicals are limited to synthetic training data; real-evidence intake and real-world casework remain disabled pending independent practitioner and legal/privacy review.", createIfMissing: true, assignmentInstructions: "Using only the instructor-provided synthetic case dataset, submit an authorisation/scope record, evidence register, chain-of-custody log, hash manifest, tool/version manifest, reproducible examination notes, timeline with time-zone caveats, competing-hypothesis matrix, balanced forensic report and oral defence. Do not examine personal devices/accounts or third-party systems. Rubric: authority and evidence handling 15, technical examination 25, source correlation 15, reproducibility 15, balanced analysis and limitations 15, reporting and defence 15." }
];
const facultyYearSevenExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-7/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-7/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-7/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-7/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-7/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-7/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-7/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-7/TEACHING-EXPANSION.md"
};
const facultyYearSixExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-6/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-6/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-6/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-6/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-6/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-6/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-6/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-6/TEACHING-EXPANSION.md"
};
const facultyYearFiveExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-5/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-5/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-5/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-5/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-5/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-5/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-5/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-5/TEACHING-EXPANSION.md"
};
const facultyYearFourExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-4/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-4/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-4/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-4/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-4/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-4/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-4/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-4/TEACHING-EXPANSION.md"
};
const facultyYearThreeExpansions: Record<string, string> = {
  Mathematics: "lessons/mathematics/year-3/TEACHING-EXPANSION.md",
  Chemistry: "lessons/chemistry/year-3/TEACHING-EXPANSION.md",
  Biology: "lessons/biology/year-3/TEACHING-EXPANSION.md",
  "Arts & Humanities": "lessons/arts-humanities/year-3/TEACHING-EXPANSION.md",
  "Social Sciences": "lessons/social-sciences/year-3/TEACHING-EXPANSION.md",
  "Business & Management": "lessons/business-management/year-3/TEACHING-EXPANSION.md",
  Physics: "lessons/physics/year-3/TEACHING-EXPANSION.md",
  Engineering: "lessons/engineering/year-3/TEACHING-EXPANSION.md"
};

for (const course of extendedCourses) {
  const facultyExpansion = course.year === 3 && course.discipline
    ? facultyYearThreeExpansions[course.discipline]
    : course.year === 4 && course.discipline
      ? facultyYearFourExpansions[course.discipline]
      : course.year === 5 && course.discipline
        ? facultyYearFiveExpansions[course.discipline]
        : course.year === 6 && course.discipline
          ? facultyYearSixExpansions[course.discipline]
          : course.year === 7 && course.discipline
            ? facultyYearSevenExpansions[course.discipline]
            : undefined;
  courses.push({
    year: course.year,
    slug: course.slug,
    files: [facultyExpansion || `lessons/interdisciplinary/year-${course.year}/DAILY-CURRICULUM.md`],
    mode: "day",
    discipline: facultyExpansion ? undefined : course.discipline,
    prefix: facultyExpansion && course.discipline ? `${course.discipline} · ` : undefined
  });
}

function extractSections(markdown, mode, prefix = "") {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const sections = [];
  let current = null;
  const isHeading = mode === "day"
    ? /^#{2,3}\s+.*\bDay\s+\d+\s*(?::|[—–-])/i
    : /^##\s+(?:(?:Module|Quarter|Track|Specialisation|Specialization|Capstone|Research)\b|\d+\.)/i;
  const isCourseBoundary = /^#{1,2}\s+(?:Unit\s+\d+|Integrated capstone|Assessment and progression|Assessment rubric|Course assessment rubric|References and access notes|Faculty release checklist)\b/i;
  for (const line of lines) {
    if (isHeading.test(line)) {
      if (current && current.body.trim()) sections.push(current);
      current = { title: prefix + line.replace(/^#{2,3}\s+/, "").trim(), body: line + "\n" };
    } else if (current && isCourseBoundary.test(line)) {
      sections.push(current);
      current = null;
    } else if (current) {
      current.body += line + "\n";
    }
  }
  if (current && current.body.trim()) sections.push(current);
  return sections;
}

type AssessmentQuestion = { prompt: string; answer: string; explanation: string; options: string[] };

function cleanAssessmentText(value: string, limit = 320): string {
  return value.replace(/\r/g, " ").replace(/\s+/g, " ").replace(/\*\*/g, "").trim().slice(0, limit).trim();
}

function extractCoreSummary(body: string): string {
  const core = body.match(/\*\*Core study:\*\*\s*([\s\S]*?)(?=\n\*\*(?:Worked application|Practice|Check|Self-check answer|Study references):\*\*|$)/i)?.[1];
  const conceptual = body.match(/(?:^|\n)#{2,4}\s*(?:Conceptual instruction|Core instruction|Core concept|Instruction)\s*\n([\s\S]*?)(?=\n#{2,4}\s|$)/i)?.[1];
  const boldConceptual = body.match(/\*\*(?:Conceptual instruction|Core instruction|Instruction)\.?\*\*\s*([\s\S]*?)(?=\n\*\*|\n#{2,4}\s|$)/i)?.[1];
  const instruction = body.match(/\*\*Instruction\.?\*\*\s*([\s\S]*?)(?=\n\*\*(?:Worked example|Guided practice|Independent practice|Knowledge check|Homework|References):?\*\*|$)/i)?.[1];
  const paragraph = body.split(/\n\s*\n/).map(part => part.trim()).find(part =>
    part.length > 60 && !part.startsWith("#") && !part.startsWith("```") &&
    !/^\*\*(?:Estimated study time|Prerequisites|Tools|Learning outcomes|Knowledge check|Mastery evidence)/i.test(part)
  );
  const plainText = body.replace(/^#{1,6}\s.*$/gm, " ").replace(/\*\*/g, " ").split(/\n+/).map(part => part.trim()).find(part =>
    part.length > 60 && !/^(?:Estimated study time|Prerequisites|Tools|Learning outcomes|Knowledge check|Mastery evidence|References)/i.test(part)
  );
  return cleanAssessmentText(core || conceptual || boldConceptual || instruction || paragraph || plainText || "", 300);
}

function parseKnowledgeCheck(body: string): AssessmentQuestion[] {
  const inline = body.match(/\*\*Knowledge check:\*\*\s*([^\n]*?)\s*\*\*Answer:\*\*\s*([^\n]+)/i);
  if (inline) {
    const prompt = cleanAssessmentText(inline[1], 500);
    const answer = cleanAssessmentText(inline[2], 500);
    if (prompt.length >= 15 && answer.length >= 8) return [{ prompt, answer, explanation: `The lesson provides this answer: ${answer}`, options: [] }];
  }
  const block = body.match(/(?:^|\n)#{2,4}\s*(?:\d+\.\s*)?Knowledge check\s*\n([\s\S]*?)(?=\n#{2,4}\s|\n\*\*Mastery evidence|\n\*\*Homework|\n\*\*Suggested open resources|$)/i)?.[1];
  if (!block) return [];
  const chunks = block.split(/(?=^\s*\d+\.\s+)/m).filter(chunk => /^\s*\d+\.\s+/.test(chunk));
  const questions: AssessmentQuestion[] = [];
  for (const chunk of chunks) {
    let prompt = cleanAssessmentText(chunk.match(/^\s*\d+\.\s*([^\n]+)/)?.[1] || "", 500);
    if (prompt.length < 15) prompt = "Based on this lesson, " + prompt;
    if (!prompt) continue;
    const choices = [...chunk.matchAll(/^\s*-\s*([A-D])\.\s*(.+)$/gm)].map(match => ({ key: match[1], value: cleanAssessmentText(match[2], 300) }));
    const correct = chunk.match(/\*\*Correct:\s*([A-D])\.\*\*\s*([^\n]+)/i);
    const answerBlock = chunk.match(/\*\*Answer:\*\*\s*([\s\S]*?)(?=\n\s*\d+\.\s|$)/i)?.[1];
    let answer = "";
    let explanation = "";
    if (correct && choices.length) {
      answer = choices.find(choice => choice.key === correct[1].toUpperCase())?.value || "";
      explanation = cleanAssessmentText(correct[2], 500);
    } else if (answerBlock) {
      answer = cleanAssessmentText(answerBlock, 500);
      explanation = answer;
    }
    if (answer.length >= 8) {
      if (explanation.length < 20) explanation = `The lesson supports this answer: ${answer}`;
      questions.push({ prompt, answer, explanation, options: choices.map(choice => choice.value) });
    }
  }
  return questions;
}

function makeAssessmentOptions(answer: string, candidates: string[], title: string, supplied: string[] = []): string[] {
  const options: string[] = [];
  for (const value of [answer, ...supplied, ...candidates]) {
    const option = value === answer ? answer.trim() : cleanAssessmentText(value, 300);
    if (option.length >= 8 && !options.some(existing => existing.toLowerCase() === option.toLowerCase())) options.push(option);
    if (options.length === 4) break;
  }
  const safeTitle = cleanAssessmentText(title, 100);
  const fallbacks = [
    `This explanation does not address the central concept of ${safeTitle}.`,
    `This claim omits the assumptions and evidence needed for ${safeTitle}.`,
    `This response confuses ${safeTitle} with an unrelated process.`
  ];
  for (const fallback of fallbacks) {
    if (options.length === 4) break;
    if (!options.includes(fallback) && fallback !== answer) options.push(fallback);
  }
  return options;
}

function buildAssessmentQuestions(section: { title: string; body: string }, allSections: Array<{ title: string; body: string }>): AssessmentQuestion[] {
  let check = section.body.match(/\*\*Check:\*\*\s*([^\n]+)/i)?.[1]?.trim();
  if (check && check.length < 15) check = "Based on this lesson, " + check;
  const selfAnswer = section.body.match(/\*\*Self-check answer:\*\*\s*([\s\S]*?)(?=\n\*\*Study references:\*\*|\n#{1,4}\s|$)/i)?.[1];
  const parsed = parseKnowledgeCheck(section.body);
  const pool = allSections.flatMap(other => {
    const answers = parseKnowledgeCheck(other.body).map(question => question.answer);
    const summary = extractCoreSummary(other.body);
    return [...answers, summary].filter(Boolean);
  });
  if (check && selfAnswer && cleanAssessmentText(selfAnswer).length >= 8) {
    const answer = cleanAssessmentText(selfAnswer, 500);
    return [{
      prompt: cleanAssessmentText(check, 500),
      answer,
      explanation: `The lesson's self-check answer is: ${answer}`,
      options: makeAssessmentOptions(answer, pool, section.title)
    }];
  }
  if (parsed.length) {
    return parsed.map(question => ({
      ...question,
      options: makeAssessmentOptions(question.answer, pool, section.title, question.options)
    }));
  }
  const answer = extractCoreSummary(section.body);
  if (!answer) throw new Error(`No content-grounded assessment answer could be derived for lesson: ${section.title}`);
  return [{
    prompt: `Which statement best summarizes the central idea of ${section.title}?`,
    answer,
    explanation: `This answer is drawn from the lesson's own instructional explanation: ${answer}`,
    options: makeAssessmentOptions(answer, pool, section.title)
  }];
}

async function main() {
  let total = 0;
  for (const spec of courses) {
    let course = await prisma.course.findUnique({ where: { slug: spec.slug }, include: { _count: { select: { enrollments: true } } } });
    if (!course && spec.createIfMissing) {
      course = await prisma.course.create({
        data: {
          slug: spec.slug,
          year: spec.year,
          discipline: spec.discipline || "Computer Science",
          title: spec.title || spec.slug,
          description: spec.description || "PROVISIONAL — external review pending. Supplemental Nova learning pathway.",
          published: true,
          sourceManaged: true
        },
        include: { _count: { select: { enrollments: true } } }
      });
    }
    if (!course) throw new Error(`Missing seeded course: ${spec.slug}`);
    if (spec.createIfMissing && course.sourceManaged && (course._count?.enrollments ?? 0) === 0) {
      const expectedTitle = spec.title || spec.slug;
      const expectedDescription = spec.description || "Supplemental Nova learning pathway.";
      if (course.year !== spec.year || course.discipline !== (spec.discipline || "Computer Science") ||
          course.title !== expectedTitle || course.description !== expectedDescription || course.published !== true) {
        course = await prisma.course.update({
          where: { id: course.id },
          data: {
            year: spec.year,
            discipline: spec.discipline || "Computer Science",
            title: expectedTitle,
            description: expectedDescription,
            published: true
          },
          include: { _count: { select: { enrollments: true } } }
        });
      }
    }
    let sections = [];
    for (const relative of spec.files) {
      const markdown = await readFile(path.join(repoRoot, relative), "utf8");
      const prefix = spec.prefix || (spec.year === 7 ? `${path.basename(relative, ".md").toUpperCase()} · ` : "");
      const disciplineMarkdown = spec.discipline && !spec.createIfMissing
        ? markdown.split(/^## /m).filter(section => section.startsWith(`${spec.discipline} · Day `)).map(section => `## ${section}`).join("\n")
        : markdown;
      sections.push(...extractSections(disciplineMarkdown, spec.mode, prefix));
    }
    if (!sections.length) {
      console.warn(`No importable instructional sections found for year ${spec.year}; existing records left intact.`);
      continue;
    }
    // Fetch lightweight ownership/activity headers for every lesson. Only retrieve
    // full lesson bodies and assessment content for repository-managed rows.
    const existingLessonHeaders = await prisma.lesson.findMany({
      where: { courseId: course.id },
      select: {
        id: true, position: true, sourceManaged: true,
        _count: { select: { progress: true, evidence: true, mastery: true } },
        quiz: { select: { id: true, sourceManaged: true, _count: { select: { attempts: true } } } }
      }
    });
    const managedLessonIds = existingLessonHeaders.filter(lesson => lesson.sourceManaged).map(lesson => lesson.id);
    const managedLessons = managedLessonIds.length
      ? await prisma.lesson.findMany({
          where: { id: { in: managedLessonIds } },
          select: {
            id: true, title: true, summary: true, body: true, position: true, published: true, sourceManaged: true,
            _count: { select: { progress: true, evidence: true, mastery: true } },
            quiz: { select: { id: true, title: true, description: true, published: true, passingScore: true, sourceManaged: true,
              _count: { select: { attempts: true } },
              questions: { orderBy: { position: "asc" }, select: { prompt: true, options: true, correctAnswer: true, explanation: true, points: true, position: true, sourceManaged: true, _count: { select: { answers: true } } } }
            } }
          }
        })
      : [];
    const managedLessonsById = new Map(managedLessons.map(lesson => [lesson.id, lesson]));
    const existingByPosition = new Map(existingLessonHeaders.map(header => [
      header.position,
      { header, managed: managedLessonsById.get(header.id) }
    ]));
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const position = i + 1;
      const summary = section.body.split("\n").find(x => x.trim() && !x.startsWith("#"))?.slice(0, 500) || section.title;
      const existingRecord = existingByPosition.get(position);
      const existingHeader = existingRecord?.header;
      const existingManaged = existingRecord?.managed;
      const canUpdateLesson = !existingHeader || (existingHeader.sourceManaged && existingManaged &&
        existingHeader._count.progress === 0 && existingHeader._count.evidence === 0 && existingHeader._count.mastery === 0);
      let lessonId = existingHeader?.id;
      if (!existingHeader) {
        const createdLesson = await prisma.lesson.create({
          data: { courseId: course.id, title: section.title, summary, body: section.body, position, published: true, sourceManaged: true }
        });
        lessonId = createdLesson.id;
      } else if (canUpdateLesson && existingManaged &&
        (existingManaged.title !== section.title || existingManaged.summary !== summary || existingManaged.body !== section.body || existingManaged.published !== true)) {
        await prisma.lesson.update({
          where: { id: existingHeader.id },
          data: { title: section.title, summary, body: section.body, published: true }
        });
      }
      if (!lessonId) throw new Error(`Could not resolve imported lesson ID for ${course.slug} position ${position}`);

      const title = `${section.title} — knowledge check`;
      const description = spec.createIfMissing ? "Provisional lesson-specific formative assessment — external review pending; answer keys require subject-specialist review." : "Lesson-specific formative assessment with content-derived answer keys and explanations.";
      const assessmentQuestions = buildAssessmentQuestions(section, sections);
      const currentQuizHeader = existingHeader?.quiz;
      const currentQuiz = existingManaged?.quiz;
      let lessonQuizId = currentQuizHeader?.id;
      const lessonHasActivity = Boolean(existingHeader &&
        (existingHeader._count.progress > 0 || existingHeader._count.evidence > 0 || existingHeader._count.mastery > 0));
      // Creating a missing assessment does not overwrite instructor-owned lesson content.
      // Existing instructor-owned quizzes remain untouched.
      const canUpdateQuiz = !currentQuizHeader || Boolean(existingHeader?.sourceManaged && !lessonHasActivity &&
        currentQuiz && currentQuiz.sourceManaged && currentQuiz._count.attempts === 0);
      if (!currentQuizHeader && canUpdateQuiz) {
        const createdQuiz = await prisma.quiz.create({
          data: { courseId: course.id, lessonId, title, description, published: true, passingScore: 80, sourceManaged: true }
        });
        lessonQuizId = createdQuiz.id;
      } else if (canUpdateQuiz && currentQuiz &&
        (currentQuiz.title !== title || currentQuiz.description !== description || currentQuiz.passingScore !== 80 || currentQuiz.published !== true)) {
        await prisma.quiz.update({
          where: { id: currentQuiz.id },
          data: { title, description, passingScore: 80, published: true }
        });
      }

      if (lessonQuizId && canUpdateQuiz) {
        const currentByPosition = new Map((currentQuiz?.questions || []).map(question => [question.position, question]));
        for (let questionIndex = 0; questionIndex < assessmentQuestions.length; questionIndex++) {
          const question = assessmentQuestions[questionIndex];
          const questionPosition = questionIndex + 1;
          const current = currentByPosition.get(questionPosition);
          if (current && (!current.sourceManaged || current._count.answers > 0)) continue;
          const same = current && current.prompt === question.prompt &&
            JSON.stringify(current.options) === JSON.stringify(question.options) &&
            current.correctAnswer === question.answer && current.explanation === question.explanation && current.points === 2;
          if (same) continue;
          if (current) {
            await prisma.quizQuestion.update({
              where: { id: current.id },
              data: { prompt: question.prompt, options: question.options, correctAnswer: question.answer, explanation: question.explanation, points: 2 }
            });
          } else {
            await prisma.quizQuestion.create({
              data: { quizId: lessonQuizId, prompt: question.prompt, options: question.options, correctAnswer: question.answer, explanation: question.explanation, points: 2, position: questionPosition, sourceManaged: true }
            });
          }
        }
      }
    }
    if (spec.createIfMissing) {
      const courseQuizTitle = `${course.title} — Course Mastery Check`;
      const courseQuizDescription = "Provisional course-wide formative assessment — external review pending; answers require subject-specialist review.";
      let courseQuiz = await prisma.quiz.findFirst({ where: { courseId: course.id, lessonId: null, sourceManaged: true }, include: { _count: { select: { attempts: true } } } });
      if (!courseQuiz) {
        courseQuiz = await prisma.quiz.findFirst({ where: { courseId: course.id, lessonId: null, title: courseQuizTitle }, include: { _count: { select: { attempts: true } } } });
      }
      if (!courseQuiz) {
        courseQuiz = await prisma.quiz.create({
          data: { courseId: course.id, title: courseQuizTitle, description: courseQuizDescription, published: true, passingScore: 80, sourceManaged: true },
          include: { _count: { select: { attempts: true } } }
        });
      } else if (courseQuiz.sourceManaged && courseQuiz._count.attempts === 0 &&
        (courseQuiz.title !== courseQuizTitle || courseQuiz.description !== courseQuizDescription || courseQuiz.passingScore !== 80 || courseQuiz.published !== true)) {
        courseQuiz = await prisma.quiz.update({
          where: { id: courseQuiz.id },
          data: { title: courseQuizTitle, description: courseQuizDescription, passingScore: 80, published: true },
          include: { _count: { select: { attempts: true } } }
        });
      }
      const questions = spec.slug === "language-french-a1" ? [
        { prompt: "Which form is generally appropriate when first addressing an unfamiliar adult in a formal setting?", answer: "Use vous unless the context indicates otherwise.", explanation: "Vous is commonly used for respectful singular address and plural address; local conventions still matter.", wrong: ["Always use tu with adults.", "Use il or elle as a form of address.", "Avoid pronouns and omit all greetings."] },
        { prompt: "Complete the sentence: Nous ___ français à l'université.", answer: "étudions", explanation: "A regular -er verb takes the -ons ending with nous: nous étudions.", wrong: ["étudiez", "étudient", "étudier"] },
        { prompt: "Which sentence uses avoir correctly to express age?", answer: "J'ai vingt ans.", explanation: "French uses avoir for age rather than a literal translation of English 'I am twenty'.", wrong: ["Je suis vingt ans.", "Je fais vingt ans always as the neutral standard form.", "Je vingt ans."] },
        { prompt: "Which phrase is a polite way to order something in a café?", answer: "Je voudrais un café, s'il vous plaît.", explanation: "Je voudrais is a conventional polite request form.", wrong: ["Donne-moi café maintenant.", "Je veux café without an article.", "Tu prends un café pour moi?"] },
        { prompt: "Which negative sentence follows standard written French word order?", answer: "Je ne comprends pas.", explanation: "In a basic finite clause, ne precedes the conjugated verb and pas follows it.", wrong: ["Je pas comprends ne.", "Je comprends ne pas.", "Ne je comprends pas."] },
        { prompt: "What should an internal A1-aligned result report?", answer: "Separate listening, speaking, reading and writing evidence with targeted feedback.", explanation: "Skill profiles can differ; an internal learning check is not an official CEFR examination or certificate.", wrong: ["An official CEFR certificate automatically.", "One accent imitation score only.", "A vocabulary total with no communication evidence."] }
      ] : spec.slug === "language-arabic-msa" ? [
        { prompt: "What does an MSA foundation course establish about a learner's spoken dialect competence?", answer: "It does not establish competence in every regional spoken dialect.", explanation: "MSA and regional spoken varieties have different uses and features; dialect learning requires its own explicit pathway.", wrong: ["It proves fluency in all Arabic dialects.", "It replaces listening to regional speakers.", "It means dialect differences are only spelling differences."] },
        { prompt: "In which direction is standard Arabic script ordinarily written?", answer: "Right to left.", explanation: "Arabic script is right-to-left, although embedded Latin text and numerals can introduce bidirectional layout considerations.", wrong: ["Left to right in every context.", "Top to bottom.", "Alternating direction after every letter."] },
        { prompt: "Why are initial, medial, final and isolated letter forms taught?", answer: "Many Arabic letters change shape depending on their joining position.", explanation: "Letter identity and sound remain related while the written form adapts to connection context.", wrong: ["Each form is a different unrelated letter.", "Arabic letters never join.", "The forms are only decorative calligraphy."] },
        { prompt: "What is the purpose of short-vowel diacritics in early Arabic reading instruction?", answer: "They make short vowels and some pronunciation distinctions visible to beginning readers.", explanation: "Vocalisation supports decoding before learners gradually encounter less-vocalised text.", wrong: ["They replace all consonant letters.", "They indicate word stress only.", "They convert Arabic into Latin script."] },
        { prompt: "Which statement best describes MSA usage?", answer: "MSA is used in formal writing, education, news and many cross-regional contexts.", explanation: "Everyday speech often uses regional varieties; MSA should not be presented as the only authentic Arabic.", wrong: ["MSA is the sole variety used in all homes.", "MSA and every dialect are identical.", "MSA is used only for religious recitation."] },
        { prompt: "What is required before claiming broad Arabic conversational proficiency?", answer: "Assess the named spoken variety and communicative skills separately from MSA literacy.", explanation: "A learner's MSA result cannot be generalised to every regional dialect.", wrong: ["Assume MSA automatically covers every dialect.", "Assess handwriting only.", "Use an unreviewed machine voice as the sole evidence."] }
      ] : spec.slug === "language-mandarin-beginner" ? [
        { prompt: "What is Hanyu Pinyin used for?", answer: "Representing Mandarin pronunciation with the Latin alphabet and tone marks.", explanation: "Pinyin supports pronunciation learning but does not replace Chinese character literacy.", wrong: ["Replacing the Chinese writing system permanently.", "Encoding only English translations.", "Marking grammatical gender."] },
        { prompt: "Which statement about Mandarin tones is correct?", answer: "Tone is lexical and can distinguish word meaning.", explanation: "Tone is part of the spoken form; inaccurate tones can change meaning or reduce intelligibility.", wrong: ["Tone only expresses emotion.", "All syllables use the same pitch contour.", "Tone marks are optional decoration with no meaning."] },
        { prompt: "How is 你好 commonly pronounced in connected speech?", answer: "The first third tone is realised with a rising tone before the following third tone.", explanation: "Third-tone sandhi changes the surface pronunciation in this sequence while the underlying tone marks remain nǐ hǎo.", wrong: ["Both syllables are always pronounced as high-level first tones.", "The second syllable is deleted.", "The phrase is pronounced only from its English spelling."] },
        { prompt: "What does learning simplified characters add beyond Pinyin?", answer: "Recognition and production of Chinese written forms.", explanation: "Pinyin represents pronunciation; characters are essential for Chinese reading and writing literacy.", wrong: ["A substitute for listening and speaking.", "An English phonetic alphabet.", "A guarantee of HSK certification."] },
        { prompt: "What must be considered when teaching a character's stroke order?", answer: "A reliable standard model and consistent guided writing practice.", explanation: "Character production requires accurate forms and sequence; educators must review the teaching model.", wrong: ["Guess strokes from English letter order.", "Ignore character structure.", "Treat stroke order as interchangeable for every character."] },
        { prompt: "What is required before Nova claims HSK alignment?", answer: "Map outcomes, vocabulary, grammar, tasks and assessments against the current official standard and syllabus.", explanation: "A beginner course cannot claim HSK equivalence without current systematic mapping and review.", wrong: ["Count the number of lessons only.", "Assume Pinyin coverage establishes a level.", "Use an outdated unofficial vocabulary list as proof."] }
      ] : [
        { prompt: "Which step must precede forensic acquisition or examination?", answer: "Establish lawful authority, scope and proportionality.", explanation: "Technical access does not itself establish permission; authority and scope must be documented.", wrong: ["Copy every available account without review.", "Begin analysis before recording the evidence source.", "Assume an IP address identifies a person."] },
        { prompt: "What does a matching SHA-256 digest support?", answer: "That the compared byte sequences match under the selected hash process.", explanation: "A hash comparison supports integrity checking but does not prove authorship, lawful acquisition or truth.", wrong: ["That a named person created the file.", "That the evidence was lawfully acquired.", "That the file contents are factually correct."] },
        { prompt: "Why preserve original timestamps alongside normalised UTC values?", answer: "To retain source evidence while making time-zone and clock-offset handling transparent.", explanation: "Normalisation must be reproducible and must not erase the original source timestamp.", wrong: ["To prove the account owner performed the event.", "To remove all clock uncertainty.", "To make timestamps interchangeable across every system."] },
        { prompt: "What does an encrypted network-flow summary establish about file contents?", answer: "It may show connection metadata but does not reveal the encrypted payload contents.", explanation: "A flow record alone cannot prove which file, if any, was transferred.", wrong: ["It proves a specific file was uploaded.", "It identifies the human operator with certainty.", "It proves the destination user read the data."] },
        { prompt: "What does a missing chain-of-custody acknowledgement establish?", answer: "A documentation gap that requires investigation and corroboration.", explanation: "A missing acknowledgement is not by itself proof of tampering, intrusion or disclosure.", wrong: ["It proves a back door was installed.", "It proves a named person altered the evidence.", "It proves no one handled the evidence."] },
        { prompt: "What is the strongest reporting practice when evidence supports multiple explanations?", answer: "State observations, competing hypotheses, limitations and unresolved questions.", explanation: "A defensible report must not claim more than the evidence and method support.", wrong: ["Remove contradictory observations.", "State attribution as certain from one log entry.", "Hide tool versions and acquisition methods."] }
      ];
      if (courseQuiz.sourceManaged && courseQuiz._count.attempts === 0) {
        const currentCourseQuestions = await prisma.quizQuestion.findMany({
          where: { quizId: courseQuiz.id },
          select: { id: true, position: true, prompt: true, options: true, correctAnswer: true, explanation: true, points: true, sourceManaged: true, _count: { select: { answers: true } } }
        });
        const currentCourseQuestionsByPosition = new Map(currentCourseQuestions.map(question => [question.position, question]));
        for (let i = 0; i < questions.length; i++) {
          const q = questions[i];
          const options = [q.answer, ...q.wrong];
          const position = i + 1;
          const current = currentCourseQuestionsByPosition.get(position);
          if (current && (!current.sourceManaged || current._count.answers > 0)) continue;
          const same = current && current.prompt === q.prompt && JSON.stringify(current.options) === JSON.stringify(options) &&
            current.correctAnswer === q.answer && current.explanation === q.explanation && current.points === 2;
          if (same) continue;
          if (current) {
            await prisma.quizQuestion.update({ where: { id: current.id }, data: { prompt: q.prompt, options, correctAnswer: q.answer, explanation: q.explanation, points: 2 } });
          } else {
            await prisma.quizQuestion.create({ data: { quizId: courseQuiz.id, prompt: q.prompt, options, correctAnswer: q.answer, explanation: q.explanation, points: 2, position, sourceManaged: true } });
          }
        }
      }
      const existingAssignment = await prisma.assignment.findFirst({ where: { courseId: course.id }, include: { _count: { select: { submissions: true } } } });
      if (!existingAssignment) {
        await prisma.assignment.create({
          data: {
            courseId: course.id,
            title: `${course.title} — Applied Learning Portfolio`,
            instructions: spec.assignmentInstructions || "Submit a portfolio demonstrating the course learning outcomes, with methods, evidence, reflection and limitations.",
            maxPoints: 100,
            published: true,
            sourceManaged: true
          }
        });
      } else if (existingAssignment.sourceManaged && existingAssignment._count.submissions === 0) {
        const title = `${course.title} — Applied Learning Portfolio`;
        const instructions = spec.assignmentInstructions || existingAssignment.instructions;
        if (existingAssignment.title !== title || existingAssignment.instructions !== instructions || existingAssignment.published !== true) {
          await prisma.assignment.update({
            where: { id: existingAssignment.id },
            data: { title, instructions, published: true }
          });
        }
      }
    }
    total += sections.length;
    console.log(`Imported ${sections.length} instructional sections for ${course.discipline} / ${course.title}.`);
  }
  console.log(`Curriculum import complete: ${total} detailed instructional sections across the CS pathway and additional disciplines.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
