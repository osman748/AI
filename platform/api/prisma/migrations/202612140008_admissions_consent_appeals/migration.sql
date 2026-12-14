CREATE TYPE "AdmissionAppealStatus" AS ENUM ('PENDING', 'UPHELD', 'OVERTURNED');

ALTER TABLE "AdmissionApplication"
  ADD COLUMN "accessibilityRequest" TEXT,
  ADD COLUMN "eligibilityAcknowledgedAt" TIMESTAMP(3),
  ADD COLUMN "privacyAcknowledgedAt" TIMESTAMP(3),
  ADD COLUMN "privacyNoticeVersion" TEXT,
  ADD COLUMN "submissionNotificationSentAt" TIMESTAMP(3),
  ADD COLUMN "decisionNotificationSentAt" TIMESTAMP(3);

CREATE TABLE "AdmissionAppeal" (
  "id" TEXT NOT NULL,
  "applicationId" TEXT NOT NULL,
  "applicantId" TEXT NOT NULL,
  "grounds" TEXT NOT NULL,
  "status" "AdmissionAppealStatus" NOT NULL DEFAULT 'PENDING',
  "decisionNote" TEXT,
  "reviewedById" TEXT,
  "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "reviewedAt" TIMESTAMP(3),
  CONSTRAINT "AdmissionAppeal_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "AdmissionAppeal_applicationId_key" ON "AdmissionAppeal"("applicationId");
CREATE INDEX "AdmissionAppeal_applicantId_status_idx" ON "AdmissionAppeal"("applicantId", "status");
CREATE INDEX "AdmissionAppeal_status_submittedAt_idx" ON "AdmissionAppeal"("status", "submittedAt");

ALTER TABLE "AdmissionAppeal"
  ADD CONSTRAINT "AdmissionAppeal_applicationId_fkey"
  FOREIGN KEY ("applicationId") REFERENCES "AdmissionApplication"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AdmissionAppeal"
  ADD CONSTRAINT "AdmissionAppeal_applicantId_fkey"
  FOREIGN KEY ("applicantId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AdmissionAppeal"
  ADD CONSTRAINT "AdmissionAppeal_reviewedById_fkey"
  FOREIGN KEY ("reviewedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
