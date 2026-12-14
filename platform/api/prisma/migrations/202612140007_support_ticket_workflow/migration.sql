CREATE TYPE "SupportTicketStatus" AS ENUM ('OPEN', 'IN_PROGRESS', 'WAITING_FOR_LEARNER', 'RESOLVED', 'CLOSED');
CREATE TYPE "SupportTicketCategory" AS ENUM ('ACCOUNT', 'COURSE', 'ASSIGNMENT', 'UPLOAD', 'ACCESSIBILITY', 'ACADEMIC_ADVICE', 'TUTORING', 'TECHNICAL', 'COMPLAINT', 'SAFEGUARDING', 'OTHER');
CREATE TYPE "SupportTicketPriority" AS ENUM ('LOW', 'NORMAL', 'HIGH', 'URGENT');

CREATE TABLE "SupportTicket" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "assignedToId" TEXT,
  "category" "SupportTicketCategory" NOT NULL,
  "subject" TEXT NOT NULL,
  "status" "SupportTicketStatus" NOT NULL DEFAULT 'OPEN',
  "priority" "SupportTicketPriority" NOT NULL DEFAULT 'NORMAL',
  "resolvedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "SupportTicket_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "SupportTicketMessage" (
  "id" TEXT NOT NULL,
  "ticketId" TEXT NOT NULL,
  "authorId" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "isInternal" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SupportTicketMessage_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "SupportTicket_userId_createdAt_idx" ON "SupportTicket"("userId", "createdAt");
CREATE INDEX "SupportTicket_status_priority_updatedAt_idx" ON "SupportTicket"("status", "priority", "updatedAt");
CREATE INDEX "SupportTicket_assignedToId_status_idx" ON "SupportTicket"("assignedToId", "status");
CREATE INDEX "SupportTicketMessage_ticketId_createdAt_idx" ON "SupportTicketMessage"("ticketId", "createdAt");
CREATE INDEX "SupportTicketMessage_authorId_createdAt_idx" ON "SupportTicketMessage"("authorId", "createdAt");

ALTER TABLE "SupportTicket"
  ADD CONSTRAINT "SupportTicket_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SupportTicket"
  ADD CONSTRAINT "SupportTicket_assignedToId_fkey"
  FOREIGN KEY ("assignedToId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "SupportTicketMessage"
  ADD CONSTRAINT "SupportTicketMessage_ticketId_fkey"
  FOREIGN KEY ("ticketId") REFERENCES "SupportTicket"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SupportTicketMessage"
  ADD CONSTRAINT "SupportTicketMessage_authorId_fkey"
  FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Preserve earlier support requests that were stored as audit events.
INSERT INTO "SupportTicket"
  ("id", "userId", "category", "subject", "status", "priority", "createdAt", "updatedAt")
SELECT
  event."entityId",
  event."actorId",
  (event."metadata"->>'category')::"SupportTicketCategory",
  COALESCE(event."metadata"->>'subject', 'Legacy support request'),
  'OPEN'::"SupportTicketStatus",
  'NORMAL'::"SupportTicketPriority",
  event."createdAt",
  event."createdAt"
FROM "AuditEvent" event
WHERE event."action" = 'SUPPORT_REQUESTED'
  AND event."entity" = 'SupportRequest'
  AND event."actorId" IS NOT NULL
  AND event."entityId" IS NOT NULL
  AND COALESCE(event."metadata"->>'message', '') <> ''
  AND (event."metadata"->>'category') IN ('ACCOUNT', 'COURSE', 'ASSIGNMENT', 'UPLOAD', 'ACCESSIBILITY', 'OTHER')
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "SupportTicketMessage"
  ("id", "ticketId", "authorId", "body", "isInternal", "createdAt")
SELECT
  'legacy-support-message-' || md5(event."entityId"),
  event."entityId",
  event."actorId",
  event."metadata"->>'message',
  false,
  event."createdAt"
FROM "AuditEvent" event
JOIN "SupportTicket" ticket ON ticket."id" = event."entityId"
WHERE event."action" = 'SUPPORT_REQUESTED'
  AND event."entity" = 'SupportRequest'
  AND event."actorId" IS NOT NULL
  AND COALESCE(event."metadata"->>'message', '') <> ''
ON CONFLICT ("id") DO NOTHING;
