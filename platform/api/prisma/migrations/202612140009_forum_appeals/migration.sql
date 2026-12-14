CREATE TYPE "ForumAppealStatus" AS ENUM ('PENDING', 'UPHELD', 'OVERTURNED');
CREATE TYPE "ForumAppealTargetType" AS ENUM ('THREAD', 'REPLY');

CREATE TABLE "ForumAppeal" (
  "id" TEXT NOT NULL,
  "appellantId" TEXT NOT NULL,
  "reviewerId" TEXT,
  "targetType" "ForumAppealTargetType" NOT NULL,
  "threadId" TEXT,
  "replyId" TEXT,
  "grounds" TEXT NOT NULL,
  "status" "ForumAppealStatus" NOT NULL DEFAULT 'PENDING',
  "decisionNote" TEXT,
  "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "reviewedAt" TIMESTAMP(3),
  CONSTRAINT "ForumAppeal_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ForumAppeal_threadId_key" ON "ForumAppeal"("threadId");
CREATE UNIQUE INDEX "ForumAppeal_replyId_key" ON "ForumAppeal"("replyId");
CREATE INDEX "ForumAppeal_appellantId_status_idx" ON "ForumAppeal"("appellantId", "status");
CREATE INDEX "ForumAppeal_status_submittedAt_idx" ON "ForumAppeal"("status", "submittedAt");

ALTER TABLE "ForumAppeal"
  ADD CONSTRAINT "ForumAppeal_appellantId_fkey"
  FOREIGN KEY ("appellantId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ForumAppeal"
  ADD CONSTRAINT "ForumAppeal_reviewerId_fkey"
  FOREIGN KEY ("reviewerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "ForumAppeal"
  ADD CONSTRAINT "ForumAppeal_threadId_fkey"
  FOREIGN KEY ("threadId") REFERENCES "ForumThread"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ForumAppeal"
  ADD CONSTRAINT "ForumAppeal_replyId_fkey"
  FOREIGN KEY ("replyId") REFERENCES "ForumReply"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ForumAppeal"
  ADD CONSTRAINT "ForumAppeal_exactly_one_target_check"
  CHECK (("threadId" IS NOT NULL AND "replyId" IS NULL AND "targetType" = 'THREAD')
      OR ("threadId" IS NULL AND "replyId" IS NOT NULL AND "targetType" = 'REPLY'));
