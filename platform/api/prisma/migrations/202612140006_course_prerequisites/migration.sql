CREATE TABLE "CoursePrerequisite" (
  "id" TEXT NOT NULL,
  "courseId" TEXT NOT NULL,
  "prerequisiteCourseId" TEXT NOT NULL,
  "rationale" TEXT NOT NULL,
  "remediation" TEXT NOT NULL,
  "enforcedAtEnrollment" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "CoursePrerequisite_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CoursePrerequisite_courseId_prerequisiteCourseId_key"
  ON "CoursePrerequisite"("courseId", "prerequisiteCourseId");
CREATE INDEX "CoursePrerequisite_courseId_idx" ON "CoursePrerequisite"("courseId");
CREATE INDEX "CoursePrerequisite_prerequisiteCourseId_idx" ON "CoursePrerequisite"("prerequisiteCourseId");

ALTER TABLE "CoursePrerequisite"
  ADD CONSTRAINT "CoursePrerequisite_courseId_fkey"
  FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CoursePrerequisite"
  ADD CONSTRAINT "CoursePrerequisite_prerequisiteCourseId_fkey"
  FOREIGN KEY ("prerequisiteCourseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Establish a soft progression spine for every published faculty: each year builds on
-- the immediately preceding year. These recommendations never block enrolment.
INSERT INTO "CoursePrerequisite"
  ("id", "courseId", "prerequisiteCourseId", "rationale", "remediation", "enforcedAtEnrollment")
SELECT
  'prereq-' || md5(course.id || ':' || prior.id),
  course.id,
  prior.id,
  CASE
    WHEN course.slug = 'year-7-common-research-capstone'
      THEN 'The research and capstone core assumes the systems, programming, mathematical and research foundations developed in Computer Science Year 6.'
    WHEN course.slug LIKE 'year-7-track-%'
      THEN 'Specialist study builds on the advanced disciplinary foundations developed in the preceding year.'
    ELSE 'This year-level course builds cumulatively on the concepts, methods and practical skills taught in the preceding year of the same faculty.'
  END,
  'If you need preparation, revisit the preceding course lessons, worked examples and free course resources. You may use accessible browser-based or offline alternatives where available and request instructor guidance. A paid tool or personal laptop is not an entry requirement for reviewing this material.',
  false
FROM "Course" course
JOIN "Course" prior
  ON prior.discipline = course.discipline
 AND prior.year = course.year - 1
WHERE course.published = true
  AND prior.published = true
  AND course.discipline <> 'Computer Science';

-- Computer Science uses explicit year-level records and a shared Year 7 core.
INSERT INTO "CoursePrerequisite"
  ("id", "courseId", "prerequisiteCourseId", "rationale", "remediation", "enforcedAtEnrollment")
SELECT
  'prereq-' || md5(course.id || ':' || prior.id),
  course.id,
  prior.id,
  CASE
    WHEN course.slug = 'year-7-common-research-capstone'
      THEN 'The shared research and capstone core depends on the advanced systems, AI, security and software engineering foundations from Year 6.'
    ELSE 'The programme is cumulative: this year builds on the preceding Computer Science and Software Engineering year.'
  END,
  'Use the preceding year lessons and the Java, C, mathematics, algorithms, networking or systems readiness bridges identified in the programme map. Free study resources and device-independent alternatives must be offered; a readiness gap routes to remediation rather than exclusion.',
  false
FROM "Course" course
JOIN "Course" prior
  ON prior.discipline = 'Computer Science'
 AND prior.year = course.year - 1
WHERE course.discipline = 'Computer Science'
  AND course.published = true
  AND prior.published = true
  AND course.slug NOT LIKE 'year-7-track-%';

-- Specialist studios require both the Year 6 foundation and successful completion
-- of the 20-lesson shared Year 7 core. The latter mirrors the existing API enrolment gate.
INSERT INTO "CoursePrerequisite"
  ("id", "courseId", "prerequisiteCourseId", "rationale", "remediation", "enforcedAtEnrollment")
SELECT
  'prereq-' || md5(studio.id || ':' || prerequisite.id),
  studio.id,
  prerequisite.id,
  CASE
    WHEN prerequisite.slug = 'year-7-common-research-capstone'
      THEN 'The common research, ethics, reproducibility and technical-defense core is mandatory before entry to a Year 7 specialist studio.'
    ELSE 'The selected studio assumes the advanced Computer Science and Software Engineering foundations developed in Year 6.'
  END,
  CASE
    WHEN prerequisite.slug = 'year-7-common-research-capstone'
      THEN 'Enrol in the shared Year 7 core, complete its 20 published lessons and pass each lesson mastery check. The core is free; request support if an assessment or accessible study route is unavailable.'
    ELSE 'Review Year 6 systems, software, data, mathematics and security foundations. Use free readings, local/browser-based alternatives and instructor support to close gaps.'
  END,
  prerequisite.slug = 'year-7-common-research-capstone'
FROM "Course" studio
JOIN "Course" prerequisite
  ON prerequisite.slug IN ('year-6-advanced-systems-ai-security', 'year-7-common-research-capstone')
WHERE studio.slug LIKE 'year-7-track-%'
  AND studio.published = true
  AND prerequisite.published = true
ON CONFLICT ("courseId", "prerequisiteCourseId") DO NOTHING;
