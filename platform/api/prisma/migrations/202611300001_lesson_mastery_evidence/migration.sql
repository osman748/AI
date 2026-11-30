CREATE TYPE "LessonEvidenceStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

ALTER TABLE "Lesson"
  ADD COLUMN "masteryThreshold" INTEGER NOT NULL DEFAULT 80,
  ADD COLUMN "requiresPracticalEvidence" BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE "Quiz"
  ADD COLUMN "lessonId" TEXT,
  ADD COLUMN "passingScore" INTEGER NOT NULL DEFAULT 80;

CREATE UNIQUE INDEX "Quiz_lessonId_key" ON "Quiz"("lessonId");

CREATE TABLE "LessonEvidence" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "lessonId" TEXT NOT NULL,
  "kind" TEXT NOT NULL,
  "description" VARCHAR(2000) NOT NULL,
  "artifactUrl" TEXT,
  "artifactText" TEXT,
  "status" "LessonEvidenceStatus" NOT NULL DEFAULT 'PENDING',
  "feedback" VARCHAR(5000),
  "reviewedById" TEXT,
  "reviewedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "LessonEvidence_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LessonMastery" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "lessonId" TEXT NOT NULL,
  "assessmentScore" INTEGER NOT NULL,
  "passingScore" INTEGER NOT NULL,
  "demonstratedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "LessonMastery_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "LessonMastery_userId_lessonId_key" ON "LessonMastery"("userId", "lessonId");
CREATE INDEX "LessonMastery_userId_demonstratedAt_idx" ON "LessonMastery"("userId", "demonstratedAt");
CREATE INDEX "LessonEvidence_userId_lessonId_status_idx" ON "LessonEvidence"("userId", "lessonId", "status");
CREATE INDEX "LessonEvidence_status_createdAt_idx" ON "LessonEvidence"("status", "createdAt");

ALTER TABLE "LessonEvidence" ADD CONSTRAINT "LessonEvidence_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonEvidence" ADD CONSTRAINT "LessonEvidence_reviewerId_fkey"
  FOREIGN KEY ("reviewedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "LessonEvidence" ADD CONSTRAINT "LessonEvidence_lessonId_fkey"
  FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonMastery" ADD CONSTRAINT "LessonMastery_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonMastery" ADD CONSTRAINT "LessonMastery_lessonId_fkey"
  FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
