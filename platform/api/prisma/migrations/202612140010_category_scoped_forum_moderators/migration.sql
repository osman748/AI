CREATE TABLE "ForumModerator" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "categoryId" TEXT NOT NULL,
  "grantedById" TEXT NOT NULL,
  "reason" TEXT NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "revokedAt" TIMESTAMP(3),
  CONSTRAINT "ForumModerator_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ForumModerator_userId_categoryId_key" ON "ForumModerator"("userId", "categoryId");
CREATE INDEX "ForumModerator_categoryId_active_idx" ON "ForumModerator"("categoryId", "active");
CREATE INDEX "ForumModerator_userId_active_idx" ON "ForumModerator"("userId", "active");

ALTER TABLE "ForumModerator"
  ADD CONSTRAINT "ForumModerator_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ForumModerator"
  ADD CONSTRAINT "ForumModerator_categoryId_fkey"
  FOREIGN KEY ("categoryId") REFERENCES "ForumCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ForumModerator"
  ADD CONSTRAINT "ForumModerator_grantedById_fkey"
  FOREIGN KEY ("grantedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
