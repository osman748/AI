ALTER TABLE "Lesson"
  ADD COLUMN "masteryThreshold" INTEGER NOT NULL DEFAULT 80,
  ADD COLUMN "requiresPracticalEvidence" BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE "Quiz"
  ADD COLUMN "lessonId" TEXT,
  ADD COLUMN "passingScore" INTEGER NOT NULL DEFAULT 80;

CREATE UNIQUE INDEX "Quiz_lessonId_key" ON "Quiz"("lessonId");
ALTER TABLE "Quiz" ADD CONSTRAINT "Quiz_lessonId_fkey"
  FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE SET NULL ON UPDATE CASCADE;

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

ALTER TABLE "LessonMastery" ADD CONSTRAINT "LessonMastery_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonMastery" ADD CONSTRAINT "LessonMastery_lessonId_fkey"
  FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Certificate" ADD COLUMN "revokedAt" TIMESTAMP(3);
