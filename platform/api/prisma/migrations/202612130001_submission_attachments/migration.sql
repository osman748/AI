ALTER TABLE "Submission"
  ADD COLUMN "attachmentIds" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

ALTER TABLE "FileAsset"
  ADD COLUMN "uploadedAt" TIMESTAMP(3);
