import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const genericRemediation = "If you need preparation, revisit the preceding course lessons, worked examples and free course resources. Use accessible browser-based or offline alternatives where available and request instructor guidance. A paid tool or personal laptop is not an entry requirement for reviewing this material.";
const csRemediation = "Use the preceding year lessons and the Java, C, mathematics, algorithms, networking or systems readiness bridges identified in the programme map. Free study resources and device-independent alternatives must be offered; a readiness gap routes to remediation rather than exclusion.";

async function add(course, prerequisite, rationale, remediation, enforcedAtEnrollment = false) {
  if (!course || !prerequisite || course.id === prerequisite.id) return false;
  const data = { rationale, remediation, enforcedAtEnrollment };
  await prisma.coursePrerequisite.upsert({
    where: { courseId_prerequisiteCourseId: { courseId: course.id, prerequisiteCourseId: prerequisite.id } },
    create: { courseId: course.id, prerequisiteCourseId: prerequisite.id, ...data },
    update: data
  });
  return true;
}

async function main() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    select: { id: true, slug: true, year: true, discipline: true, title: true }
  });
  const byDisciplineYear = new Map(courses.filter(course => course.discipline !== "Language Learning Centre" && course.slug !== "cs-digital-forensics-foundation").map(course => [course.discipline + ":" + course.year, course]));
  const bySlug = new Map(courses.map(course => [course.slug, course]));
  let createdOrUpdated = 0;

  // Eight non-CS faculties: the previous year is a recommended, non-blocking foundation.
  for (const course of courses) {
    if (course.discipline === "Computer Science" || course.discipline === "Language Learning Centre" || course.year <= 1) continue;
    const prerequisite = byDisciplineYear.get(course.discipline + ":" + (course.year - 1));
    if (!prerequisite) continue;
    createdOrUpdated += Number(await add(
      course,
      prerequisite,
      "This year-level course builds cumulatively on the concepts, methods and practical skills taught in the preceding year of the same faculty.",
      genericRemediation,
      false
    ));
  }

  // CS Years 2–6 and the shared Year 7 research core form the common progression spine.
  for (const course of courses) {
    if (course.discipline !== "Computer Science" || course.year <= 1 || course.slug.startsWith("year-7-track-")) continue;
    const prerequisite = byDisciplineYear.get("Computer Science:" + (course.year - 1));
    if (!prerequisite) continue;
    const rationale = course.slug === "year-7-common-research-capstone"
      ? "The shared research and capstone core depends on the advanced systems, AI, security and software engineering foundations from Year 6."
      : "The programme is cumulative: this year builds on the preceding Computer Science and Software Engineering year.";
    createdOrUpdated += Number(await add(course, prerequisite, rationale, csRemediation, false));
  }

  // French follows a staged A1 → A2 → B1 → B2 → C1 → C2 progression.
  // The complete pathway is provisionally published under the owner release decision;
  // external validation remains pending and the prerequisite graph stays learner-visible.
  const frenchLevels = ["a1", "a2", "b1", "b2", "c1", "c2"];
  const frenchCourses = await prisma.course.findMany({
    where: { slug: { in: frenchLevels.map(level => "language-french-" + level) } },
    select: { id: true, slug: true, year: true, discipline: true, title: true }
  });
  const frenchBySlug = new Map(frenchCourses.map(course => [course.slug, course]));
  for (let index = 1; index < frenchLevels.length; index++) {
    const current = frenchBySlug.get("language-french-" + frenchLevels[index]);
    const previous = frenchBySlug.get("language-french-" + frenchLevels[index - 1]);
    createdOrUpdated += Number(await add(
      current,
      previous,
      "This CEFR-aligned internal French pathway builds on the communicative skills, grammar, vocabulary, listening, reading, speaking and writing outcomes of the preceding level.",
      "Complete the preceding French level or an educator-moderated placement assessment. Provide a no-cost diagnostic and remediation route; do not treat this internal pathway as an official CEFR certificate.",
      true
    ));
  }

  // Arabic MSA and Standard Mandarin each progress through six internal levels.
  // These edges are recommended, non-blocking guidance; placement and remediation remain available.
  const languageSequences = [
    {
      label: "Modern Standard Arabic",
      slugs: ["language-arabic-msa", "language-arabic-a2", "language-arabic-b1", "language-arabic-b2", "language-arabic-c1", "language-arabic-c2"]
    },
    {
      label: "Standard Mandarin",
      slugs: ["language-mandarin-beginner", "language-mandarin-a2", "language-mandarin-b1", "language-mandarin-b2", "language-mandarin-c1", "language-mandarin-c2"]
    }
  ];
  for (const sequence of languageSequences) {
    const sequenceCourses = await prisma.course.findMany({
      where: { slug: { in: sequence.slugs } },
      select: { id: true, slug: true, year: true, discipline: true, title: true }
    });
    const sequenceBySlug = new Map(sequenceCourses.map(course => [course.slug, course]));
    for (let index = 1; index < sequence.slugs.length; index++) {
      const current = sequenceBySlug.get(sequence.slugs[index]);
      const previous = sequenceBySlug.get(sequence.slugs[index - 1]);
      createdOrUpdated += Number(await add(
        current,
        previous,
        `This ${sequence.label} stage builds on the grammar, vocabulary, literacy, listening, speaking and writing outcomes of the preceding internal level.`,
        "Complete the preceding stage or use a no-cost educator-moderated placement and remediation route. MSA does not certify a spoken dialect; Mandarin internal levels do not claim HSK or CEFR equivalence.",
        false
      ));
    }
  }

  // Each Year 7 specialist studio builds on Year 6 and the shared 20-lesson core.
  const year6 = bySlug.get("year-6-advanced-systems-ai-security");
  const core = bySlug.get("year-7-common-research-capstone");
  for (const studio of courses.filter(course => course.slug.startsWith("year-7-track-"))) {
    createdOrUpdated += Number(await add(
      studio,
      year6,
      "The selected studio assumes the advanced Computer Science and Software Engineering foundations developed in Year 6.",
      "Review Year 6 systems, software, data, mathematics and security foundations. Use free readings, local/browser-based alternatives and instructor support to close gaps.",
      false
    ));
    createdOrUpdated += Number(await add(
      studio,
      core,
      "The common research, ethics, reproducibility and technical-defense core is mandatory before entry to a Year 7 specialist studio.",
      "Enrol in the shared Year 7 core, complete its 20 published lessons and pass each lesson mastery check. The core is free; request support if an assessment or accessible study route is unavailable.",
      true
    ));
  }

  const forensicCourse = await prisma.course.findFirst({
    where: { slug: "cs-digital-forensics-foundation" },
    select: { id: true, slug: true, year: true, discipline: true, title: true }
  });
  const year5ComputerScience = byDisciplineYear.get("Computer Science:5");
  createdOrUpdated += Number(await add(
    forensicCourse,
    year5ComputerScience,
    "This synthetic-data digital-forensics foundation builds on the canonical Year 5 Computer Science sequence.",
    "Complete the canonical Year 5 Computer Science foundation. All exercises in this course use synthetic training data; real-evidence intake remains disabled.",
    false
  ));

  const total = await prisma.coursePrerequisite.count();
  console.log("Course prerequisite graph synchronized: " + createdOrUpdated + " edges upserted; " + total + " total edges.");
  const minimumExpectedEdges = process.env.NOVA_SKIP_SUPPLEMENTAL_RELEASE === "true" ? 64 : 80;
  if (total < minimumExpectedEdges) {
    throw new Error("Expected at least " + minimumExpectedEdges + " prerequisite edges for the current release state; found " + total + ".");
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(async () => {
  await prisma.$disconnect();
});
