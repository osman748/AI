CREATE TABLE "CourseResource" (
  "id" TEXT NOT NULL,
  "courseId" TEXT NOT NULL,
  "createdById" TEXT,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "url" TEXT NOT NULL,
  "kind" TEXT NOT NULL DEFAULT 'Study resource',
  "access" TEXT NOT NULL DEFAULT 'Open access',
  "note" TEXT NOT NULL DEFAULT '',
  "published" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "CourseResource_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CourseResource_courseId_published_createdAt_idx"
  ON "CourseResource"("courseId", "published", "createdAt");
CREATE INDEX "CourseResource_createdById_createdAt_idx"
  ON "CourseResource"("createdById", "createdAt");

ALTER TABLE "CourseResource"
  ADD CONSTRAINT "CourseResource_courseId_fkey"
  FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CourseResource"
  ADD CONSTRAINT "CourseResource_createdById_fkey"
  FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
