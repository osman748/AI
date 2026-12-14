CREATE TYPE "AdmissionStatus" AS ENUM ('SUBMITTED', 'REVIEWING', 'ACCEPTED', 'DECLINED', 'WITHDRAWN');

CREATE TABLE "AdmissionApplication" (
  "id" TEXT NOT NULL,
  "applicantId" TEXT NOT NULL,
  "discipline" TEXT NOT NULL,
  "personalStatement" TEXT NOT NULL,
  "priorLearning" TEXT,
  "status" "AdmissionStatus" NOT NULL DEFAULT 'SUBMITTED',
  "adminNotes" TEXT,
  "reviewedById" TEXT,
  "reviewedAt" TIMESTAMP(3),
  "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "AdmissionApplication_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "AdmissionApplication_applicantId_status_idx" ON "AdmissionApplication"("applicantId", "status");
CREATE INDEX "AdmissionApplication_discipline_status_submittedAt_idx" ON "AdmissionApplication"("discipline", "status", "submittedAt");

ALTER TABLE "AdmissionApplication" ADD CONSTRAINT "AdmissionApplication_applicantId_fkey"
  FOREIGN KEY ("applicantId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AdmissionApplication" ADD CONSTRAINT "AdmissionApplication_reviewedById_fkey"
  FOREIGN KEY ("reviewedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
