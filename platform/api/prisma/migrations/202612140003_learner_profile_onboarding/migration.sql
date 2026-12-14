CREATE TABLE "LearnerProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "intendedFaculty" TEXT,
    "learningGoal" TEXT,
    "experienceLevel" TEXT,
    "weeklyStudyHours" INTEGER,
    "preferredLearningStyle" TEXT,
    "timezone" TEXT,
    "completedAt" TIMESTAMP(3),
    "skippedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "LearnerProfile_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "LearnerProfile_userId_key" ON "LearnerProfile"("userId");
CREATE INDEX "LearnerProfile_completedAt_idx" ON "LearnerProfile"("completedAt");

ALTER TABLE "LearnerProfile"
ADD CONSTRAINT "LearnerProfile_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
