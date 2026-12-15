import "dotenv/config";
import { createHash, randomUUID } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { DeleteObjectCommand, GetObjectCommand, HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { Prisma, UserRole, CitationAssessment } from "@prisma/client";
import { prisma } from "./db.js";
import { authenticate, allowRoles } from "./middleware.js";
import { captureSentryException, createDistributedRateLimiter, createUpstashJsonCache } from "./production-integrations.js";
import type { AuthRequest } from "./types.js";

const storageBucket = process.env.NOVA_STORAGE_BUCKET || "nova-se";
const s3 = new S3Client({
  endpoint: process.env.AWS_ENDPOINT_URL_S3,
  region: process.env.AWS_REGION || "us-east-2",
  forcePathStyle: true,
  credentials: process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
    ? { accessKeyId: process.env.AWS_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY }
    : undefined
});

let privateStorageVerified = false;

async function verifyPrivateStorage() {
  const configured = Boolean(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY && process.env.AWS_ENDPOINT_URL_S3 && process.env.NOVA_STORAGE_BUCKET);
  if (!configured) return false;
  const objectKey = "health-check/" + randomUUID() + ".txt";
  const expected = Buffer.from("Nova private object storage verification");
  let uploaded = false;
  try {
    await s3.send(new PutObjectCommand({ Bucket: storageBucket, Key: objectKey, Body: expected, ContentType: "text/plain" }));
    uploaded = true;
    const head = await s3.send(new HeadObjectCommand({ Bucket: storageBucket, Key: objectKey }));
    if (head.ContentLength !== expected.length) throw new Error("Storage HEAD check returned an unexpected object size.");
    const get = await s3.send(new GetObjectCommand({ Bucket: storageBucket, Key: objectKey }));
    const actual = Buffer.from(await get.Body?.transformToByteArray() ?? []);
    if (!actual.equals(expected)) throw new Error("Storage read-back content did not match.");
    await s3.send(new DeleteObjectCommand({ Bucket: storageBucket, Key: objectKey }));
    uploaded = false;
    privateStorageVerified = true;
    console.log("Private object storage verification passed (write, head, read, delete).");
    return true;
  } catch (error) {
    privateStorageVerified = false;
    const detail = error as { name?: string; message?: string; Code?: string; $metadata?: { httpStatusCode?: number; requestId?: string } };
    console.error("Private object storage verification failed:", {
      name: detail.name || "unknown",
      code: detail.Code || detail.name || "unknown",
      status: detail.$metadata?.httpStatusCode || null,
      requestId: detail.$metadata?.requestId || null,
      message: detail.message || "unknown error"
    });
    return false;
  } finally {
    if (uploaded) {
      try { await s3.send(new DeleteObjectCommand({ Bucket: storageBucket, Key: objectKey })); }
      catch { console.error("Private storage health-check cleanup failed."); }
    }
  }
}

const app = express();
const port = Number(process.env.PORT || 4000);
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:5173").split(",").map(s => s.trim());
app.disable("x-powered-by");
if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: (origin, cb) => !origin || allowedOrigins.includes(origin) ? cb(null, true) : cb(new Error("Origin not allowed")) }));
app.use(express.json({ limit: "1mb" }));
app.use("/api/auth", createDistributedRateLimiter({ prefix: "nova:auth", windowMs: 15 * 60 * 1000, limit: Number(process.env.AUTH_RATE_LIMIT_MAX || 12), url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN, fallback: rateLimit({ windowMs: 15 * 60 * 1000, limit: Number(process.env.AUTH_RATE_LIMIT_MAX || 12), standardHeaders: true, legacyHeaders: false }) }));

const asyncRoute = (fn: (req: AuthRequest, res: express.Response) => Promise<unknown>): express.RequestHandler =>
  (req, res, next) => { void Promise.resolve(fn(req as AuthRequest, res)).catch(next); };
const registerSchema = z.object({ name: z.string().trim().min(2).max(80), email: z.string().trim().email().max(254), password: z.string().min(12).max(128) });
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1).max(128) });
const safeUser = (u: { id: string; name: string; email: string; role: UserRole }) => ({ id: u.id, name: u.name, email: u.email, role: u.role });

async function refreshLessonMastery(userId: string, lessonId: string) {
  const revoke = async () => {
    await prisma.lessonMastery.deleteMany({ where: { userId, lessonId } });
    return null;
  };
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    select: { id: true, masteryThreshold: true, requiresPracticalEvidence: true, quiz: { select: { id: true, passingScore: true, published: true } } }
  });
  if (!lesson?.quiz?.published) return revoke();
  const quiz = lesson.quiz;
  const best = await prisma.quizAttempt.findFirst({
    where: { userId, quizId: quiz.id },
    orderBy: [{ score: "desc" }, { submittedAt: "desc" }]
  });
  if (!best || best.totalPoints <= 0) return revoke();
  const scorePercent = Math.floor((best.score / best.totalPoints) * 100);
  const threshold = Math.max(lesson.masteryThreshold, quiz.passingScore);
  if (scorePercent < threshold) return revoke();
  if (lesson.requiresPracticalEvidence) {
    const approved = await prisma.lessonEvidence.findFirst({
      where: { userId, lessonId, status: "ACCEPTED", kind: { in: ["PRACTICAL", "PROOF"] } },
      select: { id: true }
    });
    if (!approved) return revoke();
  }
  return prisma.lessonMastery.upsert({
    where: { userId_lessonId: { userId, lessonId } },
    create: { userId, lessonId, assessmentScore: scorePercent, passingScore: threshold },
    update: { assessmentScore: scorePercent, passingScore: threshold }
  });
}
function issueToken(user: { id: string; name: string; email: string; role: UserRole; sessionVersion?: number }) {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("Set JWT_SECRET to a random value of at least 32 characters.");
  return jwt.sign({ ...safeUser(user), sessionVersion: user.sessionVersion ?? 0 }, secret, { expiresIn: (process.env.JWT_EXPIRES_IN || "12h") as jwt.SignOptions["expiresIn"] });
}
async function audit(req: AuthRequest, action: string, entity: string, entityId?: string, metadata?: Prisma.InputJsonValue) {
  await prisma.auditEvent.create({ data: { actorId: req.user?.id, action, entity, entityId, metadata, ipAddress: req.ip ?? null } });
}

async function canManageCourse(user: AuthRequest["user"], courseId: string) {
  if (!user) return false;
  if (user.role === "ADMIN") return true;
  if (user.role !== "INSTRUCTOR") return false;
  return Boolean(await prisma.courseInstructor.findUnique({ where: { courseId_instructorId: { courseId, instructorId: user.id } }, select: { id: true } }));
}
async function requireCourseManagement(req: AuthRequest, res: express.Response, courseId: string) {
  if (await canManageCourse(req.user, courseId)) return true;
  res.status(403).json({ error: "You are not assigned to teach this programme." });
  return false;
}

const novaEmailFrom = () => {
  const configured = process.env.EMAIL_FROM?.trim();
  if (!configured) return "";
  const address = configured.match(/<([^<>]+)>/)?.[1]?.trim() || configured;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return "";
  return "Nova Learning <" + address + ">";
};
const googleMailBridgeConfigured = () => Boolean(process.env.GOOGLE_APPS_SCRIPT_MAIL_URL && process.env.GOOGLE_APPS_SCRIPT_SHARED_SECRET && process.env.FRONTEND_ORIGIN);
const resendConfigured = () => Boolean(process.env.RESEND_API_KEY && novaEmailFrom() && process.env.FRONTEND_ORIGIN);
const emailConfigured = () => googleMailBridgeConfigured() || resendConfigured();
const apiPublicUrl = () => (process.env.API_PUBLIC_URL || "https://nova-api-nnq6.onrender.com").replace(/\/$/, "");
const frontendPublicUrl = () => (process.env.FRONTEND_ORIGIN || "https://nova-web-qqwc.onrender.com").split(",")[0].trim().replace(/\/$/, "");
const hashAuthToken = (token: string) => createHash("sha256").update(token).digest("hex");
const escapeEmailHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
async function sendNovaEmail(to: string, subject: string, html: string, textBody: string) {
  if (!emailConfigured()) throw new Error("Email delivery is not configured. Configure the Nova Google mail bridge or Resend.");
  if (googleMailBridgeConfigured()) {
    const bridgeUrl = process.env.GOOGLE_APPS_SCRIPT_MAIL_URL || "";
    const bridgeSecret = process.env.GOOGLE_APPS_SCRIPT_SHARED_SECRET || "";
    const response = await fetch(bridgeUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + bridgeSecret },
      body: JSON.stringify({ secret: bridgeSecret, to, subject, html, text: textBody })
    });
    if (!response.ok) throw new Error("Google mail bridge rejected the message (HTTP " + response.status + ").");
    const result = JSON.parse(await response.text());
    if (result.ok !== true) throw new Error("Google mail bridge did not confirm delivery acceptance.");
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ from: novaEmailFrom(), to: [to], subject, html, text: textBody })
  });
  if (!response.ok) throw new Error("Email provider rejected the message (HTTP " + response.status + ").");
}
async function deliverAuthEmail(to: string, subject: string, link: string, action: string) {
  const html = '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto"><h2>Nova account security</h2><p>Use the link below to ' + escapeEmailHtml(action) + '. It expires automatically and can be used only once.</p><p><a href="' + escapeEmailHtml(link) + '">Continue to Nova</a></p><p>If you did not request this, ignore this email.</p></div>';
  await sendNovaEmail(to, subject, html, "Use this link to " + action + ": " + link + "\\n\\nIf you did not request this, ignore this email.");
}
async function createAuthToken(userId: string, type: "EMAIL_VERIFICATION" | "PASSWORD_RESET", ttlMs: number) {
  const token = randomUUID() + randomUUID();
  await prisma.authToken.create({ data: { userId, type, tokenHash: hashAuthToken(token), expiresAt: new Date(Date.now() + ttlMs) } });
  return token;
}

const apiRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
app.get("/api/openapi.json", (_req, res) => res.sendFile(resolve(apiRoot, "openapi.json")));
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "nova-api" }));
app.get("/api/health/ready", asyncRoute(async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  return res.json({ status: "ready", database: "connected", features: { privateStorageConfigured: Boolean(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY && process.env.AWS_ENDPOINT_URL_S3 && process.env.NOVA_STORAGE_BUCKET), privateStorageVerified, emailConfigured: emailConfigured(), supportForwardingConfigured: Boolean(emailConfigured() && process.env.NOVA_SUPPORT_EMAIL), distributedRateLimitingConfigured: Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN), errorMonitoringConfigured: Boolean(process.env.SENTRY_DSN), sharedCatalogueCacheConfigured: Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) } });
}));

const distributedLimiter = (prefix: string, windowMs: number, limit: number) => createDistributedRateLimiter({ prefix, windowMs, limit, url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN, fallback: rateLimit({ windowMs, limit, standardHeaders: true, legacyHeaders: false }) });
const researchLimiter = distributedLimiter("nova:research", 60 * 1000, 20);
const supportLimiter = distributedLimiter("nova:support", 60 * 60 * 1000, 5);
const supportMessageLimiter = distributedLimiter("nova:support-message", 60 * 60 * 1000, 20);
app.get("/api/research/search", researchLimiter, asyncRoute(async (req, res) => {
  const parsed = z.object({ q: z.string().trim().min(2).max(300), source: z.enum(["both", "crossref", "semantic"]).default("both") }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Provide a search query between 2 and 300 characters." });
  const { q, source } = parsed.data;
  const jobs: Promise<{ provider: string; items: unknown[] }>[] = [];
  if (source !== "semantic") jobs.push(fetch("https://api.crossref.org/works?query=" + encodeURIComponent(q) + "&rows=8", { headers: { "User-Agent": "NovaLearningPlatform/0.1 (scholarly discovery)" } }).then(async r => {
    if (!r.ok) throw new Error("Crossref HTTP " + r.status);
    const j = await r.json() as any;
    return { provider: "Crossref", items: (j.message?.items || []).map((x: any) => ({ id: "cr:" + (x.DOI || x.URL), provider: "Crossref", title: x.title?.[0] || "Untitled", authors: (x.author || []).slice(0, 5).map((a: any) => [a.given, a.family].filter(Boolean).join(" ")).join(", "), year: x.published?.["date-parts"]?.[0]?.[0] || x.created?.["date-parts"]?.[0]?.[0] || null, doi: x.DOI || null, url: x.URL || null, abstract: (x.abstract || "").replace(/<[^>]*>/g, " ").slice(0, 700), citations: x["is-referenced-by-count"] ?? null, pdf: null })) };
  }));
  if (source !== "crossref") jobs.push(fetch("https://api.semanticscholar.org/graph/v1/paper/search?query=" + encodeURIComponent(q) + "&limit=8&fields=title,year,authors,abstract,url,externalIds,citationCount,openAccessPdf", { headers: process.env.SEMANTIC_SCHOLAR_API_KEY ? { "x-api-key": process.env.SEMANTIC_SCHOLAR_API_KEY } : {} }).then(async r => {
    if (!r.ok) throw new Error("Semantic Scholar HTTP " + r.status);
    const j = await r.json() as any;
    return { provider: "Semantic Scholar", items: (j.data || []).map((x: any) => ({ id: "s2:" + x.paperId, provider: "Semantic Scholar", title: x.title || "Untitled", authors: (x.authors || []).slice(0, 5).map((a: any) => a.name).join(", "), year: x.year || null, doi: x.externalIds?.DOI || null, url: x.url || null, abstract: (x.abstract || "").slice(0, 700), citations: x.citationCount ?? null, pdf: x.openAccessPdf?.url || null })) };
  }));
  const settled = await Promise.allSettled(jobs);
  const successful = settled.filter((x): x is PromiseFulfilledResult<{ provider: string; items: unknown[] }> => x.status === "fulfilled");
  const failed = settled.filter((x): x is PromiseRejectedResult => x.status === "rejected");
  const items = successful.flatMap(x => x.value.items);
  if (!items.length) return res.status(502).json({ error: "Scholarly providers are temporarily unavailable.", providers: failed.map(x => String(x.reason)) });
  return res.json({ items, providers: successful.map(x => x.value.provider), warnings: failed.map(x => String(x.reason)) });
}));

app.post("/api/auth/register", asyncRoute(async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid registration details.", details: parsed.error.flatten() });
  const requireVerification = process.env.REQUIRE_EMAIL_VERIFICATION === "1";
  if (requireVerification && !emailConfigured()) return res.status(503).json({ error: "Email verification is enabled but email delivery is not configured. Contact the Nova administrator." });
  const email = parsed.data.email.toLowerCase();
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return res.status(409).json({ error: "An account with this email already exists." });
  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const user = await prisma.user.create({ data: { name: parsed.data.name, email, passwordHash, role: "LEARNER", emailVerifiedAt: requireVerification ? null : new Date() } });
  await prisma.auditEvent.create({ data: { actorId: user.id, action: "REGISTER", entity: "User", entityId: user.id, ipAddress: req.ip } });
  if (requireVerification) {
    const token = await createAuthToken(user.id, "EMAIL_VERIFICATION", 24 * 60 * 60 * 1000);
    const link = `${apiPublicUrl()}/api/auth/verify-email?token=${encodeURIComponent(token)}`;
    await deliverAuthEmail(email, "Verify your Nova account", link, "verify your email address");
    return res.status(201).json({ user: safeUser(user), verificationRequired: true });
  }
  return res.status(201).json({ user: safeUser(user), token: issueToken(user) });
}));

app.post("/api/auth/login", asyncRoute(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Enter a valid email and password." });
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) return res.status(401).json({ error: "Email or password is incorrect." });
  if (process.env.REQUIRE_EMAIL_VERIFICATION === "1" && !user.emailVerifiedAt) return res.status(403).json({ error: "Verify your email address before signing in." });
  return res.json({ user: safeUser(user), token: issueToken(user) });
}));

app.get("/api/auth/verify-email", asyncRoute(async (req, res) => {
  const parsed = z.object({ token: z.string().min(20).max(200) }).safeParse(req.query);
  if (!parsed.success) return res.status(400).send("Invalid verification link.");
  const record = await prisma.authToken.findUnique({ where: { tokenHash: hashAuthToken(parsed.data.token) } });
  if (!record || record.type !== "EMAIL_VERIFICATION" || record.usedAt || record.expiresAt <= new Date()) return res.status(400).send("This verification link is invalid or has expired. Request a new one from Nova.");
  const now = new Date();
  const consumed = await prisma.$transaction(async tx => {
    const claimed = await tx.authToken.updateMany({
      where: { id: record.id, type: "EMAIL_VERIFICATION", usedAt: null, expiresAt: { gt: now } },
      data: { usedAt: now }
    });
    if (claimed.count !== 1) return false;
    await tx.user.update({ where: { id: record.userId }, data: { emailVerifiedAt: now } });
    return true;
  });
  if (!consumed) return res.status(400).send("This verification link is invalid or has expired. Request a new one from Nova.");
  return res.status(200).type("html").send("<!doctype html><html><head><meta charset=\"utf-8\"><title>Nova email verified</title></head><body style=\"font-family:Arial,sans-serif;max-width:560px;margin:4rem auto;padding:1rem\"><h1>Email verified</h1><p>Your Nova email address has been verified. You can now return to Nova and sign in.</p><a href=\"" + frontendPublicUrl() + "\">Open Nova</a></body></html>");
}));

app.post("/api/auth/resend-verification", asyncRoute(async (req, res) => {
  const parsed = z.object({ email: z.string().trim().email().max(254) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Enter a valid email address." });
  if (!emailConfigured()) return res.status(503).json({ error: "Email delivery is not configured. Contact the Nova administrator." });
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (user && !user.emailVerifiedAt) {
    const token = await createAuthToken(user.id, "EMAIL_VERIFICATION", 24 * 60 * 60 * 1000);
    const link = `${apiPublicUrl()}/api/auth/verify-email?token=${encodeURIComponent(token)}`;
    await deliverAuthEmail(user.email, "Verify your Nova account", link, "verify your email address");
  }
  return res.json({ message: "If the account exists and needs verification, a new link has been sent." });
}));

app.post("/api/auth/forgot-password", asyncRoute(async (req, res) => {
  const parsed = z.object({ email: z.string().trim().email().max(254) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Enter a valid email address." });
  if (!emailConfigured()) return res.status(503).json({ error: "Password recovery email is not configured. Contact the Nova administrator." });
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (user) {
    const token = await createAuthToken(user.id, "PASSWORD_RESET", 60 * 60 * 1000);
    const link = `${frontendPublicUrl()}/?resetToken=${encodeURIComponent(token)}`;
    await deliverAuthEmail(user.email, "Reset your Nova password", link, "reset your password");
  }
  return res.json({ message: "If the account exists, a password reset link has been sent." });
}));

app.post("/api/auth/reset-password", asyncRoute(async (req, res) => {
  const parsed = z.object({ token: z.string().min(20).max(200), password: z.string().min(12).max(128) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide a valid reset token and a password of at least 12 characters." });
  const record = await prisma.authToken.findUnique({ where: { tokenHash: hashAuthToken(parsed.data.token) } });
  if (!record || record.type !== "PASSWORD_RESET" || record.usedAt || record.expiresAt <= new Date()) return res.status(400).json({ error: "This password reset link is invalid or has expired." });
  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const now = new Date();
  const consumed = await prisma.$transaction(async tx => {
    const claimed = await tx.authToken.updateMany({
      where: { id: record.id, type: "PASSWORD_RESET", usedAt: null, expiresAt: { gt: now } },
      data: { usedAt: now }
    });
    if (claimed.count !== 1) return false;
    await tx.user.update({ where: { id: record.userId }, data: { passwordHash, sessionVersion: { increment: 1 } } });
    await tx.authToken.updateMany({ where: { userId: record.userId, type: "PASSWORD_RESET", usedAt: null }, data: { usedAt: now } });
    await tx.auditEvent.create({ data: { actorId: record.userId, action: "PASSWORD_RESET", entity: "User", entityId: record.userId } });
    return true;
  });
  if (!consumed) return res.status(400).json({ error: "This password reset link is invalid or has expired." });
  return res.json({ message: "Password updated. Sign in with your new password." });
}));

app.get("/api/me/profile", authenticate, asyncRoute(async (req, res) => {
  const profile = await prisma.learnerProfile.findUnique({ where: { userId: req.user!.id } });
  return res.json({
    profile,
    onboardingRequired: req.user!.role === "LEARNER" && !profile?.completedAt && !profile?.skippedAt
  });
}));

app.put("/api/me/profile", authenticate, allowRoles("LEARNER"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    intendedFaculty: z.enum(["Computer Science", "Engineering", "Mathematics", "Physics", "Chemistry", "Biology", "Arts & Humanities", "Social Sciences", "Business & Management", "Undecided"]),
    learningGoal: z.enum(["DEGREE_SUPPORT", "CAREER_DEVELOPMENT", "RESEARCH", "PERSONAL_ENRICHMENT", "SKILLS_UPGRADE", "OTHER"]),
    experienceLevel: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
    weeklyStudyHours: z.number().int().min(1).max(40),
    preferredLearningStyle: z.enum(["READING", "HANDS_ON", "VIDEO", "MIXED"]),
    timezone: z.string().trim().min(3).max(80).optional()
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Complete each required onboarding choice with a valid value." });
  const profile = await prisma.learnerProfile.upsert({
    where: { userId: req.user!.id },
    create: { userId: req.user!.id, ...parsed.data, completedAt: new Date(), skippedAt: null },
    update: { ...parsed.data, completedAt: new Date(), skippedAt: null }
  });
  await audit(req, "LEARNER_ONBOARDING_COMPLETED", "LearnerProfile", profile.id, { intendedFaculty: profile.intendedFaculty, learningGoal: profile.learningGoal });
  return res.json({ profile, onboardingRequired: false });
}));

app.post("/api/me/onboarding/skip", authenticate, allowRoles("LEARNER"), asyncRoute(async (req, res) => {
  const existing = await prisma.learnerProfile.findUnique({ where: { userId: req.user!.id } });
  if (existing?.completedAt) return res.json({ profile: existing, onboardingRequired: false });
  const profile = await prisma.learnerProfile.upsert({
    where: { userId: req.user!.id },
    create: { userId: req.user!.id, skippedAt: new Date() },
    update: { skippedAt: new Date() }
  });
  await audit(req, "LEARNER_ONBOARDING_SKIPPED", "LearnerProfile", profile.id);
  return res.json({ profile, onboardingRequired: false });
}));

app.get("/api/auth/me", authenticate, asyncRoute(async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
  if (!user) return res.status(404).json({ error: "Account not found." });
  return res.json({ user: safeUser(user) });
}));

const publicCourseListCache = createUpstashJsonCache({ prefix: "nova:catalogue:list", ttlSeconds: 60, url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN });
const publicCourseDetailCache = createUpstashJsonCache({ prefix: "nova:catalogue:detail", ttlSeconds: 60, url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN });

app.get("/api/courses", publicCourseListCache, asyncRoute(async (_req, res) => {
  const courses = await prisma.course.findMany({
    where: { published: true },
    orderBy: { year: "asc" },
    include: {
      lessons: { where: { published: true }, orderBy: { position: "asc" }, select: { id: true, title: true, summary: true, position: true } },
      _count: { select: { lessons: true, enrollments: true } }
    }
  });
  return res.json({ courses });
}));

app.get("/api/courses/:courseId", publicCourseDetailCache, asyncRoute(async (req, res) => {
  const course = await prisma.course.findFirst({ where: { OR: [{ id: req.params.courseId }, { slug: req.params.courseId }], published: true }, include: { lessons: { where: { published: true }, orderBy: { position: "asc" }, select: { id: true, title: true, summary: true, body: true, position: true } }, assignments: { where: { published: true }, select: { id: true, title: true, instructions: true, maxPoints: true, dueAt: true } }, resources: { where: { published: true }, orderBy: { createdAt: "desc" }, select: { id: true, title: true, description: true, url: true, kind: true, access: true, note: true, createdAt: true } } } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  return res.json({ course });
}));

app.get("/api/courses/:courseId/readiness", authenticate, asyncRoute(async (req, res) => {
  const course = await prisma.course.findFirst({
    where: { OR: [{ id: req.params.courseId }, { slug: req.params.courseId }], published: true },
    select: { id: true, slug: true, title: true, discipline: true, year: true }
  });
  if (!course) return res.status(404).json({ error: "Course not found." });
  const requirements = await prisma.coursePrerequisite.findMany({
    where: { courseId: course.id, prerequisite: { published: true } },
    include: { prerequisite: { select: { id: true, slug: true, title: true, discipline: true, year: true, lessons: { where: { published: true }, select: { id: true } } } } },
    orderBy: [{ enforcedAtEnrollment: "desc" }, { prerequisite: { year: "asc" } }]
  });
  const readiness = await Promise.all(requirements.map(async requirement => {
    const enrollment = req.user!.role === "LEARNER"
      ? await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: requirement.prerequisite.id } }, select: { status: true } })
      : null;
    const lessonIds = requirement.prerequisite.lessons.map(lesson => lesson.id);
    const masteryCount = req.user!.role === "LEARNER" && lessonIds.length
      ? await prisma.lessonMastery.count({ where: { userId: req.user!.id, lessonId: { in: lessonIds } } })
      : 0;
    const completed = enrollment?.status === "COMPLETED" || (lessonIds.length > 0 && masteryCount === lessonIds.length);
    const blocking = requirement.enforcedAtEnrollment && !completed;
    return {
      course: { id: requirement.prerequisite.id, slug: requirement.prerequisite.slug, title: requirement.prerequisite.title, discipline: requirement.prerequisite.discipline, year: requirement.prerequisite.year },
      rationale: requirement.rationale,
      remediation: requirement.remediation,
      enforcedAtEnrollment: requirement.enforcedAtEnrollment,
      blocking,
      status: completed ? "COMPLETED" : enrollment && enrollment.status !== "WITHDRAWN" ? "IN_PROGRESS" : "NOT_STARTED",
      masteredLessons: masteryCount,
      totalLessons: lessonIds.length
    };
  }));
  return res.json({ course, readiness, enrolmentBlocked: readiness.some(item => item.blocking), progressionPolicy: "Formative readiness guidance is non-blocking unless a published, explicitly enforced prerequisite is identified. No learner is denied access because of device ownership or ability to pay." });
}));

app.get("/api/admin/courses/:courseId/instructors", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const course = await prisma.course.findUnique({ where: { id: req.params.courseId }, select: { id: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  const assignments = await prisma.courseInstructor.findMany({ where: { courseId: course.id }, include: { instructor: { select: { id: true, name: true, email: true } } }, orderBy: { assignedAt: "asc" } });
  return res.json({ assignments });
}));

app.post("/api/admin/courses/:courseId/instructors", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ instructorId: z.string().min(1) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide an instructor account ID." });
  const course = await prisma.course.findUnique({ where: { id: req.params.courseId }, select: { id: true, title: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  const instructor = await prisma.user.findUnique({ where: { id: parsed.data.instructorId }, select: { id: true, name: true, email: true, role: true, emailVerifiedAt: true } });
  if (!instructor || instructor.role !== "INSTRUCTOR") return res.status(400).json({ error: "Only an account with the INSTRUCTOR role can be assigned to teach a course." });
  if (!instructor.emailVerifiedAt) return res.status(409).json({ error: "The instructor must verify their email before being assigned to a course." });
  const assignment = await prisma.courseInstructor.upsert({ where: { courseId_instructorId: { courseId: course.id, instructorId: instructor.id } }, create: { courseId: course.id, instructorId: instructor.id }, update: {} });
  await audit(req, "COURSE_INSTRUCTOR_ASSIGNED", "Course", course.id, { instructorId: instructor.id, instructorEmail: instructor.email });
  return res.status(201).json({ assignment, instructor, course });
}));

app.delete("/api/admin/courses/:courseId/instructors/:instructorId", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const assignment = await prisma.courseInstructor.findUnique({ where: { courseId_instructorId: { courseId: req.params.courseId, instructorId: req.params.instructorId } }, include: { instructor: { select: { email: true } } } });
  if (!assignment) return res.status(404).json({ error: "Course instructor assignment not found." });
  await prisma.courseInstructor.delete({ where: { id: assignment.id } });
  await audit(req, "COURSE_INSTRUCTOR_UNASSIGNED", "Course", assignment.courseId, { instructorId: assignment.instructorId, instructorEmail: assignment.instructor.email });
  return res.json({ ok: true });
}));

app.get("/api/instructor/courses", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const where = req.user!.role === "ADMIN" ? {} : { instructorAssignments: { some: { instructorId: req.user!.id } } };
  const courses = await prisma.course.findMany({ where, orderBy: { year: "asc" }, include: { lessons: { orderBy: { position: "asc" }, select: { id: true, title: true, position: true } }, instructorAssignments: { include: { instructor: { select: { id: true, name: true, email: true } } } }, _count: { select: { lessons: true, enrollments: true, assignments: true, quizzes: true } } } });
  return res.json({ courses });
}));

const httpsResourceUrl = z.string().url().refine(value => {
  try { return new URL(value).protocol === "https:"; } catch { return false; }
}, "Resource URLs must use HTTPS.");
const resourceFields = {
  title: z.string().trim().min(3).max(180),
  description: z.string().trim().min(10).max(3000),
  url: httpsResourceUrl,
  kind: z.string().trim().min(2).max(80).default("Study resource"),
  access: z.string().trim().min(2).max(80).default("Open access"),
  note: z.string().trim().max(2000).default(""),
  published: z.boolean().default(false)
};

app.get("/api/instructor/courses/:courseId/resources", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const course = await prisma.course.findUnique({ where: { id: req.params.courseId }, select: { id: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  if (!(await requireCourseManagement(req, res, course.id))) return;
  const resources = await prisma.courseResource.findMany({ where: { courseId: course.id }, orderBy: { createdAt: "desc" } });
  return res.json({ resources });
}));

app.post("/api/instructor/courses/:courseId/resources", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object(resourceFields).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid course resource.", details: parsed.error.flatten() });
  const course = await prisma.course.findUnique({ where: { id: req.params.courseId }, select: { id: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  if (!(await requireCourseManagement(req, res, course.id))) return;
  const resource = await prisma.courseResource.create({ data: { ...parsed.data, courseId: course.id, createdById: req.user!.id } });
  await audit(req, "COURSE_RESOURCE_CREATED", "CourseResource", resource.id, { courseId: course.id, published: resource.published });
  return res.status(201).json({ resource });
}));

app.patch("/api/instructor/resources/:resourceId", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    title: resourceFields.title.optional(),
    description: resourceFields.description.optional(),
    url: httpsResourceUrl.optional(),
    kind: resourceFields.kind.optional(),
    access: resourceFields.access.optional(),
    note: resourceFields.note.optional(),
    published: z.boolean().optional()
  }).refine(value => Object.keys(value).length > 0).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide valid resource fields to update.", details: parsed.error.flatten() });
  const existing = await prisma.courseResource.findUnique({ where: { id: req.params.resourceId }, select: { id: true, courseId: true } });
  if (!existing) return res.status(404).json({ error: "Course resource not found." });
  if (!(await requireCourseManagement(req, res, existing.courseId))) return;
  const resource = await prisma.courseResource.update({ where: { id: existing.id }, data: parsed.data });
  await audit(req, "COURSE_RESOURCE_UPDATED", "CourseResource", resource.id, parsed.data as Prisma.InputJsonValue);
  return res.json({ resource });
}));

app.delete("/api/instructor/resources/:resourceId", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const existing = await prisma.courseResource.findUnique({ where: { id: req.params.resourceId }, select: { id: true, courseId: true } });
  if (!existing) return res.status(404).json({ error: "Course resource not found." });
  if (!(await requireCourseManagement(req, res, existing.courseId))) return;
  await prisma.courseResource.delete({ where: { id: existing.id } });
  await audit(req, "COURSE_RESOURCE_DELETED", "CourseResource", existing.id);
  return res.json({ ok: true });
}));


app.post("/api/instructor/courses", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ slug: z.string().trim().min(3).max(100).regex(/^[a-z0-9-]+$/), year: z.number().int().min(1).max(7), discipline: z.string().trim().min(3).max(80).default("Computer Science"), title: z.string().trim().min(3).max(180), description: z.string().trim().min(10).max(3000), published: z.boolean().default(false) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid course details.", details: parsed.error.flatten() });
  const course = await prisma.$transaction(async tx => {
    const created = await tx.course.create({ data: parsed.data });
    if (req.user!.role === "INSTRUCTOR") await tx.courseInstructor.create({ data: { courseId: created.id, instructorId: req.user!.id } });
    const slug = "course-" + created.slug;
    await tx.forumCategory.upsert({
      where: { slug },
      create: { slug, name: created.title + " — Course discussion", kind: "COURSE", courseId: created.id, description: "Questions, explanations and peer learning for " + created.title + " (" + created.discipline + ")." },
      update: { name: created.title + " — Course discussion", description: "Questions, explanations and peer learning for " + created.title + " (" + created.discipline + ")." }
    });
    return created;
  });
  await audit(req, "COURSE_CREATED", "Course", course.id);
  return res.status(201).json({ course });
}));

app.patch("/api/instructor/courses/:courseId", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ title: z.string().trim().min(3).max(180).optional(), description: z.string().trim().min(10).max(3000).optional(), discipline: z.string().trim().min(3).max(80).optional(), published: z.boolean().optional() }).refine(v => Object.keys(v).length > 0).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide at least one valid course field." });
  if (!(await requireCourseManagement(req, res, req.params.courseId))) return;
  const course = await prisma.$transaction(async tx => {
    const updated = await tx.course.update({ where: { id: req.params.courseId }, data: { ...parsed.data, sourceManaged: false } });
    const slug = "course-" + updated.slug;
    await tx.forumCategory.upsert({
      where: { slug },
      create: { slug, name: updated.title + " — Course discussion", kind: "COURSE", courseId: updated.id, description: "Questions, explanations and peer learning for " + updated.title + " (" + updated.discipline + ")." },
      update: { name: updated.title + " — Course discussion", description: "Questions, explanations and peer learning for " + updated.title + " (" + updated.discipline + ")." }
    });
    return updated;
  });
  await audit(req, "COURSE_UPDATED", "Course", course.id, parsed.data as Prisma.InputJsonValue);
  return res.json({ course });
}));

app.post("/api/instructor/courses/:courseId/lessons", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ title: z.string().trim().min(3).max(180), summary: z.string().trim().min(5).max(1000), body: z.string().max(50000).default(""), position: z.number().int().min(1).optional(), published: z.boolean().default(false), requiresPracticalEvidence: z.boolean().default(false), masteryThreshold: z.number().int().min(50).max(100).default(80) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid lesson details.", details: parsed.error.flatten() });
  const course = await prisma.course.findUnique({ where: { id: req.params.courseId } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  if (!(await requireCourseManagement(req, res, course.id))) return;
  const latest = await prisma.lesson.aggregate({ where: { courseId: course.id }, _max: { position: true } });
  const lesson = await prisma.lesson.create({ data: { ...parsed.data, position: parsed.data.position ?? ((latest._max.position ?? 0) + 1), courseId: req.params.courseId } });
  const revokedCertificates = lesson.published ? await prisma.certificate.updateMany({ where: { courseId: course.id, revokedAt: null }, data: { revokedAt: new Date() } }) : { count: 0 };
  await audit(req, "LESSON_CREATED", "Lesson", lesson.id, { published: lesson.published, revokedCertificateCount: revokedCertificates.count });
  return res.status(201).json({ lesson });
}));

app.post("/api/instructor/courses/:courseId/assignments", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ title: z.string().trim().min(3).max(180), instructions: z.string().trim().min(10).max(20000), maxPoints: z.number().int().min(1).max(10000).default(100), dueAt: z.string().datetime().optional(), published: z.boolean().default(false), requiresModeration: z.boolean().default(false) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid assignment details.", details: parsed.error.flatten() });
  const course = await prisma.course.findUnique({ where: { id: req.params.courseId }, select: { id: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  if (!(await requireCourseManagement(req, res, course.id))) return;
  const assignment = await prisma.assignment.create({ data: { ...parsed.data, dueAt: parsed.data.dueAt ? new Date(parsed.data.dueAt) : null, courseId: course.id } });
  await audit(req, "ASSIGNMENT_CREATED", "Assignment", assignment.id, { requiresModeration: assignment.requiresModeration, maxPoints: assignment.maxPoints });
  return res.status(201).json({ assignment });
}));

app.post("/api/courses/:courseId/enroll", authenticate, asyncRoute(async (req, res) => {
  const course = await prisma.course.findFirst({ where: { OR: [{ id: req.params.courseId }, { slug: req.params.courseId }], published: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  if (req.user!.role === "LEARNER" && course.slug.startsWith("year-7-track-")) {
    const commonCore = await prisma.course.findUnique({
      where: { slug: "year-7-common-research-capstone" },
      select: { id: true, lessons: { where: { published: true }, select: { id: true } } }
    });
    if (!commonCore || commonCore.lessons.length !== 20) {
      return res.status(503).json({ error: "The Year 7 common-core curriculum is not fully available. Specialist enrolment is temporarily unavailable." });
    }
    const commonCoreEnrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: commonCore.id } }, select: { status: true } });
    if (!commonCoreEnrollment || commonCoreEnrollment.status === "WITHDRAWN") {
      return res.status(403).json({ error: "Enrol in the Year 7 common core before selecting a specialist studio." });
    }
    const masteredCoreLessons = await prisma.lessonMastery.count({
      where: { userId: req.user!.id, lessonId: { in: commonCore.lessons.map(lesson => lesson.id) } }
    });
    if (masteredCoreLessons !== commonCore.lessons.length) {
      return res.status(403).json({ error: "Complete all 20 Year 7 common-core lessons and pass their mastery checks before enrolling in a specialist studio." });
    }
    const specialistCourses = await prisma.course.findMany({ where: { slug: { startsWith: "year-7-track-" } }, select: { id: true, slug: true } });
    const otherStudio = await prisma.enrollment.findFirst({
      where: {
        userId: req.user!.id,
        status: { in: ["ACTIVE", "COMPLETED"] },
        courseId: { in: specialistCourses.filter(item => item.id !== course.id).map(item => item.id) }
      },
      include: { course: { select: { title: true } } }
    });
    if (otherStudio) return res.status(409).json({ error: `You are already enrolled in ${otherStudio.course.title}. Choose one Year 7 specialist studio only.` });
  }
  const enrollment = await prisma.enrollment.upsert({ where: { userId_courseId: { userId: req.user!.id, courseId: course.id } }, create: { userId: req.user!.id, courseId: course.id }, update: { status: "ACTIVE" } });
  await audit(req, "ENROLL", "Course", course.id);
  return res.status(200).json({ enrollment });
}));

app.get("/api/me/progress", authenticate, asyncRoute(async (req, res) => {
  const progress = await prisma.lessonProgress.findMany({ where: { userId: req.user!.id }, include: { lesson: { include: { course: { select: { slug: true, year: true } } } } }, orderBy: { updatedAt: "desc" } });
  return res.json({ progress });
}));

app.get("/api/me/evidence", authenticate, asyncRoute(async (req, res) => {
  const evidence = await prisma.lessonEvidence.findMany({
    where: { userId: req.user!.id },
    include: { lesson: { select: { id: true, title: true, position: true, course: { select: { id: true, title: true, slug: true, year: true } } } }, reviewer: { select: { name: true } } },
    orderBy: { submittedAt: "desc" }
  });
  return res.json({ evidence });
}));

app.post("/api/lessons/:lessonId/evidence", authenticate, asyncRoute(async (req, res) => {
  const parsed = z.object({
    kind: z.enum(["REFLECTION", "PRACTICAL", "PROOF"]),
    content: z.string().trim().min(20).max(50000)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Choose an evidence type and submit at least 20 characters (maximum 50,000)." });
  const lesson = await prisma.lesson.findFirst({ where: { id: req.params.lessonId, published: true, course: { published: true } }, select: { id: true, courseId: true } });
  if (!lesson) return res.status(404).json({ error: "Published lesson not found." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: lesson.courseId } } });
  if (!enrollment && req.user!.role === "LEARNER") return res.status(403).json({ error: "Course enrolment required before submitting lesson evidence." });
  const evidence = await prisma.lessonEvidence.create({ data: { userId: req.user!.id, lessonId: lesson.id, kind: parsed.data.kind, content: parsed.data.content } });
  await audit(req, "LESSON_EVIDENCE_SUBMITTED", "LessonEvidence", evidence.id);
  return res.status(201).json({ evidence });
}));

app.get("/api/instructor/evidence", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const evidence = await prisma.lessonEvidence.findMany({
    where: req.user!.role === "ADMIN" ? {} : { lesson: { course: { instructorAssignments: { some: { instructorId: req.user!.id } } } } },
    include: {
      user: { select: { id: true, name: true, email: true } },
      lesson: { select: { id: true, title: true, position: true, course: { select: { title: true, year: true } } } },
      reviewer: { select: { name: true } }
    },
    orderBy: { submittedAt: "asc" }
  });
  return res.json({ evidence });
}));

app.patch("/api/instructor/evidence/:evidenceId/review", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    status: z.enum(["REVIEWED", "ACCEPTED", "RETURNED"]),
    feedback: z.string().trim().max(10000).default(""),
    score: z.number().min(0).max(100).optional()
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide a valid review status, feedback and optional score from 0 to 100." });
  const existing = await prisma.lessonEvidence.findUnique({ where: { id: req.params.evidenceId } });
  if (!existing) return res.status(404).json({ error: "Lesson evidence not found." });
  if (existing.userId === req.user!.id) return res.status(403).json({ error: "You cannot review your own lesson evidence." });
  const evidenceLesson = await prisma.lesson.findUnique({ where: { id: existing.lessonId }, select: { courseId: true } });
  if (!evidenceLesson || !(await requireCourseManagement(req, res, evidenceLesson.courseId))) return;
  const evidence = await prisma.lessonEvidence.update({
    where: { id: existing.id },
    data: { status: parsed.data.status, feedback: parsed.data.feedback, score: parsed.data.score ?? null, reviewedById: req.user!.id, reviewedAt: new Date() }
  });
  const mastery = await refreshLessonMastery(existing.userId, existing.lessonId);
  const lesson = await prisma.lesson.findUnique({ where: { id: existing.lessonId }, select: { courseId: true, quiz: { select: { id: true, published: true } } } });
  if (evidence.status !== "ACCEPTED") {
    const otherAccepted = await prisma.lessonEvidence.findFirst({ where: { userId: existing.userId, lessonId: existing.lessonId, status: "ACCEPTED" }, select: { id: true } });
    if (!otherAccepted && lesson && !lesson.quiz) {
      await prisma.certificate.updateMany({ where: { userId: existing.userId, courseId: lesson.courseId, revokedAt: null }, data: { revokedAt: new Date() } });
    }
  }
  if (lesson?.quiz?.published && !mastery) {
    await prisma.certificate.updateMany({ where: { userId: existing.userId, courseId: lesson.courseId, revokedAt: null }, data: { revokedAt: new Date() } });
  }
  await audit(req, "LESSON_EVIDENCE_REVIEWED", "LessonEvidence", evidence.id, { status: evidence.status, masteryAwarded: Boolean(mastery) });
  return res.json({ evidence, mastery });
}));

async function buildAcademicRecord(userId: string) {
  const [learner, enrollments, progress, mastery, quizAttempts, submissions, certificates] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true, email: true, createdAt: true } }),
    prisma.enrollment.findMany({
      where: { userId },
      include: { course: { select: { id: true, slug: true, title: true, discipline: true, year: true, published: true, lessons: { where: { published: true }, select: { id: true } } } } },
      orderBy: { enrolledAt: "asc" }
    }),
    prisma.lessonProgress.findMany({ where: { userId, completed: true, lesson: { published: true } }, select: { lessonId: true, lesson: { select: { courseId: true } } } }),
    prisma.lessonMastery.findMany({ where: { userId, lesson: { published: true } }, select: { lessonId: true, assessmentScore: true, passingScore: true, demonstratedAt: true, lesson: { select: { courseId: true } } } }),
    prisma.quizAttempt.findMany({
      where: { userId },
      include: { quiz: { select: { id: true, title: true, courseId: true, course: { select: { title: true, year: true, discipline: true } } } } },
      orderBy: { submittedAt: "desc" }
    }),
    prisma.submission.findMany({
      where: { learnerId: userId },
      include: { assignment: { select: { id: true, title: true, maxPoints: true, requiresModeration: true, courseId: true, course: { select: { title: true, year: true, discipline: true } } } } },
      orderBy: { submittedAt: "desc" }
    }),
    prisma.certificate.findMany({
      where: { userId },
      include: { course: { select: { id: true, title: true, discipline: true, year: true, slug: true } } },
      orderBy: { issuedAt: "desc" }
    })
  ]);
  if (!learner) return null;

  const completedByCourse = new Map<string, Set<string>>();
  for (const item of progress) {
    const key = item.lesson.courseId;
    if (!completedByCourse.has(key)) completedByCourse.set(key, new Set());
    completedByCourse.get(key)!.add(item.lessonId);
  }
  const masteredByCourse = new Map<string, Set<string>>();
  for (const item of mastery) {
    const key = item.lesson.courseId;
    if (!masteredByCourse.has(key)) masteredByCourse.set(key, new Set());
    masteredByCourse.get(key)!.add(item.lessonId);
  }
  const quizByCourse = new Map<string, typeof quizAttempts>();
  for (const item of quizAttempts) {
    if (!quizByCourse.has(item.quiz.courseId)) quizByCourse.set(item.quiz.courseId, []);
    quizByCourse.get(item.quiz.courseId)!.push(item);
  }
  const submissionsByCourse = new Map<string, typeof submissions>();
  for (const item of submissions) {
    if (!submissionsByCourse.has(item.assignment.courseId)) submissionsByCourse.set(item.assignment.courseId, []);
    submissionsByCourse.get(item.assignment.courseId)!.push(item);
  }
  const certificateByCourse = new Map<string, typeof certificates[number]>();
  for (const item of certificates) certificateByCourse.set(item.courseId, item);
  const courses = enrollments.map(enrollment => {
    const course = enrollment.course;
    const totalLessons = course.lessons.length;
    const completedLessons = completedByCourse.get(course.id)?.size ?? 0;
    const masteredLessons = masteredByCourse.get(course.id)?.size ?? 0;
    const courseQuizzes = quizByCourse.get(course.id) ?? [];
    const courseSubmissions = submissionsByCourse.get(course.id) ?? [];
    const visibleGrades = courseSubmissions.filter(item =>
      item.status === "GRADED" &&
      item.score !== null &&
      (!item.assignment.requiresModeration || item.moderationStatus === "APPROVED")
    );
    const assignmentPercentages = visibleGrades.map(item =>
      item.assignment.maxPoints > 0 ? Number(((item.score! / item.assignment.maxPoints) * 100).toFixed(1)) : 0
    );
    const bestQuizPercent = courseQuizzes.reduce((best, item) =>
      item.totalPoints > 0 ? Math.max(best, (item.score / item.totalPoints) * 100) : best, 0
    );
    const certificate = certificateByCourse.get(course.id);
    return {
      courseId: course.id,
      slug: course.slug,
      title: course.title,
      discipline: course.discipline,
      year: course.year,
      coursePublished: course.published,
      enrollmentStatus: enrollment.status,
      enrolledAt: enrollment.enrolledAt,
      completedAt: enrollment.completedAt,
      totalLessons,
      completedLessons,
      masteredLessons,
      quizAttempts: courseQuizzes.length,
      bestQuizPercent: courseQuizzes.length ? Number(bestQuizPercent.toFixed(1)) : null,
      assignmentSubmissions: courseSubmissions.length,
      gradedAssignments: visibleGrades.length,
      assignmentAveragePercent: assignmentPercentages.length
        ? Number((assignmentPercentages.reduce((sum, score) => sum + score, 0) / assignmentPercentages.length).toFixed(1))
        : null,
      certificate: certificate ? {
        number: certificate.certificateNumber,
        issuedAt: certificate.issuedAt,
        status: certificate.revokedAt ? "REVOKED" : "ACTIVE",
        revokedAt: certificate.revokedAt
      } : null
    };
  });
  const assessmentRecords = [
    ...quizAttempts.map(item => ({
      id: item.id,
      type: "QUIZ",
      course: item.quiz.course,
      title: item.quiz.title,
      score: item.score,
      maxPoints: item.totalPoints,
      percentage: item.totalPoints > 0 ? Number(((item.score / item.totalPoints) * 100).toFixed(1)) : null,
      status: "SUBMITTED",
      submittedAt: item.submittedAt
    })),
    ...submissions.map(item => {
      const gradeVisible = item.status === "GRADED" && item.score !== null &&
        (!item.assignment.requiresModeration || item.moderationStatus === "APPROVED");
      return {
        id: item.id,
        type: "ASSIGNMENT",
        course: item.assignment.course,
        title: item.assignment.title,
        score: gradeVisible ? item.score : null,
        maxPoints: item.assignment.maxPoints,
        percentage: gradeVisible && item.assignment.maxPoints > 0
          ? Number(((item.score! / item.assignment.maxPoints) * 100).toFixed(1))
          : null,
        status: gradeVisible ? "GRADED" : item.status,
        moderationStatus: item.assignment.requiresModeration ? item.moderationStatus : "NOT_REQUIRED",
        gradePending: item.status !== "GRADED" || (item.assignment.requiresModeration && item.moderationStatus !== "APPROVED"),
        submittedAt: item.submittedAt,
        gradedAt: item.gradedAt
      };
    })
  ].sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());

  return {
    recordType: "Nova learner academic record",
    institutionStatus: "Independent, non-accredited learning platform",
    learner: { id: learner.id, name: learner.name, email: learner.email, accountCreatedAt: learner.createdAt },
    generatedAt: new Date(),
    courses,
    assessments: assessmentRecords,
    certificates: certificates.map(item => ({
      number: item.certificateNumber,
      course: item.course,
      issuedAt: item.issuedAt,
      status: item.revokedAt ? "REVOKED" : "ACTIVE",
      revokedAt: item.revokedAt
    })),
    disclaimer: "This record summarises learning activity, assessment evidence and Nova course certificates. Nova is not an accredited degree-awarding institution. It is not an accredited academic transcript, degree, professional licence or external credit statement. Assignment scores subject to required independent moderation are withheld until approval."
  };
}

function academicRecordCsv(record: Awaited<ReturnType<typeof buildAcademicRecord>>) {
  const headers = [
    "Learner", "Discipline", "Academic year", "Course", "Enrolment status", "Enrolled at",
    "Completed at", "Lessons", "Lessons completed", "Lessons mastered", "Quiz attempts",
    "Best quiz percentage", "Assignment submissions", "Graded assignments",
    "Assignment average percentage", "Certificate number", "Certificate status"
  ];
  const rows = (record?.courses ?? []).map(course => [
    record?.learner.name, course.discipline, course.year, course.title, course.enrollmentStatus,
    course.enrolledAt?.toISOString(), course.completedAt?.toISOString(), course.totalLessons,
    course.completedLessons, course.masteredLessons, course.quizAttempts, course.bestQuizPercent,
    course.assignmentSubmissions, course.gradedAssignments, course.assignmentAveragePercent,
    course.certificate?.number, course.certificate?.status
  ]);
  const escape = (value: unknown) => '"' + String(value ?? "").replace(/"/g, '""') + '"';
  return [headers, ...rows].map(row => row.map(escape).join(",")).join("\r\n");
}

app.get("/api/me/academic-record", authenticate, asyncRoute(async (req, res) => {
  if (req.user!.role !== "LEARNER") return res.status(403).json({ error: "Learner role required." });
  const record = await buildAcademicRecord(req.user!.id);
  if (!record) return res.status(404).json({ error: "Learner record not found." });
  if (req.query.format === "csv") {
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="nova-learning-record.csv"');
    return res.send("\uFEFF" + academicRecordCsv(record));
  }
  return res.json({ record });
}));

app.get("/api/admin/learners/:learnerId/academic-record", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const learner = await prisma.user.findUnique({ where: { id: req.params.learnerId }, select: { id: true, role: true } });
  if (!learner || learner.role !== "LEARNER") return res.status(404).json({ error: "Learner not found." });
  const record = await buildAcademicRecord(learner.id);
  await audit(req, "LEARNER_ACADEMIC_RECORD_VIEWED", "User", learner.id);
  return res.json({ record });
}));

app.get("/api/me/dashboard", authenticate, asyncRoute(async (req, res) => {
  const userId = req.user!.id;
  const [enrollments, progress, submissions, quizAttempts, evidence, acceptedEvidence] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId, status: { not: "WITHDRAWN" } },
      include: {
        course: {
          include: {
            lessons: { where: { published: true }, select: { id: true, title: true, position: true } },
            _count: { select: { assignments: true, quizzes: true } }
          }
        }
      },
      orderBy: { enrolledAt: "desc" }
    }),
    prisma.lessonProgress.findMany({ where: { userId, completed: true }, include: { lesson: { select: { id: true, title: true, courseId: true, course: { select: { title: true, year: true } } } } }, orderBy: { updatedAt: "desc" } }),
    prisma.submission.findMany({ where: { learnerId: userId }, include: { assignment: { select: { title: true, maxPoints: true, requiresModeration: true, course: { select: { title: true, year: true } } } } }, orderBy: { submittedAt: "desc" }, take: 20 }),
    prisma.quizAttempt.findMany({ where: { userId }, include: { quiz: { select: { title: true, course: { select: { title: true, year: true } } } }, answers: { include: { question: { select: { prompt: true, explanation: true, correctAnswer: true, position: true } } } } }, orderBy: { submittedAt: "desc" }, take: 20 }),
    prisma.lessonEvidence.findMany({ where: { userId }, include: { lesson: { select: { id: true, title: true, course: { select: { id: true, title: true, year: true } } } }, reviewer: { select: { name: true } } }, orderBy: { submittedAt: "desc" }, take: 50 }),
    prisma.lessonEvidence.findMany({ where: { userId, status: "ACCEPTED" }, select: { lessonId: true }, distinct: ["lessonId"] })
  ]);
  const completedLessonIds = new Set(progress.map(p => p.lessonId));
  const acceptedEvidenceLessonIds = new Set(acceptedEvidence.map(item => item.lessonId));
  const courseProgress = enrollments.map(e => ({
    courseId: e.course.id,
    title: e.course.title,
    year: e.course.year,
    slug: e.course.slug,
    totalLessons: e.course.lessons.length,
    completedLessons: e.course.lessons.filter(l => completedLessonIds.has(l.id)).length,
    acceptedEvidenceLessons: e.course.lessons.filter(l => acceptedEvidenceLessonIds.has(l.id)).length,
    assessments: e.course._count.assignments + e.course._count.quizzes
  }));
  const mastered = await prisma.lessonMastery.findMany({ where: { userId }, include: { lesson: { select: { id: true, title: true, courseId: true, course: { select: { title: true, year: true, slug: true } } } } }, orderBy: { demonstratedAt: "desc" } });
  return res.json({ courseProgress, progress, submissions: submissions.map(item => ({ ...item, gradePending: item.assignment.requiresModeration && item.moderationStatus !== "APPROVED", score: item.assignment.requiresModeration && item.moderationStatus !== "APPROVED" ? null : item.score, feedback: item.assignment.requiresModeration && item.moderationStatus !== "APPROVED" ? null : item.feedback,
    moderationFeedback: item.assignment.requiresModeration && item.moderationStatus !== "APPROVED" ? null : item.moderationFeedback })), quizAttempts, evidence, mastered });
}));

app.post("/api/courses/:courseId/lessons/:position/complete", authenticate, asyncRoute(async (req, res) => {
  const position = Number(req.params.position);
  if (!Number.isInteger(position) || position < 1) return res.status(400).json({ error: "Invalid lesson position." });
  const course = await prisma.course.findFirst({ where: { OR: [{ id: req.params.courseId }, { slug: req.params.courseId }], published: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  const lesson = await prisma.lesson.findFirst({ where: { courseId: course.id, position, published: true } });
  if (!lesson) return res.status(404).json({ error: "Lesson not found." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: course.id } } });
  if (!enrollment && req.user!.role === "LEARNER") return res.status(403).json({ error: "Course enrolment required." });
  const progress = await prisma.lessonProgress.upsert({ where: { userId_lessonId: { userId: req.user!.id, lessonId: lesson.id } }, create: { userId: req.user!.id, lessonId: lesson.id, completed: true, completedAt: new Date() }, update: { completed: true, completedAt: new Date() } });
  await audit(req, "LESSON_COMPLETED", "Lesson", lesson.id);
  return res.json({ progress });
}));

app.delete("/api/courses/:courseId/lessons/:position/complete", authenticate, asyncRoute(async (req, res) => {
  const position = Number(req.params.position);
  const course = await prisma.course.findFirst({ where: { OR: [{ id: req.params.courseId }, { slug: req.params.courseId }], published: true } });
  if (!course || !Number.isInteger(position) || position < 1) return res.status(404).json({ error: "Course or lesson not found." });
  const lesson = await prisma.lesson.findFirst({ where: { courseId: course.id, position, published: true } });
  if (!lesson) return res.status(404).json({ error: "Lesson not found." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: course.id } } });
  if (!enrollment && req.user!.role === "LEARNER") return res.status(403).json({ error: "Course enrolment required." });
  await prisma.lessonProgress.deleteMany({ where: { userId: req.user!.id, lessonId: lesson.id } });
  await audit(req, "LESSON_MARKED_INCOMPLETE", "Lesson", lesson.id);
  return res.status(204).send();
}));

app.get("/api/me/courses", authenticate, asyncRoute(async (req, res) => {
  const enrollments = await prisma.enrollment.findMany({ where: { userId: req.user!.id, status: { not: "WITHDRAWN" } }, include: { course: { include: { lessons: { where: { published: true }, select: { id: true } } } } }, orderBy: { enrolledAt: "desc" } });
  return res.json({ enrollments });
}));

app.get("/api/lessons/:lessonId", authenticate, asyncRoute(async (req, res) => {
  const lesson = await prisma.lesson.findFirst({ where: { id: req.params.lessonId, published: true } });
  if (!lesson) return res.status(404).json({ error: "Lesson not found." });
  const enrolled = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: lesson.courseId } } });
  if (!enrolled && req.user!.role === "LEARNER") return res.status(403).json({ error: "Enrol in this course to access the lesson." });
  return res.json({ lesson });
}));

app.get("/api/lessons/:lessonId/assessment", authenticate, asyncRoute(async (req, res) => {
  const lesson = await prisma.lesson.findFirst({ where: { id: req.params.lessonId, published: true, course: { published: true } }, select: { id: true, courseId: true, masteryThreshold: true, requiresPracticalEvidence: true, quiz: { select: { id: true, title: true, description: true, published: true, passingScore: true, questions: { orderBy: { position: "asc" }, select: { id: true, prompt: true, options: true, points: true, position: true } } } } } });
  if (!lesson) return res.status(404).json({ error: "Lesson not found." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: lesson.courseId } } });
  if (!enrollment && req.user!.role === "LEARNER") return res.status(403).json({ error: "Course enrolment required." });
  const [mastery, evidence] = await Promise.all([
    prisma.lessonMastery.findUnique({ where: { userId_lessonId: { userId: req.user!.id, lessonId: lesson.id } } }),
    prisma.lessonEvidence.findMany({ where: { userId: req.user!.id, lessonId: lesson.id }, orderBy: { submittedAt: "desc" }, select: { id: true, kind: true, status: true, feedback: true, score: true, submittedAt: true } })
  ]);
  return res.json({ assessment: lesson.quiz?.published ? lesson.quiz : null, mastery, evidenceRequired: lesson.requiresPracticalEvidence, masteryThreshold: lesson.masteryThreshold, evidence });
}));

app.post("/api/lessons/:lessonId/complete", authenticate, asyncRoute(async (req, res) => {
  const lesson = await prisma.lesson.findFirst({ where: { id: req.params.lessonId, published: true } });
  if (!lesson) return res.status(404).json({ error: "Lesson not found." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: lesson.courseId } } });
  if (!enrollment && req.user!.role === "LEARNER") return res.status(403).json({ error: "Course enrolment required." });
  const progress = await prisma.lessonProgress.upsert({ where: { userId_lessonId: { userId: req.user!.id, lessonId: lesson.id } }, create: { userId: req.user!.id, lessonId: lesson.id, completed: true, completedAt: new Date() }, update: { completed: true, completedAt: new Date() } });
  await audit(req, "LESSON_COMPLETED", "Lesson", lesson.id);
  return res.json({ progress });
}));

app.post("/api/instructor/courses/:courseId/quizzes", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const questionSchema = z.object({ prompt: z.string().trim().min(5).max(2000), options: z.array(z.string().trim().min(1).max(500)).min(2).max(8), correctAnswer: z.string().min(1).max(500), explanation: z.string().max(2000).default(""), points: z.number().int().min(1).max(100).default(1) });
  const parsed = z.object({ title: z.string().trim().min(3).max(180), description: z.string().max(2000).default(""), published: z.boolean().default(false), maxAttempts: z.number().int().min(1).max(100).nullable().optional(), lessonId: z.string().min(1).nullable().optional(), passingScore: z.number().int().min(50).max(100).default(80), questions: z.array(questionSchema).min(1).max(50) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid quiz details.", details: parsed.error.flatten() });
  const course = await prisma.course.findUnique({ where: { id: req.params.courseId }, select: { id: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  if (!(await requireCourseManagement(req, res, course.id))) return;
  if (parsed.data.lessonId) {
    const lesson = await prisma.lesson.findFirst({ where: { id: parsed.data.lessonId, courseId: course.id }, select: { id: true } });
    if (!lesson) return res.status(400).json({ error: "The selected lesson does not belong to this programme." });
    const existingQuiz = await prisma.quiz.findUnique({ where: { lessonId: lesson.id }, select: { id: true } });
    if (existingQuiz) return res.status(409).json({ error: "This lesson already has an attached quiz." });
  }
  for (const q of parsed.data.questions) if (!q.options.includes(q.correctAnswer)) return res.status(400).json({ error: "Each correct answer must exactly match one of its options." });
  const quiz = await prisma.quiz.create({ data: { course: { connect: { id: course.id } }, ...(parsed.data.lessonId ? { lesson: { connect: { id: parsed.data.lessonId } } } : {}), title: parsed.data.title, description: parsed.data.description, published: parsed.data.published, maxAttempts: parsed.data.maxAttempts, passingScore: parsed.data.passingScore, questions: { create: parsed.data.questions.map((q, i) => ({ ...q, position: i + 1 })) } }, include: { questions: { select: { id: true, prompt: true, options: true, explanation: true, points: true, position: true } } } });
  const revokedCertificates = parsed.data.lessonId && parsed.data.published ? await prisma.certificate.updateMany({ where: { courseId: course.id, revokedAt: null }, data: { revokedAt: new Date() } }) : { count: 0 };
  await audit(req, "QUIZ_CREATED", "Quiz", quiz.id, { lessonId: parsed.data.lessonId ?? null, published: quiz.published, revokedCertificateCount: revokedCertificates.count });
  return res.status(201).json({ quiz });
}));

app.get("/api/courses/:courseId/quizzes", authenticate, asyncRoute(async (req, res) => {
  const course = await prisma.course.findFirst({ where: { OR: [{ id: req.params.courseId }, { slug: req.params.courseId }], published: true } });
  if (!course) return res.status(404).json({ error: "Course not found." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: course.id } } });
  if (!enrollment && req.user!.role === "LEARNER") return res.status(403).json({ error: "Course enrolment required." });
  const quizzes = await prisma.quiz.findMany({ where: { courseId: course.id, published: true }, orderBy: { createdAt: "asc" }, select: { id: true, title: true, description: true, maxAttempts: true, lessonId: true, passingScore: true, questions: { orderBy: { position: "asc" }, select: { id: true, prompt: true, options: true, points: true, position: true } } } });
  return res.json({ quizzes });
}));

app.post("/api/quizzes/:quizId/attempts", authenticate, asyncRoute(async (req, res) => {
  const parsed = z.object({ answers: z.array(z.object({ questionId: z.string().min(1), answer: z.string().max(500) })).min(1).max(50) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Submit at least one valid answer." });
  const quiz = await prisma.quiz.findFirst({ where: { id: req.params.quizId, published: true }, include: { questions: { orderBy: { position: "asc" } }, lesson: { select: { masteryThreshold: true, requiresPracticalEvidence: true } } } });
  if (!quiz) return res.status(404).json({ error: "Quiz not found." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: quiz.courseId } } });
  if (!enrollment && req.user!.role === "LEARNER") return res.status(403).json({ error: "Course enrolment required." });
  if (quiz.maxAttempts !== null) {
    const count = await prisma.quizAttempt.count({ where: { quizId: quiz.id, userId: req.user!.id } });
    if (count >= quiz.maxAttempts) return res.status(409).json({ error: "Maximum quiz attempts reached." });
  }
  const submitted = new Map(parsed.data.answers.map(a => [a.questionId, a.answer]));
  if (submitted.size !== parsed.data.answers.length) return res.status(400).json({ error: "Duplicate question answers are not allowed." });
  const validIds = new Set(quiz.questions.map(q => q.id));
  if ([...submitted.keys()].some(id => !validIds.has(id))) return res.status(400).json({ error: "One or more question IDs do not belong to this quiz." });
  const scored = quiz.questions.map(q => { const answer = submitted.get(q.id) ?? ""; const correct = answer === q.correctAnswer; return { questionId: q.id, answer, isCorrect: correct, pointsAwarded: correct ? q.points : 0 }; });
  const score = scored.reduce((n, a) => n + a.pointsAwarded, 0);
  const totalPoints = quiz.questions.reduce((n, q) => n + q.points, 0);
  const attempt = await prisma.quizAttempt.create({ data: { quiz: { connect: { id: quiz.id } }, user: { connect: { id: req.user!.id } }, score, totalPoints, answers: { create: scored.map(({ questionId, ...answer }) => ({ ...answer, question: { connect: { id: questionId } } })) } }, include: { answers: { include: { question: { select: { prompt: true, explanation: true, correctAnswer: true, points: true, position: true } } } } } });
  const mastery = quiz.lessonId ? await refreshLessonMastery(req.user!.id, quiz.lessonId) : null;
  await audit(req, "QUIZ_ATTEMPT_SUBMITTED", "QuizAttempt", attempt.id, { score, totalPoints, masteryAwarded: Boolean(mastery) });
  return res.status(201).json({ attempt, mastery, passed: Math.floor((score / Math.max(totalPoints, 1)) * 100) >= Math.max(quiz.passingScore, quiz.lesson?.masteryThreshold ?? 0) });
}));

app.get("/api/me/quiz-attempts", authenticate, asyncRoute(async (req, res) => {
  const attempts = await prisma.quizAttempt.findMany({
    where: { userId: req.user!.id },
    include: {
      quiz: { select: { title: true, course: { select: { id: true, title: true, slug: true, year: true } } } },
      answers: { include: { question: { select: { prompt: true, explanation: true, correctAnswer: true, points: true, position: true } } } }
    },
    orderBy: { submittedAt: "desc" }
  });
  return res.json({ attempts });
}));

app.get("/api/instructor/quizzes/:quizId/attempts", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const quiz = await prisma.quiz.findUnique({ where: { id: req.params.quizId }, select: { courseId: true } });
  if (!quiz) return res.status(404).json({ error: "Quiz not found." });
  if (!(await requireCourseManagement(req, res, quiz.courseId))) return;
  const attempts = await prisma.quizAttempt.findMany({ where: { quizId: req.params.quizId }, include: { user: { select: { id: true, name: true, email: true } }, answers: { include: { question: { select: { prompt: true, correctAnswer: true, position: true } } } } }, orderBy: { submittedAt: "desc" } });
  return res.json({ attempts });
}));

app.post("/api/assignments/:assignmentId/submissions", authenticate, asyncRoute(async (req, res) => {
  const parsed = z.object({
    content: z.string().trim().max(50000).default(""),
    attachmentIds: z.array(z.string().trim().min(1).max(128)).max(5).default([])
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide a response of up to 50,000 characters and no more than five attachments." });
  const attachmentIds = [...new Set(parsed.data.attachmentIds)];
  if (!parsed.data.content && attachmentIds.length === 0) return res.status(400).json({ error: "Write a response or attach at least one document before submitting." });
  const assignment = await prisma.assignment.findFirst({ where: { id: req.params.assignmentId, published: true } });
  if (!assignment) return res.status(404).json({ error: "Assignment not found." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: assignment.courseId } } });
  if ((!enrollment || enrollment.status !== "ACTIVE") && req.user!.role === "LEARNER") return res.status(403).json({ error: "An active course enrolment is required." });
  if (attachmentIds.length) {
    const owned = await prisma.fileAsset.findMany({ where: { id: { in: attachmentIds }, ownerId: req.user!.id }, select: { id: true, uploadedAt: true } });
    if (owned.length !== attachmentIds.length) return res.status(403).json({ error: "One or more attachments are unavailable or do not belong to your account." });
    if (owned.some(asset => !asset.uploadedAt)) return res.status(409).json({ error: "Wait for every attachment to finish uploading before submitting." });
  }
  const submission = await prisma.submission.create({ data: { assignmentId: assignment.id, learnerId: req.user!.id, content: parsed.data.content, attachmentIds } });
  await audit(req, "ASSIGNMENT_SUBMITTED", "Submission", submission.id, { attachmentCount: attachmentIds.length });
  return res.status(201).json({ submission });
}));

app.get("/api/me/submissions", authenticate, asyncRoute(async (req, res) => {
  const submissions = await prisma.submission.findMany({
    where: { learnerId: req.user!.id },
    include: { assignment: { select: { title: true, maxPoints: true, requiresModeration: true, course: { select: { title: true, year: true } } } } },
    orderBy: { submittedAt: "desc" }
  });
  return res.json({ submissions: submissions.map(item => ({
    ...item,
    gradePending: item.assignment.requiresModeration && item.moderationStatus !== "APPROVED",
    score: item.assignment.requiresModeration && item.moderationStatus !== "APPROVED" ? null : item.score,
    feedback: item.assignment.requiresModeration && item.moderationStatus !== "APPROVED" ? null : item.feedback,
    moderationFeedback: item.assignment.requiresModeration && item.moderationStatus !== "APPROVED" ? null : item.moderationFeedback
  })) });
}));

app.get("/api/instructor/submissions", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const submissions = await prisma.submission.findMany({ where: req.user!.role === "ADMIN" ? {} : { assignment: { course: { instructorAssignments: { some: { instructorId: req.user!.id } } } } }, include: { learner: { select: { id: true, name: true, email: true } }, grader: { select: { id: true, name: true, email: true } }, moderator: { select: { id: true, name: true, email: true } }, assignment: { select: { id: true, title: true, maxPoints: true, requiresModeration: true, course: { select: { title: true, discipline: true, year: true } } } } }, orderBy: { submittedAt: "asc" } });
  const attachmentIds = [...new Set(submissions.flatMap(item => item.attachmentIds))];
  const assets = attachmentIds.length ? await prisma.fileAsset.findMany({ where: { id: { in: attachmentIds } }, select: { id: true, fileName: true, contentType: true, sizeBytes: true } }) : [];
  const assetById = new Map(assets.map(asset => [asset.id, asset]));
  return res.json({ submissions: submissions.map(item => ({ ...item, attachments: item.attachmentIds.map(id => assetById.get(id)).filter(Boolean) })) });
}));

app.post("/api/instructor/submissions/:submissionId/grade", authenticate, allowRoles("INSTRUCTOR", "ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ score: z.number().min(0), feedback: z.string().max(10000).default("") }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide a valid score and feedback." });
  const existing = await prisma.submission.findUnique({ where: { id: req.params.submissionId }, include: { assignment: true } });
  if (!existing) return res.status(404).json({ error: "Submission not found." });
  if (!(await requireCourseManagement(req, res, existing.assignment.courseId))) return;
  if (existing.moderationStatus === "PENDING") return res.status(409).json({ error: "This grade is awaiting independent moderation and cannot be changed until the second marker responds." });
  if (existing.moderationStatus === "RETURNED" && existing.gradedById !== req.user!.id) return res.status(403).json({ error: "Only the original grader may revise a returned assessment." });
  if (existing.moderationStatus === "APPROVED" && req.user!.role !== "ADMIN") return res.status(409).json({ error: "This grade has completed independent moderation. An administrator must reopen it through an audited academic review." });
  if (parsed.data.score > existing.assignment.maxPoints) return res.status(400).json({ error: "Score exceeds the assignment maximum." });
  const submission = await prisma.submission.update({ where: { id: existing.id }, data: {
    score: parsed.data.score, feedback: parsed.data.feedback, status: "GRADED", gradedById: req.user!.id, gradedAt: new Date(),
    moderationStatus: existing.assignment.requiresModeration ? "PENDING" : "NOT_REQUIRED",
    moderatedById: null, moderationFeedback: null, moderatedAt: null
  } });
  await audit(req, "SUBMISSION_GRADED", "Submission", submission.id, { score: parsed.data.score });
  if (existing.moderationStatus === "APPROVED" && req.user!.role === "ADMIN") {
    const revoked = await prisma.certificate.updateMany({
      where: { userId: existing.learnerId, courseId: existing.assignment.courseId, revokedAt: null },
      data: { revokedAt: new Date() }
    });
    if (revoked.count) await audit(req, "CERTIFICATE_REVOKED_FOR_REASSESSMENT", "Course", existing.assignment.courseId, {
      learnerId: existing.learnerId, submissionId: existing.id, reason: "An independently moderated assessment was reopened for reassessment."
    });
  }
  return res.json({ submission });
}));

app.get("/api/instructor/moderation", authenticate, allowRoles("INSTRUCTOR"), asyncRoute(async (req, res) => {
  const submissions = await prisma.submission.findMany({
    where: {
      status: "GRADED",
      moderationStatus: "PENDING",
      gradedById: { not: req.user!.id },
      assignment: { requiresModeration: true, course: { instructorAssignments: { some: { instructorId: req.user!.id } } } }
    },
    include: {
      learner: { select: { id: true, name: true, email: true } },
      grader: { select: { id: true, name: true, email: true } },
      assignment: { select: { id: true, title: true, instructions: true, maxPoints: true, course: { select: { id: true, title: true, discipline: true, year: true } } } }
    },
    orderBy: { gradedAt: "asc" }
  });
  const attachmentIds = [...new Set(submissions.flatMap(item => item.attachmentIds))];
  const assets = attachmentIds.length ? await prisma.fileAsset.findMany({ where: { id: { in: attachmentIds } }, select: { id: true, fileName: true, contentType: true, sizeBytes: true } }) : [];
  const assetById = new Map(assets.map(asset => [asset.id, asset]));
  return res.json({ submissions: submissions.map(item => ({ ...item, attachments: item.attachmentIds.map(id => assetById.get(id)).filter(Boolean) })) });
}));

app.patch("/api/instructor/submissions/:submissionId/moderation", authenticate, allowRoles("INSTRUCTOR"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    decision: z.enum(["APPROVE", "RETURN"]),
    feedback: z.string().trim().min(20).max(10000)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Choose approve or return and provide at least 20 characters of independent moderation feedback." });
  const existing = await prisma.submission.findUnique({
    where: { id: req.params.submissionId },
    include: { assignment: true, grader: { select: { id: true, name: true } } }
  });
  if (!existing) return res.status(404).json({ error: "Submission not found." });
  if (!(await requireCourseManagement(req, res, existing.assignment.courseId))) return;
  if (!existing.assignment.requiresModeration || existing.status !== "GRADED" || existing.moderationStatus !== "PENDING") {
    return res.status(409).json({ error: "This submission is not awaiting independent moderation." });
  }
  if (existing.gradedById === req.user!.id) return res.status(403).json({ error: "Independent moderation must be completed by a different instructor from the original grader." });
  const moderationStatus = parsed.data.decision === "APPROVE" ? "APPROVED" : "RETURNED";
  const submission = await prisma.submission.update({
    where: { id: existing.id },
    data: { moderationStatus, moderatedById: req.user!.id, moderationFeedback: parsed.data.feedback, moderatedAt: new Date() },
    include: { learner: { select: { id: true, name: true, email: true } }, grader: { select: { id: true, name: true } } }
  });
  await audit(req, parsed.data.decision === "APPROVE" ? "SUBMISSION_MODERATION_APPROVED" : "SUBMISSION_MODERATION_RETURNED", "Submission", submission.id, {
    graderId: existing.gradedById, moderationStatus, score: existing.score
  });
  return res.json({ submission });
}));

app.get("/api/me/certificates", authenticate, asyncRoute(async (req, res) => {
  const certificates = await prisma.certificate.findMany({
    where: { userId: req.user!.id },
    include: { course: { select: { title: true, year: true, slug: true } } },
    orderBy: { issuedAt: "desc" }
  });
  return res.json({ certificates });
}));

app.post("/api/courses/:courseId/certificate", authenticate, asyncRoute(async (req, res) => {
  const course = await prisma.course.findFirst({
    where: { OR: [{ id: req.params.courseId }, { slug: req.params.courseId }], published: true },
    include: { lessons: { where: { published: true }, select: { id: true, quiz: { select: { id: true, published: true } } } } }
  });
  if (!course) return res.status(404).json({ error: "Course not found." });
  if (!course.lessons.length) return res.status(409).json({ error: "This programme has no published lessons to certify." });
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: req.user!.id, courseId: course.id } } });
  if (!enrollment && req.user!.role === "LEARNER") return res.status(403).json({ error: "Course enrolment required." });
  const moderatedAssignments = await prisma.assignment.findMany({
    where: { courseId: course.id, published: true, requiresModeration: true },
    select: { id: true, title: true }
  });
  if (moderatedAssignments.length) {
    const moderatedAssignmentIds = moderatedAssignments.map(item => item.id);
    const learnerAttempts = await prisma.submission.findMany({
      where: { learnerId: req.user!.id, assignmentId: { in: moderatedAssignmentIds } },
      select: { assignmentId: true, status: true, moderationStatus: true, submittedAt: true },
      orderBy: { submittedAt: "desc" }
    });
    const latestAttemptByAssignment = new Map<string, typeof learnerAttempts[number]>();
    for (const attempt of learnerAttempts) if (!latestAttemptByAssignment.has(attempt.assignmentId)) latestAttemptByAssignment.set(attempt.assignmentId, attempt);
    const pendingModerationAssignments = moderatedAssignments.filter(item => {
      const latest = latestAttemptByAssignment.get(item.id);
      return !latest || latest.status !== "GRADED" || latest.moderationStatus !== "APPROVED";
    }).map(item => item.title);
    if (pendingModerationAssignments.length) return res.status(409).json({
      error: "Independent lecturer moderation is required for every moderated assignment before certificate issuance.",
      pendingModerationAssignments
    });
  }

  const assessedLessons = course.lessons.filter(lesson => lesson.quiz?.published);
  const legacyLessons = course.lessons.filter(lesson => !lesson.quiz?.published);
  const legacyIds = legacyLessons.map(lesson => lesson.id);
  const [masteredLessons, completed, acceptedEvidence] = await Promise.all([
    assessedLessons.length ? prisma.lessonMastery.count({ where: { userId: req.user!.id, lessonId: { in: assessedLessons.map(lesson => lesson.id) } } }) : Promise.resolve(0),
    legacyIds.length ? prisma.lessonProgress.count({ where: { userId: req.user!.id, completed: true, lessonId: { in: legacyIds } } }) : Promise.resolve(0),
    legacyIds.length ? prisma.lessonEvidence.findMany({ where: { userId: req.user!.id, status: "ACCEPTED", lessonId: { in: legacyIds } }, select: { lessonId: true }, distinct: ["lessonId"] }) : Promise.resolve([])
  ]);
  if (masteredLessons !== assessedLessons.length) return res.status(409).json({ error: "Demonstrate mastery of every lesson with an attached assessment before requesting a certificate.", masteredLessons, totalAssessedLessons: assessedLessons.length });
  if (completed !== legacyLessons.length) return res.status(409).json({ error: "Complete every lesson without an attached assessment before requesting a certificate.", completedLessons: completed, totalLegacyLessons: legacyLessons.length });
  if (acceptedEvidence.length !== legacyLessons.length) return res.status(409).json({ error: "Instructor-accepted evidence is required for every lesson without an attached assessment.", acceptedEvidenceLessons: acceptedEvidence.length, totalLegacyLessons: legacyLessons.length });
  const certificate = await prisma.certificate.upsert({
    where: { userId_courseId: { userId: req.user!.id, courseId: course.id } },
    create: { userId: req.user!.id, courseId: course.id, certificateNumber: "NOVA-" + randomUUID().toUpperCase() },
    update: { revokedAt: null },
    include: { course: { select: { title: true, year: true } }, user: { select: { name: true } } }
  });
  await audit(req, "CERTIFICATE_ISSUED", "Certificate", certificate.id);
  return res.status(201).json({ certificate });
}));

app.get("/api/certificates/:certificateNumber/verify", asyncRoute(async (req, res) => {
  const certificate = await prisma.certificate.findUnique({
    where: { certificateNumber: req.params.certificateNumber },
    include: { course: { select: { title: true, year: true } }, user: { select: { name: true } } }
  });
  if (!certificate) return res.status(404).json({ valid: false, error: "Certificate not found." });
  if (certificate.revokedAt) return res.json({ valid: false, error: "This certificate has been revoked because the learner no longer meets the programme requirements.", certificate: { certificateNumber: certificate.certificateNumber, learnerName: certificate.user.name, courseTitle: certificate.course.title, year: certificate.course.year, issuedAt: certificate.issuedAt, revokedAt: certificate.revokedAt } });
  return res.json({ valid: true, certificate: { certificateNumber: certificate.certificateNumber, learnerName: certificate.user.name, courseTitle: certificate.course.title, year: certificate.course.year, issuedAt: certificate.issuedAt } });
}));

const allowedFileTypes = ["application/pdf", "text/plain", "text/csv", "image/jpeg", "image/png", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"] as const;
const fileTypeByExtension: Record<string, typeof allowedFileTypes[number]> = {
  pdf: "application/pdf", txt: "text/plain", csv: "text/csv", jpg: "image/jpeg", jpeg: "image/jpeg",
  png: "image/png", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
};
app.post("/api/files", authenticate, asyncRoute(async (req, res) => {
  const parsed = z.object({
    fileName: z.string().trim().min(1).max(255),
    contentType: z.string().trim().max(255).default(""),
    sizeBytes: z.number().int().min(1).max(20 * 1024 * 1024)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Use a PDF, text, CSV, JPG, PNG, DOCX or XLSX file up to 20 MB." });
  const extension = parsed.data.fileName.split(".").pop()?.toLowerCase() || "";
  const inferredType = fileTypeByExtension[extension];
  const declaredType = parsed.data.contentType;
  const contentType = allowedFileTypes.includes(declaredType as typeof allowedFileTypes[number]) ? declaredType : inferredType;
  if (!contentType || (declaredType && declaredType !== "application/octet-stream" && declaredType !== contentType)) {
    return res.status(400).json({ error: "The file type is not supported. Choose a PDF, TXT, CSV, JPG, PNG, DOCX or XLSX file." });
  }
  const safeName = parsed.data.fileName.replace(/[^a-zA-Z0-9._-]+/g, "_").slice(0, 120) || "attachment";
  const objectKey = `uploads/${req.user!.id}/${randomUUID()}-${safeName}`;
  const asset = await prisma.fileAsset.create({ data: { ownerId: req.user!.id, objectKey, fileName: parsed.data.fileName, contentType, sizeBytes: parsed.data.sizeBytes } });
  await audit(req, "FILE_ASSET_CREATED", "FileAsset", asset.id, { contentType: asset.contentType, sizeBytes: asset.sizeBytes });
  return res.status(201).json({ asset: { id: asset.id, fileName: asset.fileName, contentType: asset.contentType, sizeBytes: asset.sizeBytes, createdAt: asset.createdAt } });
}));

app.get("/api/files", authenticate, asyncRoute(async (req, res) => {
  const assets = await prisma.fileAsset.findMany({
    where: { ownerId: req.user!.id },
    select: { id: true, fileName: true, contentType: true, sizeBytes: true, createdAt: true },
    orderBy: { createdAt: "desc" },
    take: 100
  });
  return res.json({ assets });
}));

app.get("/api/files/:fileId", authenticate, asyncRoute(async (req, res) => {
  const asset = await prisma.fileAsset.findUnique({ where: { id: req.params.fileId } });
  if (!asset) return res.status(404).json({ error: "File not found." });
  if (asset.ownerId !== req.user!.id && req.user!.role !== "ADMIN") return res.status(403).json({ error: "You cannot access this file." });
  return res.json({ asset: { id: asset.id, objectKey: asset.objectKey, fileName: asset.fileName, contentType: asset.contentType, sizeBytes: asset.sizeBytes } });
}));

app.post("/api/files/:fileId/confirm", authenticate, asyncRoute(async (req, res) => {
  const asset = await prisma.fileAsset.findUnique({ where: { id: req.params.fileId } });
  if (!asset) return res.status(404).json({ error: "File not found." });
  if (asset.ownerId !== req.user!.id && req.user!.role !== "ADMIN") return res.status(403).json({ error: "You cannot confirm this file." });
  try {
    const check = await s3.send(new HeadObjectCommand({ Bucket: storageBucket, Key: asset.objectKey }));
    const actualSize = check.ContentLength ?? 0;
    if (actualSize !== asset.sizeBytes) return res.status(409).json({ error: "Uploaded file size does not match the registered file size.", expectedBytes: asset.sizeBytes, actualBytes: actualSize });
    await prisma.fileAsset.update({ where: { id: asset.id }, data: { uploadedAt: new Date() } });
    await audit(req, "FILE_ASSET_UPLOADED", "FileAsset", asset.id, { sizeBytes: actualSize });
    return res.json({ confirmed: true, asset: { id: asset.id, fileName: asset.fileName, contentType: asset.contentType, sizeBytes: asset.sizeBytes } });
  } catch (error) {
    return res.status(503).json({ error: error instanceof Error ? error.message : "Could not verify the private upload." });
  }
}));

app.put("/api/files/:fileId/content", authenticate, express.raw({ type: "application/octet-stream", limit: "20mb" }), asyncRoute(async (req, res) => {
  const asset = await prisma.fileAsset.findUnique({ where: { id: req.params.fileId } });
  if (!asset) return res.status(404).json({ error: "File not found." });
  if (asset.ownerId !== req.user!.id && req.user!.role !== "ADMIN") return res.status(403).json({ error: "You cannot upload to this file." });
  if (!Buffer.isBuffer(req.body) || req.body.length !== asset.sizeBytes || req.body.length > 20 * 1024 * 1024) {
    return res.status(400).json({ error: "Uploaded bytes must match the registered file size and remain within 20 MB." });
  }
  try {
    await s3.send(new PutObjectCommand({ Bucket: storageBucket, Key: asset.objectKey, Body: new Uint8Array(req.body), ContentType: asset.contentType }));
    const check = await s3.send(new HeadObjectCommand({ Bucket: storageBucket, Key: asset.objectKey }));
    const actualSize = check.ContentLength ?? 0;
    if (actualSize !== asset.sizeBytes) return res.status(502).json({ error: "Storage did not confirm the uploaded object size." });
    await prisma.fileAsset.update({ where: { id: asset.id }, data: { uploadedAt: new Date() } });
    await audit(req, "FILE_ASSET_UPLOADED", "FileAsset", asset.id, { sizeBytes: actualSize });
    return res.status(201).json({ uploaded: true, asset: { id: asset.id, fileName: asset.fileName, contentType: asset.contentType, sizeBytes: actualSize } });
  } catch (error) {
    return res.status(503).json({ error: error instanceof Error ? error.message : "Private file storage is unavailable." });
  }
}));

app.get("/api/files/:fileId/content", authenticate, asyncRoute(async (req, res) => {
  const asset = await prisma.fileAsset.findUnique({ where: { id: req.params.fileId } });
  if (!asset) return res.status(404).json({ error: "File not found." });
  let permitted = asset.ownerId === req.user!.id || req.user!.role === "ADMIN";
  if (!permitted && req.user!.role === "INSTRUCTOR") {
    permitted = Boolean(await prisma.submission.findFirst({ where: { attachmentIds: { has: asset.id }, assignment: { course: { instructorAssignments: { some: { instructorId: req.user!.id } } } } }, select: { id: true } }));
  }
  if (!permitted) return res.status(403).json({ error: "You cannot download this file." });
  try {
    const downloaded = await s3.send(new GetObjectCommand({ Bucket: storageBucket, Key: asset.objectKey }));
    const bytes = Buffer.from(await downloaded.Body?.transformToByteArray() ?? []);
    if (bytes.length !== asset.sizeBytes) return res.status(502).json({ error: "Stored file size does not match its registered metadata." });
    const safeName = asset.fileName.replace(/[^a-zA-Z0-9._-]+/g, "_").slice(0, 120) || "download";
    res.setHeader("Content-Type", asset.contentType);
    res.setHeader("Content-Length", String(bytes.length));
    res.setHeader("Content-Disposition", "attachment; filename=\"" + safeName + "\"; filename*=UTF-8''" + encodeURIComponent(asset.fileName));
    return res.status(200).send(bytes);
  } catch (error) {
    return res.status(503).json({ error: error instanceof Error ? error.message : "Private file storage is unavailable." });
  }
}));

app.delete("/api/files/:fileId", authenticate, asyncRoute(async (req, res) => {
  const asset = await prisma.fileAsset.findUnique({ where: { id: req.params.fileId } });
  if (!asset) return res.status(404).json({ error: "File not found." });
  if (asset.ownerId !== req.user!.id && req.user!.role !== "ADMIN") return res.status(403).json({ error: "You cannot delete this file." });
  const attached = await prisma.submission.findFirst({ where: { attachmentIds: { has: asset.id } }, select: { id: true } });
  if (attached) return res.status(409).json({ error: "This file is attached to a submitted assignment and cannot be deleted." });
  try {
    await s3.send(new DeleteObjectCommand({ Bucket: storageBucket, Key: asset.objectKey }));
    await prisma.fileAsset.delete({ where: { id: asset.id } });
    await audit(req, "FILE_ASSET_DELETED", "FileAsset", asset.id);
    return res.status(204).send();
  } catch (error) {
    return res.status(503).json({ error: error instanceof Error ? error.message : "Private file storage is unavailable." });
  }
}));


const forumLimiter = rateLimit({ windowMs: 60 * 1000, limit: 12, standardHeaders: true, legacyHeaders: false });
const currentForumPolicyVersion = "2026-12-14";
async function hasAcceptedForumPolicy(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { forumPolicyVersion: true, forumPolicyAcceptedAt: true } });
  return user?.forumPolicyVersion === currentForumPolicyVersion && Boolean(user.forumPolicyAcceptedAt);
}
const forumFacultySpaces = [
  { slug: "university-commons", name: "University Commons", kind: "GENERAL", description: "University-wide announcements, introductions, study groups, interdisciplinary questions and social engagement." },
  { slug: "arts-humanities", name: "Arts & Humanities", kind: "FACULTY", description: "Languages, literature, history, philosophy, arts, media and cultural studies." },
  { slug: "business-management", name: "Business & Management", kind: "FACULTY", description: "Accounting, economics, finance, marketing, operations, strategy and entrepreneurship." },
  { slug: "computer-science", name: "Computer Science", kind: "FACULTY", description: "Programming, algorithms, systems, software engineering, AI, data and cybersecurity." },
  { slug: "engineering", name: "Engineering", kind: "FACULTY", description: "Engineering design, modelling, laboratories, systems and professional practice." },
  { slug: "life-sciences", name: "Life Sciences & Biology", kind: "FACULTY", description: "Biology, genetics, ecology, physiology, biotechnology and bioinformatics." },
  { slug: "mathematics", name: "Mathematics", kind: "FACULTY", description: "Pure and applied mathematics, statistics, proofs, modelling and computation." },
  { slug: "physics", name: "Physics", kind: "FACULTY", description: "Mechanics, electromagnetism, waves, quantum theory, astrophysics, experiments and computational physics." },
  { slug: "chemistry", name: "Chemistry", kind: "FACULTY", description: "Organic, inorganic, physical, analytical, materials and computational chemistry, laboratory practice and safety." },
  { slug: "physical-sciences", name: "Physical Sciences", kind: "FACULTY", description: "Physics, chemistry, materials, experiments and computational science." },
  { slug: "social-sciences", name: "Social Sciences", kind: "FACULTY", description: "Sociology, psychology, economics, politics, public policy and research methods." }
];
let forumCategoriesPromise: Promise<void> | null = null;
let forumCategoriesInitialized = false;
async function upsertCourseForumCategory(course: { id: string; slug: string; title: string; discipline: string }) {
  const slug = "course-" + course.slug;
  await prisma.forumCategory.upsert({
    where: { slug },
    create: { slug, name: course.title + " — Course discussion", kind: "COURSE", courseId: course.id, description: "Questions, explanations and peer learning for " + course.title + " (" + course.discipline + ")." },
    update: { name: course.title + " — Course discussion", description: "Questions, explanations and peer learning for " + course.title + " (" + course.discipline + ")." }
  });
}
async function ensureForumCategories() {
  if (forumCategoriesInitialized) return;
  if (forumCategoriesPromise) return forumCategoriesPromise;
  const initialization = (async () => {
    for (const category of forumFacultySpaces) {
      await prisma.forumCategory.upsert({ where: { slug: category.slug }, create: category, update: { name: category.name, description: category.description, kind: category.kind } });
    }
    const courses = await prisma.course.findMany({ select: { id: true, slug: true, title: true, discipline: true } });
    for (const course of courses) await upsertCourseForumCategory(course);
    forumCategoriesInitialized = true;
  })();
  forumCategoriesPromise = initialization;
  try {
    await initialization;
  } catch (error) {
    if (forumCategoriesPromise === initialization) forumCategoriesPromise = null;
    throw error;
  } finally {
    if (forumCategoriesPromise === initialization) forumCategoriesPromise = null;
  }
}
const forumThreadSchema = z.object({ title: z.string().trim().min(5).max(160), body: z.string().trim().min(10).max(12000) });
const forumReplySchema = z.object({ body: z.string().trim().min(2).max(10000) });
const forumReportSchema = z.object({ targetType: z.enum(["THREAD", "REPLY"]), targetId: z.string().min(1).max(80), reason: z.string().trim().min(10).max(2000) });
const requireCourseForumAccess = async (userId: string, category: { kind: string; courseId: string | null }) => {
  if (category.kind !== "COURSE" || !category.courseId) return true;
  const member = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } });
  if (member?.role === "ADMIN") return true;
  if (member?.role === "INSTRUCTOR") {
    const assignment = await prisma.courseInstructor.findUnique({
      where: { courseId_instructorId: { courseId: category.courseId, instructorId: userId } },
      select: { id: true }
    });
    return Boolean(assignment);
  }
  if (member?.role !== "LEARNER") return false;
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId: category.courseId } }, select: { status: true } });
  return enrollment?.status === "ACTIVE" || enrollment?.status === "COMPLETED";
};

app.get("/api/forums/policy", authenticate, asyncRoute(async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.id }, select: { forumPolicyVersion: true, forumPolicyAcceptedAt: true } });
  const accepted = user?.forumPolicyVersion === currentForumPolicyVersion && Boolean(user.forumPolicyAcceptedAt);
  return res.json({ policyVersion: currentForumPolicyVersion, accepted, acceptedAt: accepted ? user!.forumPolicyAcceptedAt : null });
}));

app.post("/api/forums/policy/accept", authenticate, asyncRoute(async (req, res) => {
  const user = await prisma.user.update({ where: { id: req.user!.id }, data: { forumPolicyVersion: currentForumPolicyVersion, forumPolicyAcceptedAt: new Date() }, select: { forumPolicyAcceptedAt: true } });
  await audit(req, "FORUM_POLICY_ACCEPTED", "User", req.user!.id, { policyVersion: currentForumPolicyVersion });
  return res.json({ policyVersion: currentForumPolicyVersion, accepted: true, acceptedAt: user.forumPolicyAcceptedAt });
}));

app.get("/api/forums", authenticate, asyncRoute(async (req, res) => {
  await ensureForumCategories();
  const member = await prisma.user.findUnique({ where: { id: req.user!.id }, select: { role: true } });
  const courseIds = member?.role === "ADMIN"
    ? undefined
    : member?.role === "INSTRUCTOR"
      ? (await prisma.courseInstructor.findMany({ where: { instructorId: req.user!.id }, select: { courseId: true } })).map(item => item.courseId)
      : (await prisma.enrollment.findMany({ where: { userId: req.user!.id, status: { in: ["ACTIVE", "COMPLETED"] } }, select: { courseId: true } })).map(item => item.courseId);
  const categories = await prisma.forumCategory.findMany({
    where: courseIds === undefined ? undefined : { OR: [{ kind: { not: "COURSE" } }, { courseId: { in: courseIds } }] },
    orderBy: [{ kind: "asc" }, { name: "asc" }],
    include: { _count: { select: { threads: true } }, course: { select: { id: true, slug: true, title: true, discipline: true, year: true } } }
  });
  return res.json({ categories });
}));

app.get("/api/forums/:slug/threads", authenticate, forumLimiter, asyncRoute(async (req, res) => {
  await ensureForumCategories();
  const parsed = z.object({ q: z.string().trim().max(160).optional(), page: z.coerce.number().int().min(1).max(1000).default(1) }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid discussion search." });
  const category = await prisma.forumCategory.findUnique({ where: { slug: String(req.params.slug) } });
  if (!category) return res.status(404).json({ error: "Discussion space not found." });
  if (!(await requireCourseForumAccess(req.user!.id, category))) return res.status(403).json({ error: "Enrol in this course to view its private discussion space." });
  const q = parsed.data.q;
  const visibility: Prisma.ForumThreadWhereInput = req.user!.role === "ADMIN"
    ? { status: { in: ["PUBLISHED", "HIDDEN"] } }
    : { OR: [{ status: "PUBLISHED" }, { status: "HIDDEN", authorId: req.user!.id }] };
  const searchWhere: Prisma.ForumThreadWhereInput = q
    ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { body: { contains: q, mode: "insensitive" } }] }
    : {};
  const threads = await prisma.forumThread.findMany({
    where: { categoryId: category.id, AND: [visibility, searchWhere] },
    orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
    skip: (parsed.data.page - 1) * 30,
    take: 30,
    include: { author: { select: { id: true, name: true } }, _count: { select: { replies: true } } }
  });
  return res.json({ threads, page: parsed.data.page, pageSize: 30 });
}));

app.get("/api/forums/:slug/threads/:threadId", authenticate, asyncRoute(async (req, res) => {
  const category = await prisma.forumCategory.findUnique({ where: { slug: String(req.params.slug) } });
  if (!category) return res.status(404).json({ error: "Discussion space not found." });
  if (!(await requireCourseForumAccess(req.user!.id, category))) return res.status(403).json({ error: "Enrol in this course to view its private discussion space." });
  const thread = await prisma.forumThread.findFirst({
    where: {
      id: String(req.params.threadId), categoryId: category.id,
      ...(req.user!.role === "ADMIN" ? { status: { in: ["PUBLISHED", "HIDDEN"] } } : { OR: [{ status: "PUBLISHED" }, { status: "HIDDEN", authorId: req.user!.id }] })
    },
    include: {
      author: { select: { id: true, name: true } },
      replies: {
        where: req.user!.role === "ADMIN" ? { status: { in: ["PUBLISHED", "HIDDEN"] } } : { OR: [{ status: "PUBLISHED" }, { status: "HIDDEN", authorId: req.user!.id }] },
        orderBy: { createdAt: "asc" },
        include: { author: { select: { id: true, name: true } } }
      }
    }
  });
  if (!thread) return res.status(404).json({ error: "Discussion not found." });
  return res.json({ thread });
}));

app.post("/api/forums/:slug/threads", authenticate, forumLimiter, asyncRoute(async (req, res) => {
  const parsed = forumThreadSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Enter a title and a message with sufficient detail." });
  if (!(await hasAcceptedForumPolicy(req.user!.id))) return res.status(428).json({ error: "Review and accept the current Nova Community Code of Conduct before posting." });
  await ensureForumCategories();
  const category = await prisma.forumCategory.findUnique({ where: { slug: String(req.params.slug) } });
  if (!category) return res.status(404).json({ error: "Discussion space not found." });
  if (!(await requireCourseForumAccess(req.user!.id, category))) return res.status(403).json({ error: "Enrol in this course before posting in its discussion space." });
  const recent = await prisma.forumThread.count({ where: { authorId: req.user!.id, createdAt: { gte: new Date(Date.now() - 60 * 60 * 1000) } } });
  if (recent >= 10) return res.status(429).json({ error: "You have reached the discussion posting limit. Please try again later." });
  const thread = await prisma.forumThread.create({ data: { categoryId: category.id, authorId: req.user!.id, title: parsed.data.title, body: parsed.data.body }, include: { author: { select: { id: true, name: true } }, _count: { select: { replies: true } } } });
  await audit(req, "FORUM_THREAD_CREATED", "ForumThread", thread.id, { category: category.slug });
  return res.status(201).json({ thread });
}));

app.post("/api/forums/:slug/threads/:threadId/replies", authenticate, forumLimiter, asyncRoute(async (req, res) => {
  const parsed = forumReplySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Enter a reply between 2 and 10,000 characters." });
  if (!(await hasAcceptedForumPolicy(req.user!.id))) return res.status(428).json({ error: "Review and accept the current Nova Community Code of Conduct before replying." });
  const category = await prisma.forumCategory.findUnique({ where: { slug: String(req.params.slug) } });
  if (!category) return res.status(404).json({ error: "Discussion space not found." });
  if (!(await requireCourseForumAccess(req.user!.id, category))) return res.status(403).json({ error: "Enrol in this course before replying." });
  const thread = await prisma.forumThread.findFirst({ where: { id: String(req.params.threadId), categoryId: category.id, status: "PUBLISHED" } });
  if (!thread) return res.status(404).json({ error: "Discussion not found." });
  if (thread.locked) return res.status(423).json({ error: "This discussion is locked by a moderator." });
  const recent = await prisma.forumReply.count({ where: { authorId: req.user!.id, createdAt: { gte: new Date(Date.now() - 60 * 60 * 1000) } } });
  if (recent >= 30) return res.status(429).json({ error: "You have reached the reply limit. Please try again later." });
  const reply = await prisma.forumReply.create({ data: { threadId: thread.id, authorId: req.user!.id, body: parsed.data.body }, include: { author: { select: { id: true, name: true } } } });
  await audit(req, "FORUM_REPLY_CREATED", "ForumReply", reply.id, { threadId: thread.id });
  return res.status(201).json({ reply });
}));

app.post("/api/forums/reports", authenticate, forumLimiter, asyncRoute(async (req, res) => {
  const parsed = forumReportSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide a valid target and a clear report reason." });
  let threadId: string;
  let replyId: string | null = null;
  if (parsed.data.targetType === "THREAD") {
    const target = await prisma.forumThread.findUnique({ where: { id: parsed.data.targetId }, select: { id: true } });
    if (!target) return res.status(404).json({ error: "Reported content was not found." });
    threadId = target.id;
  } else {
    const target = await prisma.forumReply.findUnique({ where: { id: parsed.data.targetId }, select: { id: true, thread: { select: { id: true } } } });
    if (!target) return res.status(404).json({ error: "Reported content was not found." });
    threadId = target.thread.id;
    replyId = target.id;
  }
  const report = await prisma.forumReport.create({ data: { reporterId: req.user!.id, targetType: parsed.data.targetType, reason: parsed.data.reason, threadId, replyId } });
  await audit(req, "FORUM_CONTENT_REPORTED", "ForumReport", report.id, { targetType: parsed.data.targetType });
  return res.status(201).json({ report: { id: report.id, status: report.status } });
}));

app.post("/api/forums/appeals", authenticate, forumLimiter, asyncRoute(async (req, res) => {
  const parsed = z.object({
    targetType: z.enum(["THREAD", "REPLY"]),
    targetId: z.string().min(1).max(128),
    grounds: z.string().trim().min(100).max(4000)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Select your hidden post or reply and explain the grounds for appeal in 100–4,000 characters." });
  let threadId: string | null = null;
  let replyId: string | null = null;
  if (parsed.data.targetType === "THREAD") {
    const target = await prisma.forumThread.findUnique({ where: { id: parsed.data.targetId }, select: { id: true, authorId: true, status: true } });
    if (!target || target.authorId !== req.user!.id) return res.status(404).json({ error: "Moderated content not found." });
    if (target.status !== "HIDDEN") return res.status(409).json({ error: "Only content currently hidden by a moderator may be appealed." });
    threadId = target.id;
  } else {
    const target = await prisma.forumReply.findUnique({ where: { id: parsed.data.targetId }, select: { id: true, authorId: true, status: true } });
    if (!target || target.authorId !== req.user!.id) return res.status(404).json({ error: "Moderated content not found." });
    if (target.status !== "HIDDEN") return res.status(409).json({ error: "Only content currently hidden by a moderator may be appealed." });
    replyId = target.id;
  }
  const existing = await prisma.forumAppeal.findFirst({ where: { appellantId: req.user!.id, targetType: parsed.data.targetType, ...(threadId ? { threadId } : { replyId }) } });
  if (existing) return res.status(409).json({ error: "An appeal has already been submitted for this content." });
  const appeal = await prisma.forumAppeal.create({
    data: { appellantId: req.user!.id, targetType: parsed.data.targetType, threadId, replyId, grounds: parsed.data.grounds }
  });
  await audit(req, "FORUM_APPEAL_SUBMITTED", "ForumAppeal", appeal.id, { targetType: appeal.targetType });
  return res.status(201).json({ appeal: { id: appeal.id, status: appeal.status, submittedAt: appeal.submittedAt } });
}));

app.get("/api/forums/my-appeals", authenticate, asyncRoute(async (req, res) => {
  const appeals = await prisma.forumAppeal.findMany({
    where: { appellantId: req.user!.id },
    include: {
      reviewer: { select: { name: true } },
      thread: { select: { id: true, title: true, status: true } },
      reply: { select: { id: true, body: true, status: true, thread: { select: { title: true } } } }
    },
    orderBy: { submittedAt: "desc" }
  });
  return res.json({ appeals });
}));

app.get("/api/forums/moderation/appeals", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ status: z.enum(["PENDING", "UPHELD", "OVERTURNED"]).optional() }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid forum appeal status filter." });
  const appeals = await prisma.forumAppeal.findMany({
    where: parsed.data.status ? { status: parsed.data.status } : {},
    include: {
      appellant: { select: { id: true, name: true, email: true } },
      reviewer: { select: { id: true, name: true } },
      thread: { select: { id: true, title: true, body: true, status: true, authorId: true } },
      reply: { select: { id: true, body: true, status: true, authorId: true, thread: { select: { id: true, title: true } } } }
    },
    orderBy: { submittedAt: "asc" },
    take: 100
  });
  return res.json({ appeals });
}));

app.patch("/api/forums/moderation/appeals/:appealId", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    status: z.enum(["UPHELD", "OVERTURNED"]),
    decisionNote: z.string().trim().min(50).max(2000)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Choose an appeal outcome and provide a reasoned decision note of at least 50 characters." });
  const existing = await prisma.forumAppeal.findUnique({ where: { id: String(req.params.appealId) } });
  if (!existing) return res.status(404).json({ error: "Forum appeal not found." });
  if (existing.status !== "PENDING") return res.status(409).json({ error: "This forum appeal has already been decided." });
  const result = await prisma.$transaction(async tx => {
    const appeal = await tx.forumAppeal.update({
      where: { id: existing.id },
      data: { status: parsed.data.status, decisionNote: parsed.data.decisionNote, reviewerId: req.user!.id, reviewedAt: new Date() }
    });
    if (parsed.data.status === "OVERTURNED") {
      if (existing.threadId) await tx.forumThread.update({ where: { id: existing.threadId }, data: { status: "PUBLISHED" } });
      if (existing.replyId) await tx.forumReply.update({ where: { id: existing.replyId }, data: { status: "PUBLISHED" } });
    }
    return appeal;
  });
  await audit(req, "FORUM_APPEAL_DECIDED", "ForumAppeal", result.id, { targetType: result.targetType, outcome: result.status });
  return res.json({ appeal: result, restored: result.status === "OVERTURNED" });
}));

app.patch("/api/forums/threads/:threadId/moderation", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ action: z.enum(["pin", "unpin", "lock", "unlock", "hide", "restore"]) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid moderation action." });
  const existing = await prisma.forumThread.findUnique({ where: { id: String(req.params.threadId) } });
  if (!existing) return res.status(404).json({ error: "Discussion not found." });
  const action = parsed.data.action;
  const thread = await prisma.forumThread.update({ where: { id: existing.id }, data: { pinned: action === "pin" ? true : action === "unpin" ? false : existing.pinned, locked: action === "lock" ? true : action === "unlock" ? false : existing.locked, status: action === "hide" ? "HIDDEN" : action === "restore" ? "PUBLISHED" : existing.status }, include: { author: { select: { id: true, name: true } }, _count: { select: { replies: true } } } });
  await audit(req, "FORUM_MODERATION_" + action.toUpperCase(), "ForumThread", thread.id);
  return res.json({ thread });
}));

app.patch("/api/forums/replies/:replyId/moderation", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ action: z.enum(["hide", "restore"]) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid reply moderation action." });
  const existing = await prisma.forumReply.findUnique({ where: { id: String(req.params.replyId) } });
  if (!existing) return res.status(404).json({ error: "Reply not found." });
  const reply = await prisma.forumReply.update({ where: { id: existing.id }, data: { status: parsed.data.action === "hide" ? "HIDDEN" : "PUBLISHED" }, include: { author: { select: { id: true, name: true } } } });
  await audit(req, "FORUM_REPLY_" + parsed.data.action.toUpperCase(), "ForumReply", reply.id);
  return res.json({ reply });
}));

app.get("/api/forums/moderation/reports", authenticate, allowRoles("ADMIN"), asyncRoute(async (_req, res) => {
  const reports = await prisma.forumReport.findMany({ where: { status: "OPEN" }, orderBy: { createdAt: "asc" }, take: 100, include: { reporter: { select: { id: true, name: true, email: true } }, thread: { select: { id: true, title: true, body: true } }, reply: { select: { id: true, body: true, thread: { select: { id: true, title: true } } } } } });
  return res.json({ reports });
}));

app.patch("/api/forums/moderation/reports/:reportId", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ action: z.enum(["resolve", "dismiss"]), resolution: z.string().trim().max(2000).optional() }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid report resolution." });
  const report = await prisma.forumReport.update({ where: { id: String(req.params.reportId) }, data: { status: parsed.data.action === "resolve" ? "RESOLVED" : "DISMISSED", moderatorId: req.user!.id, resolution: parsed.data.resolution || null, resolvedAt: new Date() } });
  await audit(req, "FORUM_REPORT_" + parsed.data.action.toUpperCase(), "ForumReport", report.id);
  return res.json({ report: { id: report.id, status: report.status } });
}));

app.post("/api/support", authenticate, supportLimiter, asyncRoute(async (req, res) => {
  const parsed = z.object({
    category: z.enum(["ACCOUNT", "COURSE", "ASSIGNMENT", "UPLOAD", "ACCESSIBILITY", "ACADEMIC_ADVICE", "TUTORING", "TECHNICAL", "COMPLAINT", "SAFEGUARDING", "OTHER"]),
    subject: z.string().trim().min(4).max(160),
    message: z.string().trim().min(10).max(5000)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Choose a category and provide a subject and message (10–5,000 characters)." });
  const ticket = await prisma.supportTicket.create({
    data: {
      userId: req.user!.id,
      category: parsed.data.category,
      subject: parsed.data.subject,
      priority: parsed.data.category === "SAFEGUARDING" ? "HIGH" : "NORMAL",
      messages: { create: { authorId: req.user!.id, body: parsed.data.message } }
    },
    include: { messages: true }
  });
  await audit(req, "SUPPORT_TICKET_CREATED", "SupportTicket", ticket.id, { category: ticket.category, subject: ticket.subject, status: ticket.status });
  let emailQueued = false;
  if (emailConfigured() && process.env.NOVA_SUPPORT_EMAIL) {
    try {
      const subject = "[Nova support] " + parsed.data.subject;
      const textBody = "Ticket: " + ticket.id + "\nFrom: " + req.user!.name + " <" + req.user!.email + ">\nCategory: " + parsed.data.category + "\n\n" + parsed.data.message;
      const html = '<div style="font-family:Arial,sans-serif"><h2>Nova support request</h2><p><strong>Ticket:</strong> ' + escapeEmailHtml(ticket.id) + '</p><p><strong>From:</strong> ' + escapeEmailHtml(req.user!.name) + ' &lt;' + escapeEmailHtml(req.user!.email) + '&gt;</p><p><strong>Category:</strong> ' + escapeEmailHtml(parsed.data.category) + '</p><h3>' + escapeEmailHtml(parsed.data.subject) + '</h3><pre style="white-space:pre-wrap">' + escapeEmailHtml(parsed.data.message) + '</pre></div>';
      await sendNovaEmail(process.env.NOVA_SUPPORT_EMAIL, subject, html, textBody);
      emailQueued = true;
    } catch (error) {
      console.error("Nova support email delivery failed; ticket remains in the in-platform support queue.", error);
    }
  }
  return res.status(201).json({
    ticket: { id: ticket.id, category: ticket.category, subject: ticket.subject, status: ticket.status, priority: ticket.priority, createdAt: ticket.createdAt },
    emailQueued,
    message: emailQueued ? "Your request is saved and a notification was sent to Nova support." : "Your request is saved in Nova's private support queue. Email forwarding is optional and is not configured."
  });
}));

app.get("/api/support/tickets", authenticate, asyncRoute(async (req, res) => {
  const tickets = await prisma.supportTicket.findMany({
    where: { userId: req.user!.id },
    include: {
      assignedTo: { select: { name: true } },
      messages: {
        where: { isInternal: false },
        include: { author: { select: { name: true, role: true } } },
        orderBy: { createdAt: "asc" }
      }
    },
    orderBy: { updatedAt: "desc" }
  });
  return res.json({ tickets });
}));

app.post("/api/support/tickets/:ticketId/messages", authenticate, supportMessageLimiter, asyncRoute(async (req, res) => {
  const parsed = z.object({
    message: z.string().trim().min(10).max(5000),
    isInternal: z.boolean().optional().default(false)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide a message between 10 and 5,000 characters." });
  const ticket = await prisma.supportTicket.findUnique({ where: { id: req.params.ticketId } });
  if (!ticket) return res.status(404).json({ error: "Support ticket not found." });
  const isAdmin = req.user!.role === "ADMIN";
  const isAssignedInstructor = req.user!.role === "INSTRUCTOR" && ticket.assignedToId === req.user!.id;
  const isOwner = ticket.userId === req.user!.id;
  if (!isAdmin && !isAssignedInstructor && !isOwner) return res.status(404).json({ error: "Support ticket not found." });
  if (parsed.data.isInternal && !isAdmin) return res.status(403).json({ error: "Only administrators may add private support notes." });
  const message = await prisma.supportTicketMessage.create({
    data: { ticketId: ticket.id, authorId: req.user!.id, body: parsed.data.message, isInternal: isAdmin && parsed.data.isInternal },
    include: { author: { select: { name: true, role: true } } }
  });
  const nextStatus = parsed.data.isInternal ? ticket.status : (isAdmin || isAssignedInstructor) ? "WAITING_FOR_LEARNER" : "OPEN";
  await prisma.supportTicket.update({
    where: { id: ticket.id },
    data: { status: nextStatus, resolvedAt: nextStatus === "OPEN" || nextStatus === "WAITING_FOR_LEARNER" ? null : ticket.resolvedAt }
  });
  await audit(req, parsed.data.isInternal ? "SUPPORT_TICKET_INTERNAL_NOTE" : "SUPPORT_TICKET_MESSAGE", "SupportTicket", ticket.id, { status: nextStatus });
  return res.status(201).json({ message });
}));

app.get("/api/instructor/support/tickets", authenticate, allowRoles("INSTRUCTOR"), asyncRoute(async (req, res) => {
  const tickets = await prisma.supportTicket.findMany({
    where: { assignedToId: req.user!.id },
    include: { user: { select: { id: true, name: true, email: true } }, messages: { where: { isInternal: false }, include: { author: { select: { id: true, name: true, role: true } } }, orderBy: { createdAt: "asc" } } },
    orderBy: [{ priority: "desc" }, { updatedAt: "asc" }]
  });
  return res.json({ tickets });
}));

app.get("/api/admin/support/tickets", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    status: z.enum(["OPEN", "IN_PROGRESS", "WAITING_FOR_LEARNER", "RESOLVED", "CLOSED"]).optional(),
    category: z.enum(["ACCOUNT", "COURSE", "ASSIGNMENT", "UPLOAD", "ACCESSIBILITY", "ACADEMIC_ADVICE", "TUTORING", "TECHNICAL", "COMPLAINT", "SAFEGUARDING", "OTHER"]).optional(),
    q: z.string().trim().max(120).optional()
  }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid support queue filter." });
  const q = parsed.data.q?.trim();
  const tickets = await prisma.supportTicket.findMany({
    where: {
      ...(parsed.data.status ? { status: parsed.data.status } : {}),
      ...(parsed.data.category ? { category: parsed.data.category } : {}),
      ...(q ? { OR: [
        { subject: { contains: q, mode: "insensitive" } },
        { user: { name: { contains: q, mode: "insensitive" } } },
        { user: { email: { contains: q, mode: "insensitive" } } }
      ] } : {})
    },
    include: {
      user: { select: { id: true, name: true, email: true } },
      assignedTo: { select: { id: true, name: true, role: true } },
      messages: { include: { author: { select: { id: true, name: true, role: true } } }, orderBy: { createdAt: "asc" } }
    },
    orderBy: [{ priority: "desc" }, { updatedAt: "asc" }],
    take: 100
  });
  return res.json({ tickets });
}));

app.patch("/api/admin/support/tickets/:ticketId", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    status: z.enum(["OPEN", "IN_PROGRESS", "WAITING_FOR_LEARNER", "RESOLVED", "CLOSED"]).optional(),
    priority: z.enum(["LOW", "NORMAL", "HIGH", "URGENT"]).optional(),
    assignedToId: z.string().nullable().optional()
  }).refine(value => Object.keys(value).length > 0, { message: "Provide a status, priority or assignee change." }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Provide a valid support status, priority or assignee update." });
  const existing = await prisma.supportTicket.findUnique({ where: { id: req.params.ticketId } });
  if (!existing) return res.status(404).json({ error: "Support ticket not found." });
  if (parsed.data.assignedToId) {
    const assignee = await prisma.user.findUnique({ where: { id: parsed.data.assignedToId }, select: { id: true, role: true } });
    if (!assignee || !["ADMIN", "INSTRUCTOR"].includes(assignee.role)) return res.status(400).json({ error: "Assign support only to an administrator or instructor account." });
  }
  const status = parsed.data.status ?? existing.status;
  const ticket = await prisma.supportTicket.update({
    where: { id: existing.id },
    data: {
      ...parsed.data,
      resolvedAt: status === "RESOLVED" || status === "CLOSED" ? existing.resolvedAt ?? new Date() : null
    },
    include: { user: { select: { id: true, name: true, email: true } }, assignedTo: { select: { id: true, name: true, role: true } } }
  });
  await audit(req, "SUPPORT_TICKET_UPDATED", "SupportTicket", ticket.id, { status: ticket.status, priority: ticket.priority, assignedToId: ticket.assignedToId });
  return res.json({ ticket });
}));

app.get("/api/research-notes", authenticate, asyncRoute(async (req, res) => {
  const notes = await prisma.researchNote.findMany({ where: { userId: req.user!.id }, orderBy: { updatedAt: "desc" } });
  return res.json({ notes });
}));

app.post("/api/research-notes", authenticate, asyncRoute(async (req, res) => {
  const parsed = z.object({ title: z.string().trim().min(1).max(500), provider: z.string().max(100).optional(), doi: z.string().max(300).optional(), sourceUrl: z.string().url().max(2000).optional(), publicationYear: z.number().int().min(1400).max(2200).optional(), assessment: z.nativeEnum(CitationAssessment).default("NOT_ASSESSED"), criticalNote: z.string().max(20000).default(""), citationPassage: z.string().max(10000).default("") }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid research note.", details: parsed.error.flatten() });
  const note = await prisma.researchNote.create({ data: { ...parsed.data, userId: req.user!.id } });
  await audit(req, "RESEARCH_NOTE_CREATED", "ResearchNote", note.id);
  return res.status(201).json({ note });
}));

app.delete("/api/research-notes/:noteId", authenticate, asyncRoute(async (req, res) => {
  const note = await prisma.researchNote.findUnique({ where: { id: req.params.noteId } });
  if (!note) return res.status(404).json({ error: "Research note not found." });
  if (note.userId !== req.user!.id && req.user!.role !== "ADMIN") return res.status(403).json({ error: "You cannot delete this note." });
  await prisma.researchNote.delete({ where: { id: note.id } });
  await audit(req, "RESEARCH_NOTE_DELETED", "ResearchNote", note.id);
  return res.status(204).send();
}));

app.get("/api/admin/users", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ q: z.string().trim().max(120).optional(), limit: z.coerce.number().int().min(1).max(100).default(50), cursor: z.string().optional() }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid user search parameters." });
  const where: Prisma.UserWhereInput = parsed.data.q ? {
    OR: [
      { name: { contains: parsed.data.q, mode: "insensitive" } },
      { email: { contains: parsed.data.q, mode: "insensitive" } }
    ]
  } : {};
  const users = await prisma.user.findMany({
    where,
    take: parsed.data.limit,
    ...(parsed.data.cursor ? { skip: 1, cursor: { id: parsed.data.cursor } } : {}),
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, email: true, role: true, emailVerifiedAt: true, createdAt: true }
  });
  return res.json({ users, nextCursor: users.length === parsed.data.limit ? users[users.length - 1]?.id : null });
}));

app.patch("/api/admin/users/:userId/role", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ role: z.nativeEnum(UserRole) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Choose a valid account role." });
  const target = await prisma.user.findUnique({ where: { id: req.params.userId } });
  if (!target) return res.status(404).json({ error: "User not found." });
  if ((parsed.data.role === UserRole.INSTRUCTOR || parsed.data.role === UserRole.ADMIN) && !target.emailVerifiedAt) {
    return res.status(409).json({ error: "Verify this account's email before granting instructor or administrator permissions." });
  }
  if (target.id === req.user!.id && parsed.data.role !== "ADMIN") return res.status(400).json({ error: "You cannot remove your own administrator role." });
  if (target.role === "ADMIN" && parsed.data.role !== "ADMIN") {
    const admins = await prisma.user.count({ where: { role: "ADMIN" } });
    if (admins <= 1) return res.status(409).json({ error: "The final administrator account cannot be demoted." });
  }
  const user = await prisma.user.update({ where: { id: target.id }, data: { role: parsed.data.role }, select: { id: true, name: true, email: true, role: true, emailVerifiedAt: true } });
  await audit(req, "USER_ROLE_CHANGED", "User", user.id, { previousRole: target.role, newRole: user.role });
  return res.json({ user });
}));

app.get("/api/admin/enrollments", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    q: z.string().trim().max(120).optional(),
    courseId: z.string().min(1).optional(),
    status: z.enum(["ACTIVE", "COMPLETED", "WITHDRAWN"]).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(50),
    cursor: z.string().optional()
  }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid enrollment search parameters." });
  const filters: Prisma.EnrollmentWhereInput[] = [];
  if (parsed.data.courseId) filters.push({ courseId: parsed.data.courseId });
  if (parsed.data.status) filters.push({ status: parsed.data.status });
  if (parsed.data.q) filters.push({ OR: [
    { user: { is: { name: { contains: parsed.data.q, mode: "insensitive" } } } },
    { user: { is: { email: { contains: parsed.data.q, mode: "insensitive" } } } },
    { course: { is: { title: { contains: parsed.data.q, mode: "insensitive" } } } },
    { course: { is: { slug: { contains: parsed.data.q, mode: "insensitive" } } } }
  ] });
  const enrollments = await prisma.enrollment.findMany({
    where: filters.length ? { AND: filters } : {},
    take: parsed.data.limit,
    ...(parsed.data.cursor ? { skip: 1, cursor: { id: parsed.data.cursor } } : {}),
    include: {
      user: { select: { id: true, name: true, email: true } },
      course: { select: { id: true, slug: true, title: true, discipline: true, year: true } }
    },
    orderBy: [{ enrolledAt: "desc" }, { id: "desc" }]
  });
  return res.json({ enrollments, nextCursor: enrollments.length === parsed.data.limit ? enrollments[enrollments.length - 1]?.id : null });
}));

app.patch("/api/admin/enrollments/:enrollmentId/status", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ status: z.enum(["ACTIVE", "WITHDRAWN"]) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Administrators may activate or withdraw an enrolment; course completion is awarded through academic assessment." });
  const existing = await prisma.enrollment.findUnique({
    where: { id: req.params.enrollmentId },
    include: { user: { select: { id: true, name: true, email: true } }, course: { select: { id: true, title: true } } }
  });
  if (!existing) return res.status(404).json({ error: "Enrollment not found." });
  if (existing.status === parsed.data.status) return res.json({ enrollment: existing });
  if (existing.status === "COMPLETED") return res.status(409).json({ error: "A completed enrolment cannot be changed through administrative withdrawal or reactivation. Review the academic record instead." });
  const enrollment = await prisma.enrollment.update({
    where: { id: existing.id },
    data: { status: parsed.data.status, completedAt: null },
    include: { user: { select: { id: true, name: true, email: true } }, course: { select: { id: true, title: true } } }
  });
  await audit(req, parsed.data.status === "WITHDRAWN" ? "ENROLLMENT_WITHDRAWN" : "ENROLLMENT_REACTIVATED", "Enrollment", enrollment.id, {
    learnerId: existing.user.id, learnerEmail: existing.user.email, courseId: existing.course.id, previousStatus: existing.status, newStatus: enrollment.status
  });
  return res.json({ enrollment });
}));


const ADMISSIONS_PRIVACY_NOTICE_VERSION = "2026-12-14-v1";
const ADMISSION_APPEAL_WINDOW_DAYS = 30;

async function sendAdmissionNotification(to: string, learnerName: string, subject: string, heading: string, message: string) {
  if (!emailConfigured()) return false;
  try {
    const html = '<div style="font-family:Arial,sans-serif"><h2>' + escapeEmailHtml(heading) + '</h2><p>Hello ' + escapeEmailHtml(learnerName) + ',</p><p>' + escapeEmailHtml(message) + '</p><p>Sign in to Nova to review your application status and any next steps. Do not reply with passwords or payment details.</p></div>';
    const textBody = "Hello " + learnerName + ",\n\n" + message + "\n\nSign in to Nova to review your application status and any next steps.";
    await sendNovaEmail(to, subject, html, textBody);
    return true;
  } catch (error) {
    console.error("Nova admissions notification failed; the decision remains available in the learner account.", error);
    return false;
  }
}

const admissionDisciplines = ["Computer Science", "Mathematics", "Physics", "Engineering", "Chemistry", "Biology", "Arts & Humanities", "Social Sciences", "Business & Management"] as const;

app.post("/api/admissions/applications", authenticate, allowRoles("LEARNER"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    discipline: z.enum(admissionDisciplines),
    personalStatement: z.string().trim().min(100).max(5000),
    priorLearning: z.string().trim().max(2000).optional(),
    accessibilityRequest: z.string().trim().max(1000).optional(),
    eligibilityAcknowledged: z.literal(true),
    privacyAcknowledged: z.literal(true)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Choose a faculty, provide a personal statement of at least 100 characters, and acknowledge the eligibility and privacy notices. Prior learning and accessibility requests are optional." });
  const existing = await prisma.admissionApplication.findFirst({
    where: { applicantId: req.user!.id, discipline: parsed.data.discipline, status: { in: ["SUBMITTED", "REVIEWING", "ACCEPTED"] } },
    select: { id: true, status: true }
  });
  if (existing) return res.status(409).json({ error: "You already have an active application for this faculty.", application: existing });
  const application = await prisma.admissionApplication.create({
    data: {
      applicantId: req.user!.id,
      discipline: parsed.data.discipline,
      personalStatement: parsed.data.personalStatement,
      priorLearning: parsed.data.priorLearning || null,
      accessibilityRequest: parsed.data.accessibilityRequest || null,
      eligibilityAcknowledgedAt: new Date(),
      privacyAcknowledgedAt: new Date(),
      privacyNoticeVersion: ADMISSIONS_PRIVACY_NOTICE_VERSION
    }
  });
  await audit(req, "ADMISSION_APPLICATION_SUBMITTED", "AdmissionApplication", application.id, { discipline: application.discipline, privacyNoticeVersion: ADMISSIONS_PRIVACY_NOTICE_VERSION });
  const applicant = await prisma.user.findUnique({ where: { id: req.user!.id }, select: { name: true, email: true, emailVerifiedAt: true } });
  const notificationSent = Boolean(applicant?.emailVerifiedAt && await sendAdmissionNotification(
    applicant.email,
    applicant.name,
    "Nova application received — " + application.discipline,
    "Your Nova application has been received",
    "We have received your free application to " + application.discipline + ". An administrator will review it. You can follow the status and any decision in your Nova account."
  ));
  if (notificationSent) await prisma.admissionApplication.update({ where: { id: application.id }, data: { submissionNotificationSentAt: new Date() } });
  return res.status(201).json({ application, notificationSent, privacyNoticeVersion: ADMISSIONS_PRIVACY_NOTICE_VERSION });
}));

app.get("/api/admissions/me", authenticate, allowRoles("LEARNER"), asyncRoute(async (req, res) => {
  const applications = await prisma.admissionApplication.findMany({
    where: { applicantId: req.user!.id },
    select: {
      id: true, discipline: true, personalStatement: true, priorLearning: true, accessibilityRequest: true,
      status: true, reviewedAt: true, submittedAt: true, updatedAt: true,
      privacyNoticeVersion: true, eligibilityAcknowledgedAt: true, privacyAcknowledgedAt: true,
      reviewer: { select: { name: true } },
      appeal: { select: { id: true, grounds: true, status: true, decisionNote: true, submittedAt: true, reviewedAt: true } }
    },
    orderBy: { submittedAt: "desc" }
  });
  return res.json({ applications, appealWindowDays: ADMISSION_APPEAL_WINDOW_DAYS, privacyNoticeVersion: ADMISSIONS_PRIVACY_NOTICE_VERSION });
}));

app.patch("/api/admissions/applications/:applicationId/withdraw", authenticate, allowRoles("LEARNER"), asyncRoute(async (req, res) => {
  const existing = await prisma.admissionApplication.findUnique({ where: { id: req.params.applicationId } });
  if (!existing) return res.status(404).json({ error: "Application not found." });
  if (existing.applicantId !== req.user!.id) return res.status(403).json({ error: "You cannot withdraw another learner's application." });
  if (!["SUBMITTED", "REVIEWING"].includes(existing.status)) return res.status(409).json({ error: "Only submitted or under-review applications can be withdrawn." });
  const application = await prisma.admissionApplication.update({ where: { id: existing.id }, data: { status: "WITHDRAWN" } });
  await audit(req, "ADMISSION_APPLICATION_WITHDRAWN", "AdmissionApplication", application.id, { discipline: application.discipline });
  return res.json({ application });
}));

app.get("/api/admin/admissions", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    q: z.string().trim().max(120).optional(),
    discipline: z.enum(admissionDisciplines).optional(),
    status: z.enum(["SUBMITTED", "REVIEWING", "ACCEPTED", "DECLINED", "WITHDRAWN"]).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(50),
    cursor: z.string().optional()
  }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid admissions search parameters." });
  const filters: Prisma.AdmissionApplicationWhereInput[] = [];
  if (parsed.data.discipline) filters.push({ discipline: parsed.data.discipline });
  if (parsed.data.status) filters.push({ status: parsed.data.status });
  if (parsed.data.q) filters.push({ OR: [
    { applicant: { is: { name: { contains: parsed.data.q, mode: "insensitive" } } } },
    { applicant: { is: { email: { contains: parsed.data.q, mode: "insensitive" } } } },
    { discipline: { contains: parsed.data.q, mode: "insensitive" } }
  ] });
  const applications = await prisma.admissionApplication.findMany({
    where: filters.length ? { AND: filters } : {},
    take: parsed.data.limit,
    ...(parsed.data.cursor ? { skip: 1, cursor: { id: parsed.data.cursor } } : {}),
    include: {
      applicant: { select: { id: true, name: true, email: true, createdAt: true } },
      reviewer: { select: { id: true, name: true, email: true } }
    },
    orderBy: [{ submittedAt: "desc" }, { id: "desc" }]
  });
  return res.json({ applications, nextCursor: applications.length === parsed.data.limit ? applications[applications.length - 1]?.id : null });
}));

app.patch("/api/admin/admissions/:applicationId", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    status: z.enum(["REVIEWING", "ACCEPTED", "DECLINED"]),
    adminNotes: z.string().trim().max(4000).optional()
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Choose a valid admissions decision and optional note." });
  const existing = await prisma.admissionApplication.findUnique({ where: { id: req.params.applicationId } });
  if (!existing) return res.status(404).json({ error: "Application not found." });
  if (["DECLINED", "WITHDRAWN"].includes(existing.status)) return res.status(409).json({ error: "Closed applications cannot be reopened. The learner must submit a new application." });
  if (existing.status === "ACCEPTED" && parsed.data.status !== "ACCEPTED") return res.status(409).json({ error: "An accepted application cannot be silently reversed. Use the separate academic withdrawal process." });
  let firstYearCourse: { id: string } | null = null;
  if (parsed.data.status === "ACCEPTED") {
    firstYearCourse = await prisma.course.findFirst({ where: { discipline: existing.discipline, year: 1, published: true }, select: { id: true } });
    if (!firstYearCourse) return res.status(409).json({ error: "The published Year 1 course for this faculty is not available; the application cannot be accepted yet." });
    const priorEnrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: existing.applicantId, courseId: firstYearCourse.id } }, select: { status: true } });
    if (priorEnrollment?.status === "COMPLETED") return res.status(409).json({ error: "The learner already has a completed Year 1 academic record for this faculty. Review that record instead of creating a new admission." });
  }
  const application = await prisma.$transaction(async tx => {
    const updated = await tx.admissionApplication.update({
      where: { id: existing.id },
      data: {
        status: parsed.data.status,
        ...(parsed.data.adminNotes !== undefined ? { adminNotes: parsed.data.adminNotes } : {}),
        reviewedById: req.user!.id,
        reviewedAt: parsed.data.status === "REVIEWING" ? null : new Date()
      },
      include: { applicant: { select: { id: true, name: true, email: true, emailVerifiedAt: true } }, reviewer: { select: { id: true, name: true } } }
    });
    if (parsed.data.status === "ACCEPTED" && firstYearCourse) {
      await tx.enrollment.upsert({
        where: { userId_courseId: { userId: existing.applicantId, courseId: firstYearCourse.id } },
        create: { userId: existing.applicantId, courseId: firstYearCourse.id, status: "ACTIVE" },
        update: { status: "ACTIVE", completedAt: null }
      });
    }
    return updated;
  });
  await audit(req, "ADMISSION_APPLICATION_STATUS_CHANGED", "AdmissionApplication", application.id, {
    discipline: application.discipline, previousStatus: existing.status, newStatus: application.status, applicantId: existing.applicantId
  });
  const decisionMessage = parsed.data.status === "ACCEPTED"
    ? "Your application to " + application.discipline + " has been accepted. Your published Year 1 course enrolment is now active."
    : parsed.data.status === "DECLINED"
      ? "Your application to " + application.discipline + " was not accepted at this time. You may submit one appeal within 30 calendar days of this decision, explaining a process error or providing relevant new information."
      : "";
  const notificationSent = Boolean(decisionMessage && application.applicant.emailVerifiedAt && await sendAdmissionNotification(
    application.applicant.email,
    application.applicant.name,
    "Nova admissions decision — " + application.discipline,
    parsed.data.status === "ACCEPTED" ? "Your Nova application has been accepted" : "An update to your Nova application",
    decisionMessage
  ));
  if (notificationSent) await prisma.admissionApplication.update({ where: { id: application.id }, data: { decisionNotificationSentAt: new Date() } });
  return res.json({ application, enrolledCourseId: parsed.data.status === "ACCEPTED" ? firstYearCourse?.id : null, notificationSent });
}));

app.post("/api/admissions/applications/:applicationId/appeal", authenticate, allowRoles("LEARNER"), asyncRoute(async (req, res) => {
  const parsed = z.object({ grounds: z.string().trim().min(100).max(4000) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Explain the grounds for your appeal in 100–4,000 characters." });
  const application = await prisma.admissionApplication.findUnique({ where: { id: req.params.applicationId }, include: { appeal: true } });
  if (!application) return res.status(404).json({ error: "Application not found." });
  if (application.applicantId !== req.user!.id) return res.status(404).json({ error: "Application not found." });
  if (application.status !== "DECLINED") return res.status(409).json({ error: "Only declined applications may be appealed." });
  const decisionDate = application.reviewedAt ?? application.updatedAt;
  const deadline = new Date(decisionDate.getTime() + ADMISSION_APPEAL_WINDOW_DAYS * 24 * 60 * 60 * 1000);
  if (new Date() > deadline) return res.status(410).json({ error: "The 30-calendar-day appeal period has expired." });
  if (application.appeal) return res.status(409).json({ error: "Only one appeal may be submitted for an application." });
  const appeal = await prisma.admissionAppeal.create({
    data: { applicationId: application.id, applicantId: req.user!.id, grounds: parsed.data.grounds }
  });
  await audit(req, "ADMISSION_APPEAL_SUBMITTED", "AdmissionAppeal", appeal.id, { applicationId: application.id, discipline: application.discipline });
  return res.status(201).json({ appeal, deadline, message: "Your appeal has been recorded for a separate administrator review. Submission does not guarantee acceptance." });
}));

app.get("/api/admin/admission-appeals", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    status: z.enum(["PENDING", "UPHELD", "OVERTURNED"]).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(50),
    cursor: z.string().optional()
  }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid appeal queue parameters." });
  const appeals = await prisma.admissionAppeal.findMany({
    where: parsed.data.status ? { status: parsed.data.status } : {},
    take: parsed.data.limit,
    ...(parsed.data.cursor ? { skip: 1, cursor: { id: parsed.data.cursor } } : {}),
    include: {
      applicant: { select: { id: true, name: true, email: true } },
      application: { select: { id: true, discipline: true, status: true, personalStatement: true, reviewedAt: true, reviewer: { select: { name: true } } } },
      reviewer: { select: { id: true, name: true } }
    },
    orderBy: [{ submittedAt: "asc" }, { id: "asc" }]
  });
  return res.json({ appeals, nextCursor: appeals.length === parsed.data.limit ? appeals[appeals.length - 1]?.id : null });
}));

app.patch("/api/admin/admission-appeals/:appealId", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({
    status: z.enum(["UPHELD", "OVERTURNED"]),
    decisionNote: z.string().trim().min(50).max(2000)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Choose an appeal outcome and provide a decision note of at least 50 characters." });
  const existing = await prisma.admissionAppeal.findUnique({
    where: { id: req.params.appealId },
    include: { applicant: { select: { id: true, name: true, email: true, emailVerifiedAt: true } }, application: true }
  });
  if (!existing) return res.status(404).json({ error: "Admission appeal not found." });
  if (existing.status !== "PENDING") return res.status(409).json({ error: "This appeal has already been decided." });
  const result = await prisma.$transaction(async tx => {
    const appeal = await tx.admissionAppeal.update({
      where: { id: existing.id },
      data: { status: parsed.data.status, decisionNote: parsed.data.decisionNote, reviewedById: req.user!.id, reviewedAt: new Date() }
    });
    const application = parsed.data.status === "OVERTURNED"
      ? await tx.admissionApplication.update({ where: { id: existing.applicationId }, data: { status: "SUBMITTED", reviewedById: null, reviewedAt: null } })
      : existing.application;
    return { appeal, application };
  });
  await audit(req, "ADMISSION_APPEAL_DECIDED", "AdmissionAppeal", result.appeal.id, { applicationId: existing.applicationId, outcome: result.appeal.status });
  if (existing.applicant.emailVerifiedAt) {
    const message = parsed.data.status === "OVERTURNED"
      ? "Your appeal was upheld. The application has been reopened for a fresh admissions review; this is not an automatic acceptance."
      : "Your appeal was reviewed and the original admissions decision has been upheld.";
    const sent = await sendAdmissionNotification(existing.applicant.email, existing.applicant.name, "Nova admissions appeal decision", "Your admissions appeal has been reviewed", message);
    if (sent) await prisma.admissionApplication.update({ where: { id: existing.applicationId }, data: { decisionNotificationSentAt: new Date() } });
  }
  return res.json({ appeal: result.appeal, application: result.application, reopened: parsed.data.status === "OVERTURNED" });
}));


app.get("/api/admin/audit-events", authenticate, allowRoles("ADMIN"), asyncRoute(async (req, res) => {
  const parsed = z.object({ limit: z.coerce.number().int().min(1).max(100).default(50), cursor: z.string().optional() }).safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: "Invalid audit pagination parameters." });
  const events = await prisma.auditEvent.findMany({
    take: parsed.data.limit,
    ...(parsed.data.cursor ? { skip: 1, cursor: { id: parsed.data.cursor } } : {}),
    include: { actor: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" }
  });
  return res.json({ events, nextCursor: events.length === parsed.data.limit ? events[events.length - 1]?.id : null });
}));

app.use((err: unknown, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  void captureSentryException(err, req, { dsn: process.env.SENTRY_DSN, environment: process.env.SENTRY_ENVIRONMENT, release: process.env.SENTRY_RELEASE }).then(sent => { if (!sent && process.env.SENTRY_DSN) console.error("Sentry error event could not be delivered."); }).catch(() => undefined);
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") return res.status(409).json({ error: "A record with that unique value already exists." });
  return res.status(500).json({ error: "Unexpected server error." });
});

void verifyPrivateStorage().finally(async () => {
  try {
    await ensureForumCategories();
    console.log("Nova discussion spaces initialized.");
  } catch (error) {
    console.error("Nova discussion-space initialization failed; authenticated forum requests will retry it.", error);
  }
  app.listen(port, () => console.log(`Nova API listening on :${port}`));
});
