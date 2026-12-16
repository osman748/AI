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
const courses: Array<{ year: number; slug: string; files: string[]; mode: "day"; discipline?: string; prefix?: string; title?: string; description?: string; createIfMissing?: boolean; publishOnImport?: boolean; assignmentInstructions?: string }> = [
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
  { year: 6, slug: "cs-digital-forensics-foundation", files: ["lessons/computer-science/digital-forensics/DAILY-CURRICULUM.md"], mode: "day", discipline: "Computer Science", title: "Digital Forensics and Incident Investigation", description: "PROVISIONAL — external review pending. A 20-session Computer Science specialisation in lawful evidence handling, endpoint, file-system, network, memory, mobile and cloud investigation, incident response, hypothesis testing and forensic reporting. All practicals are limited to synthetic training data; real-evidence intake and real-world casework remain disabled pending independent practitioner and legal/privacy review.", createIfMissing: true, assignmentInstructions: "Using only the instructor-provided synthetic case dataset, submit an authorisation/scope record, evidence register, chain-of-custody log, hash manifest, tool/version manifest, reproducible examination notes, timeline with time-zone caveats, competing-hypothesis matrix, balanced forensic report and oral defence. Do not examine personal devices/accounts or third-party systems. Rubric: authority and evidence handling 15, technical examination 25, source correlation 15, reproducibility 15, balanced analysis and limitations 15, reporting and defence 15." },
  { year: 1, slug: "bible-studies-year-1", files: ["lessons/bible-studies/year-1/DAILY-CURRICULUM.md"], mode: "day", discipline: "Bible Studies", title: "Biblical Literacy, Canon, Genre and Study Methods", description: "PROVISIONAL — external biblical-studies/theology review pending. A foundation in biblical literacy, canon diversity, genre, textual transmission, translation and academic study methods. Not a confessional test or accredited qualification.", createIfMissing: true, publishOnImport: false, assignmentInstructions: "Create a Bible-literacy portfolio with canon map, genre analysis, translation comparison, contextual study and reflective methods statement. Distinguish literary, historical, theological and personal-belief questions; cite editions and sources." },
  { year: 2, slug: "bible-studies-year-2", files: ["lessons/bible-studies/year-2/DAILY-CURRICULUM.md"], mode: "day", discipline: "Bible Studies", title: "Hebrew Bible / Old Testament: Texts, Contexts and Themes", description: "PROVISIONAL — external biblical-studies/theology review pending. A study of the Hebrew Bible/Tanakh and Christian Old Testament traditions, ancient contexts, literary genres and themes. Not a confessional test or accredited qualification.", createIfMissing: true, publishOnImport: false, assignmentInstructions: "Produce a thematic Hebrew Bible / Old Testament study with historical and literary context, genre analysis, textual observations, at least two scholarly interpretations, an alternative reading and limitations. Distinguish Tanakh and Christian Old Testament arrangements." },
  { year: 3, slug: "bible-studies-year-3", files: ["lessons/bible-studies/year-3/DAILY-CURRICULUM.md"], mode: "day", discipline: "Bible Studies", title: "New Testament: Texts, Contexts and Early Christian Movements", description: "PROVISIONAL — external biblical-studies/theology review pending. A study of New Testament texts, Second Temple Jewish contexts, Roman-era settings, genres and early Christian diversity. Not a confessional test or accredited qualification.", createIfMissing: true, publishOnImport: false, assignmentInstructions: "Submit a comparative New Testament exegesis placing a selected text in Second Temple Jewish and Roman-era contexts, analysing genre and argument, comparing scholarly interpretations and explaining method. Do not harmonise textual differences without evidence." },
  { year: 4, slug: "bible-studies-year-4", files: ["lessons/bible-studies/year-4/DAILY-CURRICULUM.md"], mode: "day", discipline: "Bible Studies", title: "Biblical Languages, Manuscripts and Textual Criticism", description: "PROVISIONAL — external biblical-studies/theology review pending. An introduction to Hebrew, Aramaic and Koine Greek reference tools, manuscript transmission, textual variants and translation decisions. Not a confessional test or accredited qualification.", createIfMissing: true, publishOnImport: false, assignmentInstructions: "Submit an annotated language and textual-criticism portfolio with supervised Hebrew/Greek exercises, grammar notes, lexicon-use notes, a manuscript/variant comparison and translation commentary. Explain limits of beginner language tools." },
  { year: 5, slug: "bible-studies-year-5", files: ["lessons/bible-studies/year-5/DAILY-CURRICULUM.md"], mode: "day", discipline: "Bible Studies", title: "Hermeneutics, Biblical Theology and Interpretive Traditions", description: "PROVISIONAL — external biblical-studies/theology review pending. A study of hermeneutical methods and theological traditions with explicit attention to interpretive position, evidence and plural perspectives. Not a confessional test or accredited qualification.", createIfMissing: true, publishOnImport: false, assignmentInstructions: "Write a method-led interpretive essay stating the hermeneutical approach, analysing a biblical passage, comparing an alternative method/tradition and distinguishing historical description from confessional claims." },
  { year: 6, slug: "bible-studies-year-6", files: ["lessons/bible-studies/year-6/DAILY-CURRICULUM.md"], mode: "day", discipline: "Bible Studies", title: "Biblical Reception, Church History, Global Christianity and Public Life", description: "PROVISIONAL — external biblical-studies/theology review pending. A study of biblical reception, church history, global Christian traditions and public life, including colonial and postcolonial contexts. Not a confessional test or accredited qualification.", createIfMissing: true, publishOnImport: false, assignmentInstructions: "Produce a reception-history or public-humanities project tracing a biblical text/theme in at least two settings. Include provenance, context, community voice, rights/consent and reflection on power and representation." },
  { year: 7, slug: "bible-studies-year-7", files: ["lessons/bible-studies/year-7/DAILY-CURRICULUM.md"], mode: "day", discipline: "Bible Studies", title: "Advanced Exegesis, Research Design and Capstone", description: "PROVISIONAL — external biblical-studies/theology review pending. An advanced pathway in exegesis, research design and capstone production; human-subject research requires prior ethics approval. Not a confessional test or accredited qualification.", createIfMissing: true, publishOnImport: false, assignmentInstructions: "Complete a supervised research capstone: proposal, literature review, research question, method, primary-text analysis, source-critical argument, ethical statement, reproducibility notes, bibliography, appendices and public summary. No interviews without ethics approval." }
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

type CourseQuizRow = [string, string, string, string, string, string];
const makeCourseQuizBank = (rows: CourseQuizRow[]) => rows.map(([prompt, answer, explanation, wrong1, wrong2, wrong3]) => ({
  prompt, answer, explanation, wrong: [wrong1, wrong2, wrong3]
}));
const languageCourseQuestionBanks: Record<string, ReturnType<typeof makeCourseQuizBank>> = {
  "language-french-a2": makeCourseQuizBank([
    ["Which sentence correctly uses the passé composé with avoir?", "Hier, j'ai étudié.", "Avoir is the auxiliary for this regular transitive verb in the passé composé.", "Hier, je suis étudié.", "Hier, j'étudiais demain.", "Hier, j'étudier."],
    ["Which sentence shows agreement with être and a feminine plural subject?", "Elles sont arrivées tôt.", "With être, the past participle normally agrees with the subject.", "Elles ont arrivée tôt.", "Elles sont arrivé tôt.", "Elles étaient arriver tôt."],
    ["Which tense commonly describes a repeated past habit or background?", "L'imparfait.", "The imparfait commonly presents habits, descriptions and background states in the past.", "Le futur simple.", "Le passé récent.", "Le conditionnel passé."],
    ["How is the futur proche normally formed?", "Conjugated aller followed by an infinitive.", "The near future uses aller in the present plus the infinitive of the planned action.", "Être plus a past participle.", "Avoir plus an infinitive.", "The infinitive followed by que."],
    ["Where does a simple direct object pronoun usually appear with a finite verb?", "Before the conjugated verb.", "A simple object pronoun normally precedes the conjugated verb, as in je le vois.", "After the past participle in every tense.", "At the end of the paragraph.", "Before the subject pronoun."],
    ["What should an internal A2 progress report show?", "Separate evidence for listening, speaking, reading and writing.", "A skill profile gives more useful feedback than one undifferentiated score and is not an official certificate.", "An official CEFR certificate automatically.", "Only a vocabulary count.", "Only an accent imitation score."]
  ]),
  "language-french-b1": makeCourseQuizBank([
    ["Which construction commonly requires the subjunctive?", "Il faut que tu viennes.", "Il faut que introduces a required action and takes the subjunctive.", "Il faut que tu viens.", "Il faut que tu viendras.", "Il faut que tu venir."],
    ["Which phrase is a conventional polite conditional request?", "Je voudrais vous poser une question.", "Je voudrais is a polite conditional form used for requests.", "Je veux que vous me répondez.", "Je voulais vous répondre demain always.", "Je voudrai que vous venez."],
    ["Which sentence has the usual order for two object pronouns?", "Je le lui donne.", "In this construction the direct object pronoun le precedes the indirect lui.", "Je lui le donne.", "Je donne le lui.", "Je le donne lui."],
    ["What is the usual role of qui in a simple relative clause?", "It functions as the subject of the relative clause.", "Qui replaces the antecedent as the subject in forms such as la personne qui parle.", "It always marks a direct object.", "It introduces a question only.", "It replaces every preposition."],
    ["What is a sound B1 paraphrase practice?", "Restate the source claim while preserving its meaning and attribution.", "Paraphrase must preserve the original claim and identify whose claim it is.", "Add a stronger conclusion than the source.", "Remove the source's uncertainty.", "Copy the whole source without quotation."],
    ["What should a B1 internal assessment evaluate?", "Independent interaction and connected narration across relevant skills.", "B1 practice should assess communication and evidence across skills, not claim external certification.", "Only memorised verb tables.", "Only native-like accent.", "An official CEFR certificate."]
  ]),
  "language-french-b2": makeCourseQuizBank([
    ["Which pattern correctly expresses a present hypothetical result?", "Si j'avais le temps, je voyagerais.", "A common present hypothetical uses si plus imparfait followed by the conditionnel présent.", "Si j'aurais le temps, je voyagerais.", "Si j'ai le temps, je voyagerais hier.", "Si j'avais le temps, je voyagerai."],
    ["Which construction commonly follows bien que?", "The subjunctive.", "Bien que introduces concession and is commonly followed by the subjunctive.", "Only the infinitive without a subject.", "The imperative in every context.", "The future perfect only."],
    ["What is a common passive construction in French?", "Être plus a past participle.", "The passive commonly uses être with a past participle that agrees with the subject.", "Avoir plus an infinitive.", "Faire plus a present participle only.", "The subject followed by de."],
    ["What is the best approach to register in a professional argument?", "Choose vocabulary and structures appropriate to audience and purpose.", "Register depends on audience, medium, relationship and communicative purpose.", "Use slang in every formal report.", "Avoid all connectors.", "Translate every English idiom literally."],
    ["What makes a synthesis different from a list of summaries?", "It compares sources and organises them around a reasoned point.", "A synthesis relates sources, identifies agreement or tension and develops a coherent analysis.", "It copies the first paragraph of each source.", "It removes source attribution.", "It presents unrelated quotations only."],
    ["What is a responsible mediation task?", "Explain a source for a new audience without changing its claims.", "Mediation adapts communication while preserving meaning, attribution and important qualifications.", "Replace the source with personal opinion.", "Delete all technical terms without explanation.", "Strengthen uncertain claims."]
  ]),
  "language-french-c1": makeCourseQuizBank([
    ["Which form commonly follows bien que in careful standard French?", "The subjunctive.", "Bien que normally introduces a concessive clause with the subjunctive.", "The infinitive with no governing structure.", "The imperative only.", "The indicative future in every context."],
    ["What does ne... que usually express?", "Restriction, meaning only.", "Ne... que is a restrictive construction and is not ordinary full negation.", "A completed past event.", "A question about quantity.", "A passive construction."],
    ["What is a key purpose of nominalisation in academic prose?", "Packaging an action or process as a noun for concise discourse.", "Nominalisation can condense processes but may obscure agency if overused.", "Replacing every verb with an adjective.", "Removing all logical relations.", "Marking plural agreement only."],
    ["How should a researcher handle a disputed source claim?", "Attribute it, assess evidence and state the limitation.", "Critical synthesis separates the source's assertion from independently supported findings.", "Repeat it as established fact.", "Remove the citation.", "Present speculation as certainty."],
    ["What should advanced register editing preserve?", "Meaning, audience fit, precision and coherent discourse.", "Editing should improve clarity without changing the author's intended claim.", "Maximum sentence length regardless of clarity.", "Colloquial language in all genres.", "Literal translation of idioms."],
    ["What is a defensible C1 synthesis?", "A source-attributed comparison with an explicit argument and limitations.", "Advanced synthesis relates evidence, differences and caveats in a coherent structure.", "A string of unconnected quotations.", "A personal opinion with no sources.", "A vocabulary list."]
  ]),
  "language-french-c2": makeCourseQuizBank([
    ["How should an idiom be translated for a specialist audience?", "By conveying its contextual meaning and register, with a note if needed.", "Idiomatic equivalence depends on context and audience rather than word-for-word substitution.", "By translating each word literally in every case.", "By deleting the idiom without explanation.", "By inventing a new factual claim."],
    ["What is the strongest advanced editorial choice?", "Preserve nuance while improving clarity and cohesion.", "C2 editing balances precision, style, genre and intended meaning.", "Make every sentence longer.", "Remove all qualifications.", "Replace specialist terms with vague language."],
    ["What does nuanced argument require?", "Acknowledge counterevidence and calibrate the conclusion.", "A strong argument reflects the strength and limits of available evidence.", "Ignore competing explanations.", "Treat correlation as proof of causation.", "Use certainty as a substitute for evidence."],
    ["What is a responsible translation commentary?", "Explain alternatives, register choices and unavoidable meaning shifts.", "Commentary makes consequential translation decisions transparent.", "Claim that every phrase has one exact equivalent.", "Hide ambiguity.", "Remove the source attribution."],
    ["What is expert-level mediation?", "Adapt complex material for an audience while preserving evidence and uncertainty.", "Mediation changes presentation, not the truth conditions of the source.", "Replace evidence with persuasive language.", "Omit all limitations.", "Present a paraphrase as a direct quotation."],
    ["What should a C2 internal assessment avoid claiming?", "Official certification or equivalence without external authority and validation.", "An internal learning result is not an official CEFR certificate.", "Separate skill feedback.", "Documented moderation.", "Evidence-based feedback."]
  ]),
  "language-arabic-a2": makeCourseQuizBank([
    ["In a basic إضافة construction, what is the role of the second noun?", "It is the مضاف إليه and is genitive.", "The second noun completes the possessive or relational construction and is genitive.", "It is always the verb.", "It must take ال in every case.", "It is an adjective agreeing with the first noun."],
    ["What does an attributive adjective normally agree with?", "Its noun in definiteness, gender, number and case.", "Arabic attributive adjectives normally follow and agree with their noun in these features.", "Only the speaker's gender.", "Only the verb tense.", "The following preposition only."],
    ["Which ending commonly marks the nominative dual?", "The nominative dual ending is ـانِ.", "The dual commonly uses ـانِ in nominative contexts and ـيْنِ in accusative or genitive contexts.", "ـونَ for every noun.", "ـاتٌ for every dual.", "ـةً in all cases."],
    ["Which statement about the MSA imperfect verb is correct?", "Its form changes with person, number and gender.", "Imperfect prefixes and suffixes encode subject features and the verb's syntactic context.", "It never changes for the subject.", "It always means past time.", "It is written only in Latin script."],
    ["Which markers commonly express future reference with the imperfect?", "سـ and سوف.", "Both markers can signal future reference, with context also contributing meaning.", "لم and لا الناهية only.", "قد and إنّ only.", "The definite article ال."],
    ["Does an MSA A2 result establish proficiency in all spoken Arabic dialects?", "No; dialect competence must be assessed as a separate named pathway.", "MSA and regional spoken varieties have distinct uses and features.", "Yes; all dialects are identical to MSA.", "Yes; reading ability proves every dialect skill.", "Only if the learner can write the alphabet."]
  ]),
  "language-arabic-b1": makeCourseQuizBank([
    ["What is a masdar?", "A verbal noun naming an action or process.", "The masdar is a noun derived from a verb and has pattern and lexical variation.", "A definite article.", "A case ending only.", "A dialect pronunciation mark."],
    ["What is a safe way to interpret a derived verb form?", "Check its lexical meaning and usage in context.", "Verb patterns can suggest meaning, but lexicalised meanings and collocations must be verified.", "Assume each form has one fixed English meaning.", "Ignore the root.", "Translate only the first consonant."],
    ["What does a passive construction generally do?", "Foregrounds the event or affected participant while leaving the agent unexpressed or less central.", "An omitted agent is not proof of concealment or a specific actor.", "Always identifies the agent.", "Turns every noun into a verb.", "Marks a question."],
    ["What can case marking help a reader identify?", "Syntactic roles such as subject, object and governed noun.", "Nominative, accusative and genitive patterns help interpret relations in a sentence.", "The speaker's nationality.", "The dialect of every writer.", "Only the word's spelling age."],
    ["Which statement about إنْ conditional constructions is sound?", "They connect a condition with a result and have context-sensitive patterns.", "The conditional relation and verb forms must be interpreted together.", "إنْ always means because.", "It is a plural suffix.", "It replaces all conjunctions."],
    ["What does an active participle commonly express?", "An agent or performer associated with an action.", "اسم الفاعل commonly denotes an agent or doer, with pattern-specific behaviour.", "Only a past tense.", "A preposition.", "A punctuation mark."]
  ]),
  "language-arabic-b2": makeCourseQuizBank([
    ["Which imperfect mood commonly follows أنْ in a subjunctive construction?", "The منصوب form.", "أنْ commonly governs a subjunctive imperfect in standard grammatical analysis.", "The مجزوم form in every case.", "The imperative only.", "A noun with tanwin."],
    ["Which particle commonly makes a following imperfect verb jussive in a past-negating clause?", "The particle لم governs a jussive imperfect.", "لم negates a past event and governs the jussive imperfect.", "سوف.", "إنّ.", "لعلّ."],
    ["What is the role of a discourse connector such as لذلك?", "It signals a consequence or inference.", "Connectors should match the logical relation between the clauses.", "It marks a feminine plural noun.", "It changes a noun into a verb.", "It marks direct quotation only."],
    ["What does a passive form establish about the omitted agent?", "The agent is not expressed; its identity cannot be assumed from omission alone.", "A passive construction changes focus but does not prove who acted.", "It proves the agent is unknown.", "It proves intentional concealment.", "It identifies the first person in the text."],
    ["What should a formal analytical argument include?", "A claim, supporting evidence, qualification and a proportionate conclusion.", "An argument must distinguish evidence from assertion and acknowledge limitations.", "Only a rhetorical question.", "A conclusion without premises.", "Unattributed quotations."],
    ["How should a reader compare two MSA news reports?", "Track attribution, evidence, framing and uncertainty in each report.", "Comparative analysis separates textual features from unsupported assumptions about intent.", "Assume one report is true because it is longer.", "Ignore publication dates.", "Treat headlines as complete evidence."]
  ]),
  "language-arabic-c1": makeCourseQuizBank([
    ["Why should a reader avoid deriving every word's meaning from its root alone?", "Lexicalised meanings and usage may not be predictable from the root and pattern.", "Root-and-pattern analysis is useful but must be checked against lexicographic and contextual evidence.", "Every root has only one meaning.", "Patterns never affect meaning.", "Arabic has no derived vocabulary."],
    ["How should syntactic ambiguity in a long unvowelled sentence be handled?", "Compare plausible parses using morphology, syntax and discourse context.", "A defensible reading explains why one interpretation fits better and notes remaining uncertainty.", "Choose the first translation offered.", "Assume the last noun is always the subject.", "Ignore clause boundaries."],
    ["What is the purpose of terminology management in academic MSA?", "To keep specialist terms consistent and document disputed usage.", "A termbase records definitions, sources, context and decisions.", "To replace every technical term with a metaphor.", "To remove citations.", "To force every discipline to use one word."],
    ["What is critical source attribution?", "Separating a source's claim from independently established evidence.", "Attribution prevents a reported opinion from being presented as verified fact.", "Removing the author's name.", "Treating every source as equally reliable.", "Repeating claims without checking."],
    ["What should an advanced translation note explain?", "Important alternatives, ambiguity and shifts in register or meaning.", "Translation commentary makes consequential decisions transparent.", "That word order must always be copied literally.", "That ambiguity should be hidden.", "That every term has one exact equivalent."],
    ["What makes an advanced research synthesis defensible?", "Traceable sources, method, comparison, limitations and clear attribution.", "A synthesis should preserve disagreement and identify evidence gaps.", "A list of opinions without sources.", "A claim of certainty from one quotation.", "An uncited summary."]
  ]),
  "language-arabic-c2": makeCourseQuizBank([
    ["What is the strongest approach to editing complex MSA prose?", "Improve precision and flow while preserving the intended logical relations.", "Editorial changes should resolve ambiguity without changing the author's supported claim.", "Add ornament regardless of clarity.", "Delete every qualification.", "Replace evidence with rhetoric."],
    ["How should near-synonyms be distinguished in proficient MSA?", "Compare definitions, collocations, register and contextual attestations.", "Nuance is established through reliable lexicographic and corpus evidence.", "Assume all near-synonyms are interchangeable.", "Use only English glosses.", "Choose the longest word."],
    ["What is an ethical use of rhetorical devices?", "Use them to clarify and persuade without implying unsupported evidence.", "Rhetorical force must remain proportionate to the evidence.", "Use repetition to hide missing evidence.", "Present metaphor as data.", "Remove counterarguments."],
    ["What should a policy synthesis make explicit?", "Evidence, assumptions, options, risks and unresolved uncertainty.", "Decision-focused writing separates established findings from scenarios and recommendations.", "Only the preferred recommendation.", "Unstated assumptions.", "Certainty where evidence is incomplete."],
    ["What is a responsible literary translation decision?", "Explain idiom, register, allusion and unavoidable meaning shifts.", "A translator should document important alternatives rather than claim perfect equivalence.", "Translate every word literally.", "Remove culturally specific references.", "Invent historical context."],
    ["How should MSA proficiency and dialect proficiency be reported?", "Report MSA skills separately from any named dialect and skill assessed.", "A high MSA result does not establish competence in all spoken varieties.", "Treat all dialects as identical.", "Use writing score as proof of listening.", "Claim universal fluency."]
  ]),
  "language-mandarin-a2": makeCourseQuizBank([
    ["What is the function of a measure word such as 本 or 张?", "It classifies or counts a noun in a noun phrase.", "Mandarin classifiers are selected according to the noun and context.", "It marks past tense.", "It replaces every noun.", "It indicates grammatical gender."],
    ["What can 了 express in a Mandarin sentence?", "A completed event or a changed situation, depending on structure and context.", "了 is aspectual or change-of-state marking, not a simple past-tense suffix.", "Only future time.", "Only plural agreement.", "A question word."],
    ["What does 过 commonly mark?", "Prior experience of an event.", "过 often expresses experience before the reference time and differs from a single completed event.", "A command.", "A classifier.", "A comparison."],
    ["Which pattern commonly expresses comparison?", "A 比 B plus an adjective.", "The 比 construction compares two entities; context determines the comparison dimension.", "A 被 B plus a verb.", "A 把 B plus a noun only.", "A 了 B plus a classifier."],
    ["What does a result complement such as 看懂 express?", "The outcome of the action, here successful understanding.", "Result complements specify what outcome follows the verb.", "The speaker's age.", "A future plan.", "A polite greeting."],
    ["What is the relationship between Pinyin and characters?", "Pinyin represents pronunciation; characters are essential to Chinese written literacy.", "Pinyin is a romanisation aid and does not replace reading and writing characters.", "Pinyin is the only Chinese writing system.", "Characters are optional for all reading.", "Pinyin marks grammatical gender."]
  ]),
  "language-mandarin-b1": makeCourseQuizBank([
    ["What is a common function of the 把 construction?", "It foregrounds an affected object and commonly presents a result or disposition.", "The object is placed before the verb and the construction usually needs a suitable predicate complement or outcome.", "It marks every past-tense sentence.", "It replaces all prepositions.", "It is a question particle."],
    ["What is a common function of a 被 construction?", "It presents an affected participant in a passive construction.", "被 can foreground the affected participant and may include or omit the agent.", "It always marks a future event.", "It is a measure word.", "It introduces a comparison."],
    ["What does 看得懂 express?", "The ability or possibility of understanding what is seen or read.", "得 in a potential complement construction marks an achievable result.", "A completed event only.", "A location.", "A polite request."],
    ["Where does a Mandarin relative clause commonly appear?", "Before the noun it modifies, often linked with 的.", "The modifying clause precedes the head noun in common Mandarin relative structures.", "After the noun in every case.", "At the end of the paragraph only.", "Before the subject in all sentences."],
    ["What is a common conditional pattern?", "The pattern 如果…就… links a condition to its result.", "The pattern links a condition with its result; interpretation depends on context.", "因为…但是…", "虽然…所以… in every context.", "不但…还是… only."],
    ["What is the difference between 了、过 and 着?", "They express different aspectual meanings and are not interchangeable.", "Their interpretation depends on event type, syntax and discourse context.", "All three mean future.", "All three mark plural nouns.", "They are punctuation marks."]
  ]),
  "language-mandarin-b2": makeCourseQuizBank([
    ["What should a writer consider when choosing a modal such as 必须 or 可能?", "The strength of obligation or probability and the evidence available.", "Modal choice communicates stance and should be calibrated to the context.", "Use 必须 for every possibility.", "Treat all modals as identical.", "Remove modality from formal prose."],
    ["How should a complex complement chain be analysed?", "Identify the verb and the complement's result, direction, degree or potential function.", "Different complement types express different relations and must be interpreted in context.", "Assume every complement marks tense.", "Ignore the predicate.", "Translate each character independently."],
    ["How should a 成语 be interpreted?", "Through its conventional meaning, collocation, history and register.", "The literal characters may not reveal the idiom's current meaning.", "Translate each character literally in every context.", "Treat it as a classifier.", "Use it in any formal sentence without checking."],
    ["What is an appropriate formal-writing revision?", "Replace unsuitable colloquial wording while preserving natural meaning and audience fit.", "Register editing balances precision, clarity and genre conventions.", "Insert slang into every paragraph.", "Remove all connectors.", "Translate English idioms literally."],
    ["What is the role of a discourse marker such as 因此?", "It signals an inferential or consequential relation.", "Connectors should match the actual logical relation between ideas.", "It marks a noun's gender.", "It changes a verb to past tense.", "It is a tone mark."],
    ["What should a translation commentary record?", "Alternatives, register choices and important meaning shifts.", "Commentary makes non-equivalent or ambiguous choices visible.", "Only the final text with no reasoning.", "A claim of perfect word-for-word equivalence.", "Unverified facts added by the translator."]
  ]),
  "language-mandarin-c1": makeCourseQuizBank([
    ["What does topic–comment analysis help explain?", "How a sentence establishes a discourse topic and adds information about it.", "Topic–comment structure helps interpret focus and information flow beyond simple English word order.", "Only verb tense.", "Only character stroke order.", "The speaker's age."],
    ["What should advanced modality analysis distinguish?", "Speaker stance, probability, obligation and evidential strength.", "Modal expressions convey nuanced commitment and must be interpreted in context.", "Only noun number.", "Only word order.", "Punctuation alone."],
    ["What makes an academic synthesis strong?", "It compares methods and claims, attributes sources and identifies limitations.", "Synthesis integrates evidence without collapsing disagreements or overstating conclusions.", "A list of quotations.", "An uncited opinion.", "A vocabulary list."],
    ["What can corpus frequency establish by itself?", "It can show usage patterns but does not alone determine correctness or meaning.", "Corpus scope, register and sampling limits matter when interpreting frequency.", "It proves a word is correct in every context.", "It identifies speaker intent with certainty.", "It replaces dictionaries and expert judgement."],
    ["How should media framing be analysed?", "Use specific evidence about labels, agency, quotation and certainty.", "A discourse analysis distinguishes observable textual features from hypotheses about intent.", "Assume intent from one adjective.", "Ignore the source and date.", "Treat a headline as the full article."],
    ["What is responsible mediation of specialist content?", "Adapt the explanation while preserving the evidence, qualifications and key terms.", "Audience adaptation must not change the source's truth conditions.", "Replace technical findings with personal opinion.", "Remove uncertainty.", "Invent a stronger conclusion."]
  ]),
  "language-mandarin-c2": makeCourseQuizBank([
    ["How should a proficient writer distinguish near-synonyms?", "Compare context, collocation, register and pragmatic force.", "Lexical nuance is established through reliable usage evidence, not one-word glosses.", "Assume all near-synonyms are interchangeable.", "Use only Pinyin.", "Choose the most common character."],
    ["What is genre mastery?", "Adapting structure, evidence and register to the communicative purpose.", "Academic, policy, public and literary genres have different conventions and expectations.", "Using the same template for every text.", "Removing citations.", "Maximising sentence length."],
    ["What is a responsible use of rhetorical parallelism?", "Use it to clarify or emphasise a supported point.", "Rhetorical form should strengthen communication without implying unsupported evidence.", "Use it to hide missing premises.", "Replace evidence with rhythm.", "Avoid all logical structure."],
    ["What should a policy brief under uncertainty include?", "Evidence, assumptions, scenarios, risks and proportionate recommendations.", "A decision brief should make unresolved uncertainty explicit.", "Only one preferred outcome.", "Unstated assumptions.", "Certainty without evidence."],
    ["What should an advanced translation critique identify?", "Shifts in meaning, register, ambiguity and audience effect.", "Comparing translations requires explicit reasons and attention to context.", "Only spelling differences.", "A claim that literal translation is always best.", "Unattributed additions."],
    ["What is a key goal of final editorial review?", "Improve precision and coherence while preserving meaning and voice.", "C2 editing balances clarity, style, consistency and intended rhetorical effect.", "Remove all nuance.", "Replace technical terms with vague words.", "Change the author's conclusion."]
  ]),
  "bible-studies-year-1": makeCourseQuizBank([
    ["Why identify the canon and tradition being studied?", "Jewish and Christian communities have different canonical collections and arrangements.", "Naming the tradition avoids presenting one list as universal.", "Every tradition has an identical canon.", "Canon has no history.", "A learner's preferred list is universal."],
    ["What is the first step in interpreting a passage?", "Identify genre, literary context, edition and research question.", "Observation and context precede interpretation and application.", "Choose a doctrinal conclusion first.", "Ignore the surrounding book.", "Treat all genres as literal narrative."],
    ["What does translation comparison reveal?", "Different translation decisions about wording, grammar and context.", "Translation choices should be checked against source-language and literary context.", "One translation removes all ambiguity.", "All translations are identical.", "Every word has one possible sense."],
    ["What is a primary source for a historical question?", "A source produced in the period or by a participant relevant to the question.", "Primary status depends on the question and the source's relation to the event.", "Any modern summary.", "A source with no author.", "A source that agrees with the learner."],
    ["What does genre help a reader identify?", "The literary form and conventions shaping how a text communicates.", "Genre informs interpretation but does not decide every meaning.", "The author's identity with certainty.", "A universal literal reading.", "The exact date without evidence."],
    ["Why cite the edition and translation used?", "So readers can locate the wording and assess editorial and translation choices.", "Edition details make textual work reproducible.", "To make a personal view authoritative.", "To avoid discussing context.", "Because all editions are identical."]
  ]),
  "bible-studies-year-2": makeCourseQuizBank([
    ["What is the relationship between the Tanakh and Christian Old Testament arrangements?", "They overlap substantially but differ in order and, across Christian traditions, collection.", "A responsible comparison names the tradition and edition.", "They are identical in every arrangement.", "The Tanakh is a modern Christian translation.", "All traditions use one contents list."],
    ["What does an ancient Near Eastern parallel establish by itself?", "A point of comparison requiring contextual evaluation; not automatic proof of direct dependence.", "Similarity needs evidence of chronology, transmission and context.", "Any similarity proves copying.", "It proves identical theology.", "Historical context is unnecessary."],
    ["Why compare independent sources when reconstructing ancient context?", "Different sources may confirm, complicate or challenge a proposed reconstruction.", "Corroboration and source criticism help calibrate confidence.", "One source proves every detail.", "A later tradition is always contemporary evidence.", "Agreement is unnecessary."],
    ["What is a responsible use of archaeological evidence?", "Describe the find, context and scholarly debate without claiming more than it supports.", "Material evidence requires provenance and contextual interpretation.", "Use an artefact to prove a whole theology.", "Ignore dating uncertainty.", "Assume every site identification is settled."],
    ["How should a prophetic text be approached?", "Attend to its literary form, historical setting, rhetoric and later reception.", "Prophetic texts can combine poetry, oracle, critique and symbolic action.", "Treat every line as a modern prediction.", "Ignore the audience.", "Assume all prophetic books have one author."],
    ["What is required to claim direct literary dependence?", "Evidence of chronology, transmission and distinctive shared features assessed against alternatives.", "Parallel language alone may be insufficient.", "Any similar word proves copying.", "The same theme proves a direct source.", "A modern translation proves ancient contact."]
  ]),
  "bible-studies-year-3": makeCourseQuizBank([
    ["Why is Second Temple Jewish diversity important for New Testament study?", "It provides the historical and religious context in which early Jesus movements emerged.", "The period contained diverse groups, practices and debates.", "All Jewish communities held identical views.", "Modern denominations map directly onto ancient groups.", "The context is irrelevant."],
    ["Why should Gospel accounts not be harmonised automatically?", "Their sequence, emphasis and wording may differ and should first be analysed as presented.", "Differences can be significant literary and historical evidence.", "Differences prove deliberate deception.", "Harmonisation is always required.", "Genre does not matter."],
    ["What contextual factors matter when studying an early Christian letter?", "Sender, audience, occasion, social setting, argument and rhetorical form.", "Letters are situated communications rather than detached lists of doctrines.", "Only modern chapter divisions.", "Only later creeds.", "The reader's assumptions alone."],
    ["What is a Gospel in literary study?", "An ancient narrative form presenting the life and significance of Jesus with theological and literary shaping.", "Gospels should be studied as texts with distinctive structure and audience.", "A modern stenographic transcript.", "A genre identical to a private letter.", "A source without editorial choices."],
    ["What is a cautious approach to apocalyptic imagery?", "Interpret symbols within literary and historical context and avoid unsupported prediction.", "Imagery may draw on shared symbolic traditions and rhetorical aims.", "Assign every symbol a certain modern date.", "Ignore genre.", "Treat every image as a literal event report."],
    ["Why acknowledge diversity among early Christian movements?", "Sources show varied communities, debates and practices across time and place.", "A single uniform early church model can conceal historical differences.", "All groups used identical texts.", "Every later denomination existed unchanged.", "Differences are irrelevant."]
  ]),
  "bible-studies-year-4": makeCourseQuizBank([
    ["Why is a lexicon gloss insufficient to establish a word's meaning?", "Meaning depends on morphology, syntax, discourse, genre and context.", "A gloss lists possible senses, not the contextual sense.", "Every word has one invariant English equivalent.", "Lexicons replace grammar.", "Context is irrelevant."],
    ["What does a manuscript variant show?", "That surviving witnesses differ at a particular point.", "It does not by itself establish motive or an unattested autograph reading.", "It proves a scribe intended deception.", "It proves the whole text unreliable.", "It identifies the original author."],
    ["What does Koine Greek refer to in this curriculum?", "The common Greek language used in many eastern Mediterranean contexts in the Hellenistic and Roman periods.", "It is central to most New Testament textual study.", "A medieval liturgical language only.", "The language of every Hebrew Bible book.", "A modern English dialect."],
    ["What is the Septuagint?", "An ancient Greek translation tradition of Jewish scriptures, with a complex textual history.", "It is important for textual and reception history.", "A single modern English translation.", "A complete manuscript from one date.", "A commentary written in Latin."],
    ["Why record a manuscript's provenance and date range?", "They help assess its historical context and evidential weight.", "Witness information is part of transparent textual evaluation.", "They prove its author.", "They remove all variants.", "They make comparison unnecessary."],
    ["What should an apparatus notation prompt a learner to do?", "Consult its conventions and cited witnesses before interpreting the variant.", "Editorial symbols require method and source awareness.", "Treat every reading as equally supported.", "Assume the first reading is original.", "Ignore the edition's introduction."]
  ]),
  "bible-studies-year-5": makeCourseQuizBank([
    ["What should a hermeneutical method make explicit?", "Its question, assumptions, evidence, interpretive steps and limitations.", "Method transparency allows critical evaluation.", "Only the final doctrinal conclusion.", "The learner's identity.", "A claim that no alternative exists."],
    ["How should confessional theology be represented academically?", "Attribute it to the tradition or scholar making the claim and distinguish it from historical description.", "This preserves accurate and fair representation.", "Present it as universally accepted history.", "Avoid naming the tradition.", "Grade learners by agreement."],
    ["What is one aim of historical-critical interpretation?", "To examine texts in relation to historical setting, sources, composition and transmission.", "It asks historical questions using stated methods and evidence.", "To prove or disprove every religious belief.", "To ignore literary form.", "To treat tradition as irrelevant by definition."],
    ["What does a canonical approach consider?", "How a text functions within a recognised scriptural collection and its interpretive traditions.", "It studies relationships within a canon while naming the tradition.", "Only the earliest manuscript.", "Only modern application.", "No historical context."],
    ["How should feminist or liberationist readings be presented?", "As named interpretive approaches with stated questions, evidence, contributions and limitations.", "Accurate representation requires explaining method and context.", "As interchangeable with every other method.", "As views that need no evidence.", "As conclusions every learner must adopt."],
    ["Why distinguish theological claims from historical description?", "They may use different kinds of evidence and belong to identified traditions or scholarly arguments.", "Attribution and method prevent category errors.", "All theology is a neutral historical fact.", "Historical evidence is irrelevant.", "The distinction is impossible."]
  ]),
  "bible-studies-year-6": makeCourseQuizBank([
    ["What does reception history study?", "How texts are read, translated, used and contested in particular communities and periods.", "Interpretations change across historical and cultural settings.", "Only the original author's intention.", "Only one denomination's teaching.", "A uniform history."],
    ["Why must global Christianity avoid a single-region narrative?", "Christian communities have diverse histories, languages, institutions and local agency.", "No one region represents all Christian experience.", "All churches developed identically.", "Local histories are irrelevant.", "Colonial power had no effect."],
    ["How can colonial history shape biblical reception?", "Institutions, translation, education and power can affect interpretation and religious practice.", "Reception must be studied in specific historical contexts.", "It always has one effect everywhere.", "It removes local agency.", "It makes all sources unusable."],
    ["What does local agency mean in global religious history?", "Communities actively interpret, adapt, contest and shape traditions in their own settings.", "Local actors are not merely passive recipients.", "Only foreign institutions matter.", "Every community is identical.", "Local languages are irrelevant."],
    ["What is required before collecting oral-history testimony?", "Appropriate ethics approval, informed consent, privacy and a safe data plan.", "Educational interest alone does not replace research ethics.", "Record first and ask later.", "Publish all names by default.", "Treat testimony as a perfect recording."],
    ["What makes a public humanities project responsible?", "Clear provenance, permissions, accessible communication and consultation with affected communities.", "Public interpretation must consider rights, audience and power.", "Use images without checking rights.", "Remove contested perspectives.", "Claim a single story represents everyone."]
  ]),
  "bible-studies-year-7": makeCourseQuizBank([
    ["What makes a research question viable?", "It is bounded, answerable with accessible evidence and aligned to a transparent method.", "Feasibility and scope shape rigorous research.", "It covers all biblical history.", "It assumes its conclusion.", "It requires no source access."],
    ["When is ethics approval required?", "Before human-subject research, interviews or sensitive community/pastoral data collection.", "Ethics and safeguarding must precede data collection.", "After publication.", "Only after a complaint.", "Never for educational projects."],
    ["What is the difference between a primary text and a secondary study?", "The primary text is direct evidence for the question; a secondary study analyses or interprets evidence.", "The distinction depends partly on the research question.", "A secondary study is always more accurate.", "A primary text needs no context.", "The categories never change."],
    ["Why must a research method fit the question?", "Different questions require different evidence and analytic procedures.", "Method alignment supports validity and feasibility.", "Choose a method because it is fashionable.", "Use the same method for every question.", "Avoid explaining the method."],
    ["What makes a literature review analytical?", "It synthesises arguments, methods, evidence and gaps rather than listing summaries.", "A review maps the state of research in relation to a question.", "It repeats abstracts in order.", "It cites only one view.", "It replaces the research question."],
    ["What does reproducibility require in a textual study?", "Edition details, source references, method, tool versions and a clear record of decisions.", "Another reader should be able to follow the evidence and procedure.", "Only a final conclusion.", "Unrecorded changes.", "A citation without source details."]
  ])
};

async function main() {
  let total = 0;
  const importSpecs = process.env.NOVA_SKIP_SUPPLEMENTAL_RELEASE === "true"
    ? courses.filter(spec => !spec.createIfMissing)
    : courses;
  for (const spec of importSpecs) {
    let course = await prisma.course.findUnique({ where: { slug: spec.slug }, include: { _count: { select: { enrollments: true } } } });
    if (!course && spec.createIfMissing) {
      course = await prisma.course.create({
        data: {
          slug: spec.slug,
          year: spec.year,
          discipline: spec.discipline || "Computer Science",
          title: spec.title || spec.slug,
          description: spec.description || "PROVISIONAL — external review pending. Supplemental Nova learning pathway.",
          published: !spec.createIfMissing,
          sourceManaged: true
        },
        include: { _count: { select: { enrollments: true } } }
      });
    }
    if (!course) throw new Error(`Missing seeded course: ${spec.slug}`);
    if (spec.createIfMissing && course.sourceManaged && (course._count?.enrollments ?? 0) === 0) {
      const expectedTitle = spec.title || spec.slug;
      const expectedDescription = spec.description || "Supplemental Nova learning pathway.";
      const desiredCoursePublished = spec.createIfMissing ? course.published : true;
      if (course.year !== spec.year || course.discipline !== (spec.discipline || "Computer Science") ||
          course.title !== expectedTitle || course.description !== expectedDescription || course.published !== desiredCoursePublished) {
        course = await prisma.course.update({
          where: { id: course.id },
          data: {
            year: spec.year,
            discipline: spec.discipline || "Computer Science",
            title: expectedTitle,
            description: expectedDescription,
            published: desiredCoursePublished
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
          data: { courseId: course.id, title: section.title, summary, body: section.body, position, published: !spec.createIfMissing, sourceManaged: true }
        });
        lessonId = createdLesson.id;
      } else if (canUpdateLesson && existingManaged) {
        const desiredLessonPublished = spec.createIfMissing ? existingManaged.published : true;
        if (existingManaged.title !== section.title || existingManaged.summary !== summary || existingManaged.body !== section.body || existingManaged.published !== desiredLessonPublished) {
          await prisma.lesson.update({
            where: { id: existingHeader.id },
            data: { title: section.title, summary, body: section.body, published: desiredLessonPublished }
          });
        }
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
          data: { courseId: course.id, lessonId, title, description, published: !spec.createIfMissing, passingScore: 80, sourceManaged: true }
        });
        lessonQuizId = createdQuiz.id;
      } else if (canUpdateQuiz && currentQuiz) {
        const desiredQuizPublished = spec.createIfMissing ? currentQuiz.published : true;
        if (currentQuiz.title !== title || currentQuiz.description !== description || currentQuiz.passingScore !== 80 || currentQuiz.published !== desiredQuizPublished) {
          await prisma.quiz.update({
            where: { id: currentQuiz.id },
            data: { title, description, passingScore: 80, published: desiredQuizPublished }
          });
        }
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
          data: { courseId: course.id, title: courseQuizTitle, description: courseQuizDescription, published: !spec.createIfMissing, passingScore: 80, sourceManaged: true },
          include: { _count: { select: { attempts: true } } }
        });
      } else if (courseQuiz.sourceManaged && courseQuiz._count.attempts === 0) {
        const desiredCourseQuizPublished = spec.createIfMissing ? courseQuiz.published : true;
        if (courseQuiz.title !== courseQuizTitle || courseQuiz.description !== courseQuizDescription || courseQuiz.passingScore !== 80 || courseQuiz.published !== desiredCourseQuizPublished) {
          courseQuiz = await prisma.quiz.update({
            where: { id: courseQuiz.id },
            data: { title: courseQuizTitle, description: courseQuizDescription, passingScore: 80, published: desiredCourseQuizPublished },
            include: { _count: { select: { attempts: true } } }
          });
        }
      }
      const questions = languageCourseQuestionBanks[spec.slug] || (spec.slug === "language-french-a1" ? [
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
      ]);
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
            published: !spec.createIfMissing,
            sourceManaged: true
          }
        });
      } else if (existingAssignment.sourceManaged && existingAssignment._count.submissions === 0) {
        const title = `${course.title} — Applied Learning Portfolio`;
        const instructions = spec.assignmentInstructions || existingAssignment.instructions;
        const desiredAssignmentPublished = spec.createIfMissing ? existingAssignment.published : true;
        if (existingAssignment.title !== title || existingAssignment.instructions !== instructions || existingAssignment.published !== desiredAssignmentPublished) {
          await prisma.assignment.update({
            where: { id: existingAssignment.id },
            data: { title, instructions, published: desiredAssignmentPublished }
          });
        }
      }
    }
    total += sections.length;
    console.log(`Imported ${sections.length} instructional sections for ${course.discipline} / ${course.title}.`);
  }
  // Publish supplemental pathways only after every course package is fully staged.
  // A single transaction makes each course, its 20 lessons, lesson checks,
  // course mastery quiz and assignment visible together; failed validation
  // leaves every supplemental record unpublished.
  const supplementalSpecs = importSpecs.filter(spec => spec.createIfMissing && spec.publishOnImport !== false);
  const supplementalSlugs = supplementalSpecs.map(spec => spec.slug);
  if (supplementalSlugs.length) {
    const releaseCourses = await prisma.course.findMany({
      where: { slug: { in: supplementalSlugs } },
      select: { id: true, slug: true, sourceManaged: true, published: true }
    });
    if (releaseCourses.length !== supplementalSlugs.length) {
      throw new Error(`Supplemental release blocked: expected ${supplementalSlugs.length} courses; found ${releaseCourses.length}.`);
    }
    // Preserve any course whose ownership has been explicitly transferred to an instructor.
    // Such a course is left exactly as-is; the importer publishes only repository-managed packages.
    const managedReleaseCourses = releaseCourses.filter(course => course.sourceManaged);
    const instructorOwnedCourses = releaseCourses.filter(course => !course.sourceManaged);
    const courseIds = managedReleaseCourses.map(course => course.id);
    const [releaseLessons, masteryQuizzes, releaseAssignments] = await Promise.all([
      prisma.lesson.findMany({
        where: { courseId: { in: courseIds }, sourceManaged: true },
        select: { id: true, courseId: true, quiz: { select: { id: true, questions: { select: { id: true } } } } }
      }),
      prisma.quiz.findMany({
        where: { courseId: { in: courseIds }, lessonId: null, sourceManaged: true },
        select: { id: true, courseId: true, questions: { select: { id: true } } }
      }),
      prisma.assignment.findMany({
        where: { courseId: { in: courseIds }, sourceManaged: true },
        select: { id: true, courseId: true }
      })
    ]);
    for (const course of managedReleaseCourses) {
      const lessonsForCourse = releaseLessons.filter(lesson => lesson.courseId === course.id);
      if (lessonsForCourse.length !== 20) {
        throw new Error(`Supplemental release blocked for ${course.slug}: expected 20 lessons; found ${lessonsForCourse.length}.`);
      }
      if (lessonsForCourse.some(lesson => !lesson.quiz || lesson.quiz.questions.length < 1)) {
        throw new Error(`Supplemental release blocked for ${course.slug}: every lesson must have a populated knowledge check.`);
      }
      const masteryQuiz = masteryQuizzes.find(quiz => quiz.courseId === course.id);
      if (!masteryQuiz || masteryQuiz.questions.length !== 6) {
        throw new Error(`Supplemental release blocked for ${course.slug}: the six-question course mastery check is incomplete.`);
      }
      if (!releaseAssignments.some(assignment => assignment.courseId === course.id)) {
        throw new Error(`Supplemental release blocked for ${course.slug}: the applied-learning assignment is missing.`);
      }
    }
    if (courseIds.length) {
      await prisma.$transaction(async tx => {
        await tx.course.updateMany({ where: { id: { in: courseIds }, sourceManaged: true }, data: { published: true } });
        await tx.lesson.updateMany({ where: { courseId: { in: courseIds }, sourceManaged: true }, data: { published: true } });
        await tx.quiz.updateMany({ where: { courseId: { in: courseIds }, sourceManaged: true }, data: { published: true } });
        await tx.assignment.updateMany({ where: { courseId: { in: courseIds }, sourceManaged: true }, data: { published: true } });
      });
    }
    console.log(`Atomically published ${managedReleaseCourses.length} source-managed provisional courses; preserved ${instructorOwnedCourses.length} instructor-owned course records.`);
  }
  console.log(`Curriculum import complete: ${total} detailed instructional sections across the CS pathway and additional disciplines.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
