CREATE TYPE "LessonEvidenceStatus" AS ENUM ('SUBMITTED', 'REVIEWED', 'ACCEPTED', 'RETURNED');
CREATE TYPE "LessonEvidenceKind" AS ENUM ('REFLECTION', 'PRACTICAL', 'PROOF');

CREATE TABLE "LessonEvidence" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "lessonId" TEXT NOT NULL,
  "kind" "LessonEvidenceKind" NOT NULL,
  "content" TEXT NOT NULL,
  "status" "LessonEvidenceStatus" NOT NULL DEFAULT 'SUBMITTED',
  "feedback" TEXT,
  "score" DOUBLE PRECISION,
  "reviewedById" TEXT,
  "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "reviewedAt" TIMESTAMP(3),
  CONSTRAINT "LessonEvidence_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "LessonEvidence_userId_submittedAt_idx" ON "LessonEvidence"("userId", "submittedAt");
CREATE INDEX "LessonEvidence_lessonId_status_idx" ON "LessonEvidence"("lessonId", "status");

ALTER TABLE "LessonEvidence" ADD CONSTRAINT "LessonEvidence_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonEvidence" ADD CONSTRAINT "LessonEvidence_lessonId_fkey"
  FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonEvidence" ADD CONSTRAINT "LessonEvidence_reviewedById_fkey"
  FOREIGN KEY ("reviewedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
