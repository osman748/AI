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

