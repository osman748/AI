CREATE TYPE "SubmissionModerationStatus" AS ENUM (
    'NOT_REQUIRED',
    'PENDING',
    'APPROVED',
    'RETURNED'
);

ALTER TABLE "Assignment"
ADD COLUMN "requiresModeration" BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE "Submission"
ADD COLUMN "moderationStatus" "SubmissionModerationStatus" NOT NULL DEFAULT 'NOT_REQUIRED',
ADD COLUMN "moderatedById" TEXT,
ADD COLUMN "moderationFeedback" TEXT,
ADD COLUMN "moderatedAt" TIMESTAMP(3);

CREATE INDEX "Submission_moderationStatus_gradedAt_idx"
ON "Submission"("moderationStatus", "gradedAt");

ALTER TABLE "Submission"
ADD CONSTRAINT "Submission_moderatedById_fkey"
FOREIGN KEY ("moderatedById") REFERENCES "User"("id")
ON DELETE SET NULL ON UPDATE CASCADE;
