import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const port = 4179;
const base = `http://127.0.0.1:${port}`;
const suffix = Date.now().toString(36);
const learnerEmail = `nova-learner-${suffix}@example.test`;
const instructorEmail = `nova-instructor-${suffix}@example.test`;
const moderatorEmail = `nova-moderator-${suffix}@example.test`;
const password = "NovaIntegrationPass123!";
const storedObjects = new Map();
const deliveredMail = [];
const mailSecret = "nova-test-mail-secret";
const supportEmail = "support@example.test";
const storageServer = createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  if (url.pathname === "/mail" && req.method === "POST") {
    const chunks = [];
    for await (const chunk of req) chunks.push(Buffer.from(chunk));
    const payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (payload.secret !== mailSecret) { res.writeHead(401).end(); return; }
    deliveredMail.push(payload);
    res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ ok: true }));
    return;
  }
  const segments = url.pathname.split("/").filter(Boolean);
  const key = decodeURIComponent(segments.slice(1).join("/"));
  if (segments.length < 2 || !key) { res.writeHead(404).end(); return; }
  if (req.method === "PUT") {
    const chunks = [];
    for await (const chunk of req) chunks.push(Buffer.from(chunk));
    const bytes = Buffer.concat(chunks);
    storedObjects.set(key, { bytes, contentType: req.headers["content-type"] || "application/octet-stream" });
    res.writeHead(200, { etag: '"nova-test-object"' }).end();
    return;
  }
  const object = storedObjects.get(key);
  if (req.method === "HEAD") {
    if (!object) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "content-length": String(object.bytes.length), "content-type": object.contentType, etag: '"nova-test-object"' }).end();
    return;
  }
  if (req.method === "GET") {
    if (!object) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "content-length": String(object.bytes.length), "content-type": object.contentType, etag: '"nova-test-object"' });
    res.end(object.bytes);
    return;
  }
  if (req.method === "DELETE") {
    storedObjects.delete(key);
    res.writeHead(204).end();
    return;
  }
  res.writeHead(405).end();
});
await new Promise((resolve, reject) => {
  storageServer.once("error", reject);
  storageServer.listen(0, "127.0.0.1", resolve);
});
const storageAddress = storageServer.address();
if (!storageAddress || typeof storageAddress === "string") throw new Error("Local S3 test server did not bind.");
const server = spawn(process.execPath, ["dist/src/server.js"], {
  env: {
    ...process.env,
    PORT: String(port),
    FRONTEND_ORIGIN: "http://localhost:5173",
    GOOGLE_APPS_SCRIPT_MAIL_URL: `http://127.0.0.1:${storageAddress.port}/mail`,
    GOOGLE_APPS_SCRIPT_SHARED_SECRET: mailSecret,
    NOVA_SUPPORT_EMAIL: supportEmail,
    AWS_ACCESS_KEY_ID: "nova-test-access-key",
    AWS_SECRET_ACCESS_KEY: "nova-test-secret-key",
    AWS_ENDPOINT_URL_S3: `http://127.0.0.1:${storageAddress.port}`,
    AWS_REGION: "us-east-2",
    NOVA_STORAGE_BUCKET: "nova-test",
    AUTH_RATE_LIMIT_MAX: "100"
  },
  stdio: ["ignore", "pipe", "pipe"]
});
let serverOutput = "";
server.stdout.on("data", chunk => { serverOutput += chunk.toString(); });
server.stderr.on("data", chunk => { serverOutput += chunk.toString(); });

async function request(path, { token, method = "GET", body } = {}) {
  const response = await fetch(base + path, {
    method,
    headers: {
      ...(body ? { "content-type": "application/json" } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const raw = await response.text();
  let data = {};
  try { data = raw ? JSON.parse(raw) : {}; } catch {}
  if (!response.ok) throw new Error(`${method} ${path} failed (${response.status}): ${JSON.stringify(data)}`);
  return data;
}
function assert(condition, message) { if (!condition) throw new Error(message); }
async function runMaintenanceScript(script) {
  return new Promise((resolve, reject) => {
    const child = spawn("npm", ["run", script], { stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    child.stdout.on("data", chunk => { output += chunk.toString(); });
    child.stderr.on("data", chunk => { output += chunk.toString(); });
    child.once("error", reject);
    child.once("close", code => code === 0 ? resolve(output) : reject(new Error(`npm run ${script} failed with exit code ${code}:\n${output.slice(-8000)}`)));
  });
}

let learnerId;
let instructorId;
let moderatorId;
let outsiderId;
let completedUserId;
let courseId;
try {
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try {
      const health = await request("/api/health/ready");
      if (health.status === "ready" && health.database === "connected") { ready = true; break; }
    } catch {}
    if (server.exitCode !== null) throw new Error("API process exited early. " + serverOutput);
    await sleep(500);
  }
  assert(ready, "API did not become ready. " + serverOutput);
  const openapi = await request("/api/openapi.json");
  assert(openapi.openapi === "3.1.0" && openapi.info?.title === "Nova Learning Platform API", "The public OpenAPI endpoint must serve the Nova API contract.");
  const documentedOperations = Object.values(openapi.paths || {}).reduce((count, path) => count + Object.keys(path).filter(method => ["get", "post", "put", "patch", "delete"].includes(method)).length, 0);
  assert(documentedOperations === 103, "The OpenAPI contract must document all 103 public and protected REST operations; found " + documentedOperations + ".");

  const readiness = await request("/api/health/ready");
  assert(readiness.features?.privateStorageVerified === true, "The API must verify its S3-compatible object-storage connection during startup.");
  assert(readiness.features?.emailConfigured === true, "The configured test mail bridge must be detected by API readiness.");
  assert(readiness.features?.supportForwardingConfigured === true, "Support forwarding must be detected when a destination and mail bridge are configured.");

  const learner = await request("/api/auth/register", { method: "POST", body: { name: "Nova Test Learner", email: learnerEmail, password } });
  learnerId = learner.user.id;
  const newLearnerProfile = await request("/api/me/profile", { token: learner.token });
  assert(newLearnerProfile.onboardingRequired === true && newLearnerProfile.profile === null, "New learner accounts must be prompted to complete or skip onboarding.");
  const savedLearnerProfile = await request("/api/me/profile", { method: "PUT", token: learner.token, body: {
    intendedFaculty: "Computer Science", learningGoal: "CAREER_DEVELOPMENT", experienceLevel: "BEGINNER",
    weeklyStudyHours: 7, preferredLearningStyle: "HANDS_ON", timezone: "Africa/Accra"
  }});
  assert(savedLearnerProfile.onboardingRequired === false && savedLearnerProfile.profile.intendedFaculty === "Computer Science" && savedLearnerProfile.profile.weeklyStudyHours === 7, "Learner onboarding preferences must persist and complete onboarding.");
  const confirmedLearnerProfile = await request("/api/me/profile", { token: learner.token });
  assert(confirmedLearnerProfile.profile?.completedAt && confirmedLearnerProfile.onboardingRequired === false, "Completed learner onboarding must persist across authenticated requests.");
  const forgot = await request("/api/auth/forgot-password", { method: "POST", body: { email: learnerEmail } });
  assert(forgot.message && deliveredMail.length === 1, "Password recovery must dispatch through the configured mail bridge.");
  assert(deliveredMail[0].to === learnerEmail && deliveredMail[0].subject.includes("Reset your Nova password") && deliveredMail[0].html.includes("resetToken="), "The mail bridge must receive the correct recipient, subject and single-use reset link.");
  const instructor = await request("/api/auth/register", { method: "POST", body: { name: "Nova Test Instructor", email: instructorEmail, password } });
  instructorId = instructor.user.id;
  const outsider = await request("/api/auth/register", { method: "POST", body: { name: "Nova Test Outsider", email: `nova-outsider-${suffix}@example.test`, password } });
  const moderator = await request("/api/auth/register", { method: "POST", body: { name: "Nova Independent Moderator", email: moderatorEmail, password } });
  moderatorId = moderator.user.id;
  outsiderId = outsider.user.id;
  await prisma.user.update({ where: { id: instructorId }, data: { role: "INSTRUCTOR" } });
  const adminToken = outsider.token;
  const learnerToken = learner.token;
  await prisma.user.update({ where: { id: outsiderId }, data: { role: "ADMIN" } });
  const promotedModerator = await request("/api/admin/users/" + moderatorId + "/role", { method: "PATCH", token: adminToken, body: { role: "INSTRUCTOR" } });
  assert(promotedModerator.user.role === "INSTRUCTOR" && promotedModerator.user.emailVerifiedAt, "Administrators must be able to promote verified staff accounts to instructor.");
  await prisma.user.update({ where: { id: learnerId }, data: { emailVerifiedAt: null } });
  const unverifiedPromotion = await fetch(base + "/api/admin/users/" + learnerId + "/role", { method: "PATCH", headers: { authorization: "Bearer " + adminToken, "content-type": "application/json" }, body: JSON.stringify({ role: "INSTRUCTOR" }) });
  assert(unverifiedPromotion.status === 409, "Unverified accounts must not receive instructor privileges.");
  await prisma.user.update({ where: { id: learnerId }, data: { emailVerifiedAt: new Date() } });
  const instructorLogin = await request("/api/auth/login", { method: "POST", body: { email: instructorEmail, password } });
  const instructorToken = instructorLogin.token;
  const moderatorLogin = await request("/api/auth/login", { method: "POST", body: { email: moderatorEmail, password } });
  const moderatorToken = moderatorLogin.token;
  const supportMailResult = await request("/api/support", { method: "POST", token: learnerToken, body: {
    category: "OTHER", subject: "Mail bridge support integration", message: "Confirm that Nova support messages use the configured Google mail bridge."
  }});
  assert(supportMailResult.ticket?.id && supportMailResult.ticket.status === "OPEN" && supportMailResult.emailQueued === true && deliveredMail.length === 2, "Support requests must persist as open tickets and dispatch an optional email notification when configured.");
  assert(deliveredMail[1].to === supportEmail && deliveredMail[1].subject.includes("Mail bridge support integration") && deliveredMail[1].text.includes("configured Google mail bridge"), "The support mail bridge must receive the configured destination and support ticket content.");
  const ownSupportTickets = await request("/api/support/tickets", { token: learnerToken });
  assert(ownSupportTickets.tickets?.some(ticket => ticket.id === supportMailResult.ticket.id && ticket.messages.some(message => message.body.includes("configured Google mail bridge"))), "Learners must be able to view their own persistent support ticket and public message history.");

  const created = await request("/api/instructor/courses", { method: "POST", token: instructorToken, body: {
    slug: `integration-${suffix}`, year: 1, title: "Integration Test Programme",
    description: "A temporary programme used to validate Nova's core learning workflows.", published: false
  }});
  courseId = created.course.id;
  const instructorProgrammes = await request("/api/instructor/courses", { token: instructorToken });
  assert(instructorProgrammes.courses.some(item => item.id === courseId && item.instructorAssignments.some(assignment => assignment.instructor.id === instructorId)), "An instructor who creates a course must be assigned to it automatically and see the assignment.");
  const adminSupportAccessDenied = await fetch(base + "/api/admin/support/tickets", { headers: { authorization: "Bearer " + learnerToken } });
  assert(adminSupportAccessDenied.status === 403, "Learners must not access the administrator support queue.");
  const instructorSupportAccessDenied = await fetch(base + "/api/admin/support/tickets", { headers: { authorization: "Bearer " + instructorToken } });
  assert(instructorSupportAccessDenied.status === 403, "Instructors must not access the administrator support queue.");
  const supportTicketId = supportMailResult.ticket.id;
  const supportAssignment = await request("/api/admin/support/tickets/" + supportTicketId, { method: "PATCH", token: adminToken, body: { status: "IN_PROGRESS", priority: "HIGH", assignedToId: instructorId } });
  assert(supportAssignment.ticket.status === "IN_PROGRESS" && supportAssignment.ticket.priority === "HIGH" && supportAssignment.ticket.assignedTo.id === instructorId, "Administrators must be able to assign and prioritize a support ticket.");
  const assignedInstructorQueue = await request("/api/instructor/support/tickets", { token: instructorToken });
  assert(assignedInstructorQueue.tickets?.some(ticket => ticket.id === supportTicketId), "An instructor must see only support tickets explicitly assigned to them.");
  const instructorPublicReply = await request("/api/support/tickets/" + supportTicketId + "/messages", { method: "POST", token: instructorToken, body: { message: "I am the assigned instructor and will help resolve this course access issue." } });
  assert(instructorPublicReply.message?.author?.role === "INSTRUCTOR", "An assigned instructor must be able to send a learner-visible support reply.");

  await request("/api/support/tickets/" + supportTicketId + "/messages", { method: "POST", token: adminToken, body: { message: "Internal triage note: check the learner account verification state.", isInternal: true } });
  const learnerPrivateNoteAttempt = await fetch(base + "/api/support/tickets/" + supportTicketId + "/messages", { method: "POST", headers: { authorization: "Bearer " + learnerToken, "content-type": "application/json" }, body: JSON.stringify({ message: "Learners must not write internal staff notes.", isInternal: true }) });
  assert(learnerPrivateNoteAttempt.status === 403, "Learners must not create private internal support notes.");
  await request("/api/support/tickets/" + supportTicketId + "/messages", { method: "POST", token: adminToken, body: { message: "We have received your request and are reviewing the account issue." } });
  const learnerVisibleSupport = await request("/api/support/tickets", { token: learnerToken });
  const learnerTicket = learnerVisibleSupport.tickets.find(ticket => ticket.id === supportTicketId);
  assert(learnerTicket.status === "WAITING_FOR_LEARNER" && learnerTicket.messages.length === 3 && learnerTicket.messages.every(message => !message.isInternal), "Learners must see public replies but never internal support notes.");
  await request("/api/support/tickets/" + supportTicketId + "/messages", { method: "POST", token: learnerToken, body: { message: "Thank you. I have confirmed the account email and can sign in now." } });
  const instructorTicketAccess = await fetch(base + "/api/support/tickets/" + supportTicketId + "/messages", { method: "POST", headers: { authorization: "Bearer " + moderatorToken, "content-type": "application/json" }, body: JSON.stringify({ message: "This non-assigned instructor must not read or reply to the ticket." }) });
  assert(instructorTicketAccess.status === 404, "Non-assigned instructors must not access another learner support ticket.");
  const adminSupportQueue = await request("/api/admin/support/tickets?status=OPEN&q=" + encodeURIComponent("Mail bridge support integration"), { token: adminToken });
  const adminVisibleTicket = adminSupportQueue.tickets.find(ticket => ticket.id === supportTicketId);
  assert(adminVisibleTicket && adminVisibleTicket.messages.some(message => message.isInternal && message.body.includes("Internal triage note")), "Administrators must see internal notes in the support queue while learners cannot.");

  const ownAcademicRecord = await request("/api/me/academic-record", { token: learnerToken });
  assert(ownAcademicRecord.record?.learner?.id === learnerId && Array.isArray(ownAcademicRecord.record.courses) && ownAcademicRecord.record.disclaimer.includes("not an accredited"), "Learners must receive their own accurate, explicitly non-accredited learning record.");
  const academicCsvResponse = await fetch(base + "/api/me/academic-record?format=csv", { headers: { authorization: "Bearer " + learnerToken } });
  const academicCsv = await academicCsvResponse.text();
  const academicCsvPrefix = academicCsv.replace(/^\uFEFF/, "");
  assert(academicCsvResponse.ok && academicCsvResponse.headers.get("content-type")?.includes("text/csv") && academicCsvResponse.headers.get("content-disposition")?.includes("nova-learning-record.csv") && academicCsvPrefix.startsWith("\"Learner\""), "Academic CSV export failed: " + JSON.stringify({ status: academicCsvResponse.status, contentType: academicCsvResponse.headers.get("content-type"), disposition: academicCsvResponse.headers.get("content-disposition"), prefix: academicCsv.slice(0, 80) }));
  const learnerAdminRecordDenied = await fetch(base + "/api/admin/learners/" + learnerId + "/academic-record", { headers: { authorization: "Bearer " + learnerToken } });
  assert(learnerAdminRecordDenied.status === 403, "Learners must not access the administrator academic-record endpoint.");
  const administratorAcademicRecord = await request("/api/admin/learners/" + learnerId + "/academic-record", { token: adminToken });
  assert(administratorAcademicRecord.record?.learner?.id === learnerId, "Administrators must be able to inspect an individual learner record through the audit-logged endpoint.");
  const assignmentsBefore = await request(`/api/admin/courses/${courseId}/instructors`, { token: adminToken });
  assert(assignmentsBefore.assignments.some(item => item.instructor.id === instructorId), "Administrators must be able to inspect course instructor assignments.");
  await request(`/api/admin/courses/${courseId}/instructors/${instructorId}`, { method: "DELETE", token: adminToken });
  const forbiddenLesson = await fetch(base + `/api/instructor/courses/${courseId}/lessons`, { method: "POST", headers: { authorization: "Bearer " + instructorToken, "content-type": "application/json" }, body: JSON.stringify({ title: "Unauthorized lesson", summary: "This attempt must be rejected because the instructor has been unassigned." }) });
  assert(forbiddenLesson.status === 403, "An unassigned instructor must not create lessons in a course.");
  await request(`/api/admin/courses/${courseId}/instructors`, { method: "POST", token: adminToken, body: { instructorId } });
  await request(`/api/admin/courses/${courseId}/instructors`, { method: "POST", token: adminToken, body: { instructorId: moderatorId } });
  const invalidAssignment = await fetch(base + `/api/admin/courses/${courseId}/instructors`, { method: "POST", headers: { authorization: "Bearer " + adminToken, "content-type": "application/json" }, body: JSON.stringify({ instructorId: learner.user.id }) });
  assert(invalidAssignment.status === 400, "Administrators must not be able to assign learner accounts as instructors.");
  const reassignedProgrammes = await request("/api/instructor/courses", { token: instructorToken });
  assert(reassignedProgrammes.courses.some(item => item.id === courseId), "An instructor must regain programme visibility after the administrator restores the assignment.");
  const draftResource = await request(`/api/instructor/courses/${courseId}/resources`, { method: "POST", token: instructorToken, body: {
    title: "Integration open textbook", description: "A persistent course resource used to verify instructor resource management.",
    url: "https://example.org/nova-integration-textbook", kind: "Open textbook", access: "Open access",
    note: "Test resource; not a real course recommendation.", published: false
  }});
  assert(draftResource.resource?.published === false && draftResource.resource?.courseId === courseId, "Instructors must be able to create unpublished course resources.");
  const learnerResourceAccess = await fetch(base + `/api/instructor/courses/${courseId}/resources`, { headers: { authorization: "Bearer " + learnerToken } });
  assert(learnerResourceAccess.status === 403, "Learners must not access the instructor resource-management endpoint.");
  const insecureResource = await fetch(base + `/api/instructor/courses/${courseId}/resources`, { method: "POST", headers: { authorization: "Bearer " + instructorToken, "content-type": "application/json" }, body: JSON.stringify({ title: "Insecure resource", description: "This URL must be rejected because it is not encrypted.", url: "http://example.org/resource", kind: "Article", access: "Open access" }) });
  assert(insecureResource.status === 400, "Instructor resource creation must reject non-HTTPS URLs.");
  const instructorResources = await request(`/api/instructor/courses/${courseId}/resources`, { token: instructorToken });
  assert(instructorResources.resources?.some(item => item.id === draftResource.resource.id), "Instructor resource list must include unpublished drafts.");
  const forumSpaces = await request('/api/forums', { token: learnerToken });
  assert(forumSpaces.categories?.some(item => item.slug === 'university-commons') && forumSpaces.categories?.some(item => item.slug === 'computer-science') && forumSpaces.categories?.some(item => item.slug === 'physics') && forumSpaces.categories?.some(item => item.slug === 'chemistry'), 'The forum directory must include Commons and distinct faculty spaces for Physics and Chemistry.');
  const instructorForumSpaces = await request('/api/forums', { token: instructorToken });
  const courseForumSlug = 'course-' + created.course.slug;
  assert(instructorForumSpaces.categories?.some(item => item.slug === courseForumSlug), 'Assigned faculty must be able to discover their course discussion spaces.');
  await request('/api/forums/' + courseForumSlug + '/threads', { token: instructorToken });
  await prisma.user.update({ where: { id: outsiderId }, data: { role: "INSTRUCTOR" } });
  const unassignedInstructorLogin = await request("/api/auth/login", { method: "POST", body: { email: `nova-outsider-${suffix}@example.test`, password } });
  const unassignedInstructorToken = unassignedInstructorLogin.token;
  const unassignedForumSpaces = await request("/api/forums", { token: unassignedInstructorToken });
  assert(!unassignedForumSpaces.categories?.some(item => item.slug === courseForumSlug), "Unassigned instructors must not discover another instructor's course discussion space.");
  const unassignedForumAccess = await fetch(base + "/api/forums/" + courseForumSlug + "/threads", { headers: { authorization: "Bearer " + unassignedInstructorToken } });
  assert(unassignedForumAccess.status === 403, "Unassigned instructors must not read another instructor's course discussions.");
  await prisma.user.update({ where: { id: outsiderId }, data: { role: "ADMIN" } });
  assert(!forumSpaces.categories?.some(item => item.slug === courseForumSlug), 'Learners must not see course discussion spaces before enrolment.');
  const adminEnrollment = await prisma.enrollment.create({ data: { userId: learnerId, courseId } });
  const adminEnrollmentList = await request(`/api/admin/enrollments?courseId=${courseId}&status=ACTIVE&q=${encodeURIComponent(learnerEmail)}`, { token: adminToken });
  assert(adminEnrollmentList.enrollments?.some(item => item.id === adminEnrollment.id && item.user.email === learnerEmail && item.course.id === courseId), "Administrators must be able to search enrolments by learner and programme.");
  const learnerEnrollmentAccess = await fetch(base + "/api/admin/enrollments", { headers: { authorization: "Bearer " + learnerToken } });
  assert(learnerEnrollmentAccess.status === 403, "Learners must not access university-wide enrolment administration.");
  await request(`/api/admin/enrollments/${adminEnrollment.id}/status`, { method: "PATCH", token: adminToken, body: { status: "WITHDRAWN" } });
  const withdrawnEnrollment = await request(`/api/admin/enrollments?courseId=${courseId}&status=WITHDRAWN`, { token: adminToken });
  assert(withdrawnEnrollment.enrollments?.some(item => item.id === adminEnrollment.id), "Administrators must be able to withdraw an enrolment and inspect its updated status.");
  await request(`/api/admin/enrollments/${adminEnrollment.id}/status`, { method: "PATCH", token: adminToken, body: { status: "ACTIVE" } });
  const reactivatedEnrollment = await prisma.enrollment.findUnique({ where: { id: adminEnrollment.id } });
  assert(reactivatedEnrollment?.status === "ACTIVE", "Administrators must be able to reactivate a withdrawn enrolment.");
  const firstYearCs = await prisma.course.findFirst({ where: { discipline: "Computer Science", year: 1, published: true } });
  assert(firstYearCs?.id, "The published Computer Science Year 1 programme must exist for admissions acceptance tests.");
  const missingAdmissionsConsent = await fetch(base + "/api/admissions/applications", { method: "POST", headers: { authorization: "Bearer " + learnerToken, "content-type": "application/json" }, body: JSON.stringify({ discipline: "Computer Science", personalStatement: "This application must be rejected because the learner has not acknowledged the eligibility and privacy notices." }) });
  assert(missingAdmissionsConsent.status === 400, "Admissions applications must not be accepted without explicit eligibility and privacy acknowledgements.");
  const admission = await request("/api/admissions/applications", { method: "POST", token: learnerToken, body: {
    discipline: "Computer Science",
    personalStatement: "I want to study computer science because I am interested in understanding how software systems are designed, tested and used to solve practical problems. I am prepared to build foundations in mathematics, programming and responsible research.",
    priorLearning: "Independent Python study and introductory programming exercises.",
    accessibilityRequest: "Provide captions for recorded lectures.",
    eligibilityAcknowledged: true,
    privacyAcknowledged: true
  }});
  assert(admission.application?.status === "SUBMITTED" && admission.application.eligibilityAcknowledgedAt && admission.application.privacyAcknowledgedAt && admission.application.privacyNoticeVersion === "2026-12-14-v1" && admission.application.accessibilityRequest === "Provide captions for recorded lectures.", "A learner must submit a free application with recorded consent and optional accessibility requests.");
  const myApplications = await request("/api/admissions/me", { token: learnerToken });
  assert(myApplications.applications?.some(item => item.id === admission.application.id && item.adminNotes === undefined) && myApplications.appealWindowDays === 30, "Learners must see their own application status and the published appeal window without private administrator notes.");
  const adminApplications = await request("/api/admin/admissions?status=SUBMITTED&q=" + encodeURIComponent(learnerEmail), { token: adminToken });
  assert(adminApplications.applications?.some(item => item.id === admission.application.id), "Administrators must be able to search submitted applications.");
  const reviewingApplication = await request("/api/admin/admissions/" + admission.application.id, { method: "PATCH", token: adminToken, body: { status: "REVIEWING", adminNotes: "Application received for academic review." } });
  assert(reviewingApplication.application?.status === "REVIEWING", "Administrators must be able to move an application into review.");
  const acceptedApplication = await request("/api/admin/admissions/" + admission.application.id, { method: "PATCH", token: adminToken, body: { status: "ACCEPTED", adminNotes: "Accepted for the published Year 1 pathway." } });
  assert(acceptedApplication.application?.status === "ACCEPTED" && acceptedApplication.enrolledCourseId === firstYearCs.id, "Acceptance must activate the applicant's Year 1 faculty enrolment.");
  const admissionEnrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: learnerId, courseId: firstYearCs.id } } });
  assert(admissionEnrollment?.status === "ACTIVE", "Accepted applicants must receive an active Year 1 enrolment.");
  const duplicateAdmission = await fetch(base + "/api/admissions/applications", { method: "POST", headers: { authorization: "Bearer " + learnerToken, "content-type": "application/json" }, body: JSON.stringify({ discipline: "Computer Science", personalStatement: "This duplicate application must be rejected because an accepted application already exists for this faculty. The learner should use their existing academic record instead.", eligibilityAcknowledged: true, privacyAcknowledged: true }) });
  assert(duplicateAdmission.status === 409, "Learners must not submit duplicate active applications to the same faculty.");
  const physicsApplication = await request("/api/admissions/applications", { method: "POST", token: learnerToken, body: { discipline: "Physics", personalStatement: "I want to study physics to understand matter, energy and the mathematical models that describe natural phenomena. I am ready to develop my quantitative reasoning and learn to evaluate experimental evidence carefully.", eligibilityAcknowledged: true, privacyAcknowledged: true } });
  await request("/api/admin/admissions/" + physicsApplication.application.id, { method: "PATCH", token: adminToken, body: { status: "DECLINED", adminNotes: "The initial review requires a clearer explanation of the applicant's proposed study plan." } });
  const appealSubmission = await request("/api/admissions/applications/" + physicsApplication.application.id + "/appeal", { method: "POST", token: learnerToken, body: { grounds: "I am appealing because the decision did not account for the independent physics study and mathematics projects described in my application. I can provide additional evidence of my preparation and believe the initial review may have overlooked the documented work and the open-entry policy." } });
  assert(appealSubmission.appeal?.status === "PENDING", "A learner must be able to appeal a declined application within the 30-day window.");
  const adminAppeals = await request("/api/admin/admission-appeals?status=PENDING", { token: adminToken });
  assert(adminAppeals.appeals?.some(item => item.id === appealSubmission.appeal.id), "Administrators must be able to review pending admission appeals.");
  const appealDecision = await request("/api/admin/admission-appeals/" + appealSubmission.appeal.id, { method: "PATCH", token: adminToken, body: { status: "OVERTURNED", decisionNote: "The appeal identifies relevant preparation evidence that was not sufficiently considered during the original review. The application is reopened for a fresh and independent admissions assessment." } });
  assert(appealDecision.reopened === true && appealDecision.application.status === "SUBMITTED", "Overturning an appeal must reopen the application without automatically accepting it.");
  await request("/api/admin/admissions/" + physicsApplication.application.id, { method: "PATCH", token: adminToken, body: { status: "ACCEPTED", adminNotes: "Fresh review completed after the appeal; accepted for the published Year 1 pathway." } });
  const appealedApplication = await request("/api/admissions/me", { token: learnerToken });
  assert(appealedApplication.applications?.some(item => item.id === physicsApplication.application.id && item.status === "ACCEPTED" && item.appeal?.status === "OVERTURNED"), "Learners must see the final application and appeal outcomes.");
  const duplicateAppeal = await fetch(base + "/api/admissions/applications/" + physicsApplication.application.id + "/appeal", { method: "POST", headers: { authorization: "Bearer " + learnerToken, "content-type": "application/json" }, body: JSON.stringify({ grounds: "A second appeal should not be allowed for the same application because the policy permits one appeal only and the previous appeal has already been decided." }) });
  assert(duplicateAppeal.status === 409, "An application must not receive a second appeal.");
  const biologyApplication = await request("/api/admissions/applications", { method: "POST", token: learnerToken, body: { discipline: "Biology", personalStatement: "I want to study biology to understand living systems, ecology, evolution and the experimental methods used to investigate life. I am prepared to work through the foundational science and practical exercises.", eligibilityAcknowledged: true, privacyAcknowledged: true } });
  await request("/api/admissions/applications/" + biologyApplication.application.id + "/withdraw", { method: "PATCH", token: learnerToken });
  const withdrawnApplication = await request("/api/admissions/me", { token: learnerToken });
  assert(withdrawnApplication.applications?.some(item => item.id === biologyApplication.application.id && item.status === "WITHDRAWN"), "Learners must be able to withdraw a pending application.");
  const learnerAdmissionsAccess = await fetch(base + "/api/admin/admissions", { headers: { authorization: "Bearer " + learnerToken } });
  assert(learnerAdmissionsAccess.status === 403, "Learners must not access the administrator admissions queue.");
  const learnerAppealsAccess = await fetch(base + "/api/admin/admission-appeals", { headers: { authorization: "Bearer " + learnerToken } });
  assert(learnerAppealsAccess.status === 403, "Learners must not access the administrator appeals queue.");

  const instructorApplicationAccess = await fetch(base + "/api/admissions/applications", { method: "POST", headers: { authorization: "Bearer " + instructorToken, "content-type": "application/json" }, body: JSON.stringify({ discipline: "Physics", personalStatement: "This instructor application must be rejected because faculty applications are reserved for learner accounts." }) });
  assert(instructorApplicationAccess.status === 403, "Instructor accounts must not submit learner admissions applications.");
  const invalidCompletionOverride = await fetch(base + `/api/admin/enrollments/${adminEnrollment.id}/status`, { method: "PATCH", headers: { authorization: "Bearer " + adminToken, "content-type": "application/json" }, body: JSON.stringify({ status: "COMPLETED" }) });
  assert(invalidCompletionOverride.status === 400, "Administrators must not bypass academic completion and mastery requirements by manually marking a course complete.");
  const completedUser = await prisma.user.create({ data: { name: "Nova Completed Test Learner", email: `nova-completed-${suffix}@example.test`, passwordHash: "integration-test-only-hash" } });
  completedUserId = completedUser.id;
  const completedEnrollment = await prisma.enrollment.create({ data: { userId: completedUser.id, courseId, status: "COMPLETED", completedAt: new Date() } });
  const completedWithdrawal = await fetch(base + `/api/admin/enrollments/${completedEnrollment.id}/status`, { method: "PATCH", headers: { authorization: "Bearer " + adminToken, "content-type": "application/json" }, body: JSON.stringify({ status: "WITHDRAWN" }) });
  assert(completedWithdrawal.status === 409, "Administrators must not silently overwrite an academically completed enrolment.");
  await prisma.user.update({ where: { id: outsiderId }, data: { role: "LEARNER" } });


  const skippedProfile = await request("/api/me/profile", { token: outsider.token });
  assert(skippedProfile.onboardingRequired === true, "A second new learner must still require onboarding.");
  const skipResult = await request("/api/me/onboarding/skip", { method: "POST", token: outsider.token });
  assert(skipResult.onboardingRequired === false && skipResult.profile.skippedAt, "Learners must be able to skip onboarding without losing access to the platform.");
  const skippedProfileReloaded = await request("/api/me/profile", { token: outsider.token });
  assert(skippedProfileReloaded.onboardingRequired === false && skippedProfileReloaded.profile.skippedAt, "A skipped onboarding choice must persist across sessions.");
  const policyBefore = await request('/api/forums/policy', { token: learnerToken });
  assert(policyBefore.accepted === false && policyBefore.policyVersion, "New members must see the current community policy as not yet accepted.");
  const blockedThread = await fetch(base + "/api/forums/university-commons/threads", { method: "POST", headers: { authorization: "Bearer " + learnerToken, "content-type": "application/json" }, body: JSON.stringify({ title: "Blocked until policy acceptance", body: "This post must be rejected until the learner accepts the community rules." }) });
  assert(blockedThread.status === 428, "The server must block discussion posting until the code of conduct is accepted.");
  await request("/api/forums/policy/accept", { method: "POST", token: learnerToken });
  const policyAfter = await request("/api/forums/policy", { token: learnerToken });
  assert(policyAfter.accepted === true, "The API must persist the current policy acceptance.");
  const forumThread = await request('/api/forums/university-commons/threads', { method: 'POST', token: learnerToken, body: { title: 'Integration discussion thread', body: 'A substantive integration-test post to verify forum persistence and moderation.' } });
  const blockedReply = await fetch(base + "/api/forums/university-commons/threads/" + forumThread.thread.id + "/replies", { method: "POST", headers: { authorization: "Bearer " + instructorToken, "content-type": "application/json" }, body: JSON.stringify({ body: "This reply must be blocked until the instructor accepts the policy." }) });
  assert(blockedReply.status === 428, "The server must block replies from members who have not accepted the current code of conduct.");
  const forumReply = await request('/api/forums/university-commons/threads/' + forumThread.thread.id + '/replies', { method: 'POST', token: learnerToken, body: { body: 'A constructive reply used to validate the Nova discussion workflow.' } });
  await request('/api/forums/reports', { method: 'POST', token: learnerToken, body: { targetType: 'REPLY', targetId: forumReply.reply.id, reason: 'Integration report to test moderator review workflow.' } });
  const instructorReports = await fetch(base + '/api/forums/moderation/reports', { headers: { authorization: 'Bearer ' + instructorToken } });
  assert(instructorReports.status === 403, 'Instructor accounts must not access the administrator-only moderation queue.');
  const instructorModeration = await fetch(base + '/api/forums/threads/' + forumThread.thread.id + '/moderation', { method: 'PATCH', headers: { authorization: 'Bearer ' + instructorToken, 'content-type': 'application/json' }, body: JSON.stringify({ action: 'pin' }) });
  assert(instructorModeration.status === 403, 'Instructor accounts must not receive global forum moderation privileges.');
  await prisma.user.update({ where: { id: instructorId }, data: { role: 'ADMIN' } });
  const forumAdminToken = instructorToken;
  const moderationQueue = await request('/api/forums/moderation/reports', { token: forumAdminToken });
  assert(moderationQueue.reports?.some(item => item.id), 'Administrators must be able to review reported discussion content.');
  await request('/api/forums/replies/' + forumReply.reply.id + '/moderation', { method: 'PATCH', token: forumAdminToken, body: { action: 'hide' } });
  const forumAfterHide = await request('/api/forums/university-commons/threads/' + forumThread.thread.id, { token: learnerToken });
  assert(forumAfterHide.thread.replies.some(item => item.id === forumReply.reply.id && item.status === "HIDDEN"), 'Authors must be able to see their own hidden replies so they can appeal moderation.');
  const replyAppeal = await request('/api/forums/appeals', { method: 'POST', token: learnerToken, body: { targetType: 'REPLY', targetId: forumReply.reply.id, grounds: 'I am appealing the removal of this reply because it was a constructive response to the original academic discussion. The text did not contain harassment, personal information or prohibited material, and I believe the moderation action may have misunderstood the context. Please review the full thread and the relevant code of conduct.' } });
  assert(replyAppeal.appeal?.status === 'PENDING', 'Authors must be able to appeal hidden replies.');
  const pendingForumAppeals = await request('/api/forums/moderation/appeals?status=PENDING', { token: forumAdminToken });
  assert(pendingForumAppeals.appeals?.some(item => item.id === replyAppeal.appeal.id), 'Administrators must be able to review pending forum appeals.');
  await request('/api/forums/moderation/appeals/' + replyAppeal.appeal.id, { method: 'PATCH', token: forumAdminToken, body: { status: 'UPHELD', decisionNote: 'The moderation action is upheld because the reply breached the published community conduct rule after contextual review. The decision and grounds have been recorded for the author.' } });
  const replyAppeals = await request('/api/forums/my-appeals', { token: learnerToken });
  assert(replyAppeals.appeals?.some(item => item.id === replyAppeal.appeal.id && item.status === 'UPHELD' && item.decisionNote), 'Learners must be able to see their own appeal outcomes and reasoned decisions.');
  await request('/api/forums/threads/' + forumThread.thread.id + '/moderation', { method: 'PATCH', token: forumAdminToken, body: { action: 'lock' } });
  const lockedReply = await fetch(base + '/api/forums/university-commons/threads/' + forumThread.thread.id + '/replies', { method: 'POST', headers: { authorization: 'Bearer ' + learnerToken, 'content-type': 'application/json' }, body: JSON.stringify({ body: 'This reply must be blocked because the thread is locked.' }) });
  assert(lockedReply.status === 423, 'Locked discussions must reject new replies.');
  await request('/api/forums/threads/' + forumThread.thread.id + '/moderation', { method: 'PATCH', token: forumAdminToken, body: { action: 'hide' } });
  const hiddenThread = await fetch(base + '/api/forums/university-commons/threads/' + forumThread.thread.id, { headers: { authorization: 'Bearer ' + learnerToken } });
  assert(hiddenThread.status === 200 && (await hiddenThread.json()).thread.status === 'HIDDEN', 'Authors must retain access to their own hidden discussions to exercise appeal rights.');
  const outsiderHiddenThread = await fetch(base + '/api/forums/university-commons/threads/' + forumThread.thread.id, { headers: { authorization: 'Bearer ' + outsider.token } });
  assert(outsiderHiddenThread.status === 404, 'Other learners must not see hidden discussion content.');
  const threadAppeal = await request('/api/forums/appeals', { method: 'POST', token: learnerToken, body: { targetType: 'THREAD', targetId: forumThread.thread.id, grounds: 'I am appealing the decision to hide my discussion thread. It was created to discuss course integration and included no personal attacks, unsafe instructions or private information. I believe the moderator may have interpreted the title without the full educational context. Please review the post and explain the specific rule that was breached.' } });
  assert(threadAppeal.appeal?.status === 'PENDING', 'Authors must be able to appeal hidden discussion threads.');
  const learnerForumAppealsAccess = await fetch(base + '/api/forums/moderation/appeals', { headers: { authorization: 'Bearer ' + learnerToken } });
  assert(learnerForumAppealsAccess.status === 403, 'Learners must not access the administrator forum appeal queue.');
  const threadAppealDecision = await request('/api/forums/moderation/appeals/' + threadAppeal.appeal.id, { method: 'PATCH', token: forumAdminToken, body: { status: 'OVERTURNED', decisionNote: 'The appeal is upheld because the discussion topic is educational and the review found no clear code-of-conduct breach. The thread has been restored and the decision has been recorded.' } });
  assert(threadAppealDecision.restored === true, 'Overturning a forum appeal must restore the moderated content.');
  const restoredThread = await request('/api/forums/university-commons/threads/' + forumThread.thread.id, { token: learnerToken });
  assert(restoredThread.thread.status === 'PUBLISHED', 'An overturned appeal must restore the discussion.');
  const duplicateForumAppeal = await fetch(base + '/api/forums/appeals', { method: 'POST', headers: { authorization: 'Bearer ' + learnerToken, 'content-type': 'application/json' }, body: JSON.stringify({ targetType: 'THREAD', targetId: forumThread.thread.id, grounds: 'This second appeal should not be accepted because only one appeal may be submitted for the same content item.' }) });
  assert(duplicateForumAppeal.status === 409, 'A forum content item must not receive a second appeal.');
  await prisma.user.update({ where: { id: instructorId }, data: { role: 'INSTRUCTOR' } });
  const lesson = await request(`/api/instructor/courses/${courseId}/lessons`, { method: "POST", token: instructorToken, body: {
    title: "Integration lesson", summary: "A valid lesson summary for testing.", body: "Test lesson body.", published: true, requiresPracticalEvidence: true, masteryThreshold: 90
  }});
  const secondLesson = await request(`/api/instructor/courses/${courseId}/lessons`, { method: "POST", token: instructorToken, body: {
    title: "Second integration lesson", summary: "A second published lesson for certificate evidence coverage.", body: "Second test lesson body.", published: true
  }});
  const assignment = await request(`/api/instructor/courses/${courseId}/assignments`, { method: "POST", token: instructorToken, body: {
    title: "Integration assignment", instructions: "Write a short response to validate submission and grading.", maxPoints: 10, published: true, requiresModeration: true
  }});
  const moderationAssignment = await request(`/api/instructor/courses/${courseId}/assignments`, { method: "POST", token: instructorToken, body: {
    title: "Independent moderation assignment", instructions: "Submit a practical response that requires independent second-marker review.", maxPoints: 10, published: true, requiresModeration: true
  }});
  const attachmentAssignment = await request(`/api/instructor/courses/${courseId}/assignments`, { method: "POST", token: instructorToken, body: {
    title: "Document upload integration assignment", instructions: "Submit the supplied test document.", maxPoints: 10, published: true
  }});
  const quiz = await request(`/api/instructor/courses/${courseId}/quizzes`, { method: "POST", token: instructorToken, body: {
    title: "Integration quiz", description: "A one-question integration quiz.", published: true, lessonId: lesson.lesson.id, passingScore: 80,
    questions: [{ prompt: "Which value is correct?", options: ["A", "B"], correctAnswer: "A", explanation: "A is correct.", points: 17 }, { prompt: "Which statement is correct?", options: ["A", "B"], correctAnswer: "A", explanation: "A is also correct.", points: 3 }]
  }});
  await request(`/api/instructor/courses/${courseId}`, { method: "PATCH", token: instructorToken, body: { published: true } });
  await request(`/api/instructor/resources/${draftResource.resource.id}`, { method: "PATCH", token: instructorToken, body: { published: true } });
  const resourceCourseDetail = await request(`/api/courses/${courseId}`);
  assert(resourceCourseDetail.course?.resources?.some(item => item.id === draftResource.resource.id), "Published course detail must expose instructor-published resources.");
  await request(`/api/instructor/resources/${draftResource.resource.id}`, { method: "DELETE", token: instructorToken });
  const resourceAfterDelete = await request(`/api/courses/${courseId}`);
  assert(!resourceAfterDelete.course?.resources?.some(item => item.id === draftResource.resource.id), "Deleted instructor resources must disappear from public course details.");
  const catalogue = await request("/api/courses");
  const prerequisiteEdges = await prisma.coursePrerequisite.findMany({ include: { course: { select: { discipline: true, slug: true } }, prerequisite: { select: { slug: true } } } });
  const publishedFacultyEdges = prerequisiteEdges.filter(item => !item.course.slug.startsWith("language-") && item.course.slug !== "cs-digital-forensics-foundation");
  assert(publishedFacultyEdges.length === 64, "The nine published faculty pathways must retain their 64 verified course-level prerequisite edges; found " + publishedFacultyEdges.length + ".");
  assert(publishedFacultyEdges.filter(item => item.course.discipline !== "Computer Science").length === 48, "All eight non-CS faculties must retain six year-to-year progression links each.");
  const expectedFrenchPairs = [
    ["language-french-a2", "language-french-a1"],
    ["language-french-b1", "language-french-a2"],
    ["language-french-b2", "language-french-b1"],
    ["language-french-c1", "language-french-b2"],
    ["language-french-c2", "language-french-c1"]
  ];
  const frenchEdges = prerequisiteEdges.filter(item => item.course.slug.startsWith("language-french-"));
  assert(frenchEdges.length === expectedFrenchPairs.length, "French A1-C2 must have five staged prerequisite edges before publication.");
  for (const [courseSlug, prerequisiteSlug] of expectedFrenchPairs) {
    assert(frenchEdges.some(item => item.course.slug === courseSlug && item.prerequisite.slug === prerequisiteSlug), "Missing French progression edge: " + prerequisiteSlug + " -> " + courseSlug);
  }
  const arabicPairs = [
    ["language-arabic-a2", "language-arabic-msa"],
    ["language-arabic-b1", "language-arabic-a2"],
    ["language-arabic-b2", "language-arabic-b1"],
    ["language-arabic-c1", "language-arabic-b2"],
    ["language-arabic-c2", "language-arabic-c1"]
  ];
  const arabicEdges = prerequisiteEdges.filter(item => item.course.slug.startsWith("language-arabic-"));
  assert(arabicEdges.length === arabicPairs.length, "Arabic MSA A1-C2 must have five progression edges.");
  for (const [courseSlug, prerequisiteSlug] of arabicPairs) {
    assert(arabicEdges.some(item => item.course.slug === courseSlug && item.prerequisite.slug === prerequisiteSlug), "Missing Arabic MSA progression edge: " + prerequisiteSlug + " -> " + courseSlug);
  }
  const mandarinPairs = [
    ["language-mandarin-a2", "language-mandarin-beginner"],
    ["language-mandarin-b1", "language-mandarin-a2"],
    ["language-mandarin-b2", "language-mandarin-b1"],
    ["language-mandarin-c1", "language-mandarin-b2"],
    ["language-mandarin-c2", "language-mandarin-c1"]
  ];
  const mandarinEdges = prerequisiteEdges.filter(item => item.course.slug.startsWith("language-mandarin-"));
  assert(mandarinEdges.length === mandarinPairs.length, "Mandarin A1-C2 must have five progression edges.");
  for (const [courseSlug, prerequisiteSlug] of mandarinPairs) {
    assert(mandarinEdges.some(item => item.course.slug === courseSlug && item.prerequisite.slug === prerequisiteSlug), "Missing Mandarin progression edge: " + prerequisiteSlug + " -> " + courseSlug);
  }
  const forensicPrerequisite = prerequisiteEdges.find(item => item.course.slug === "cs-digital-forensics-foundation");
  assert(forensicPrerequisite?.prerequisite.slug === "year-5-cloud-computing-distributed-systems", "Digital forensics must build on the canonical Year 5 Computer Science foundation.");
  const provisionalLanguageSlugs = [
    "language-french-a1", "language-french-a2", "language-french-b1", "language-french-b2", "language-french-c1", "language-french-c2",
    "language-arabic-msa", "language-arabic-a2", "language-arabic-b1", "language-arabic-b2", "language-arabic-c1", "language-arabic-c2",
    "language-mandarin-beginner", "language-mandarin-a2", "language-mandarin-b1", "language-mandarin-b2", "language-mandarin-c1", "language-mandarin-c2",
    "cs-digital-forensics-foundation"
  ];
  for (const slug of provisionalLanguageSlugs) {
    const provisionalCourse = catalogue.courses?.find(item => item.slug === slug);
    assert(provisionalCourse, "The provisional catalogue must expose " + slug + ".");
    assert(provisionalCourse.lessons?.length === 20, slug + " must expose twenty published daily lessons.");
  }
  const year2Readiness = await request("/api/courses/year-2-programming-data-structures/readiness", { token: learnerToken });
  assert(year2Readiness.readiness?.some(item => item.course.slug === "year-1-programming-foundations" && item.blocking === false), "Year 2 must expose its Year 1 preparation as non-blocking learner guidance.");
  assert(year2Readiness.enrolmentBlocked === false, "Ordinary year-to-year readiness recommendations must never block enrolment.");
  const unauthenticatedReadiness = await fetch(base + "/api/courses/year-2-programming-data-structures/readiness");
  assert(unauthenticatedReadiness.status === 401, "Learner-specific prerequisite mastery must require authentication.");
  const year7Core = catalogue.courses?.find(course => course.slug === "year-7-common-research-capstone");
  const year7Studios = catalogue.courses?.filter(course => course.slug.startsWith("year-7-track-")) || [];
  assert(year7Core?.lessons?.length === 20, "Year 7 common core must publish twenty daily lessons.");
  assert(year7Studios.length === 5 && year7Studios.every(course => course.lessons?.length === 10), "Year 7 must publish five separate ten-day specialist studios, not one combined elective sequence.");
  const prematureStudioEnrollment = await fetch(base + "/api/courses/year-7-track-a-enterprise-databases/enroll", { method: "POST", headers: { authorization: "Bearer " + learnerToken } });
  assert(prematureStudioEnrollment.status === 403, "Learners must enrol in and complete the common core before specialist enrolment.");
  await request("/api/courses/year-7-common-research-capstone/enroll", { method: "POST", token: learnerToken });
  const coreReadiness = await request("/api/courses/year-7-track-a-enterprise-databases/readiness", { token: learnerToken });
  assert(coreReadiness.enrolmentBlocked === true && coreReadiness.readiness.some(item => item.course.slug === "year-7-common-research-capstone" && item.blocking), "A specialist studio must clearly report the enforced shared-core prerequisite before mastery is complete.");
  const unmasteredStudioEnrollment = await fetch(base + "/api/courses/year-7-track-a-enterprise-databases/enroll", { method: "POST", headers: { authorization: "Bearer " + learnerToken } });
  assert(unmasteredStudioEnrollment.status === 403, "Enrolling in the common core alone must not bypass its twenty mastery checks.");
  await prisma.lessonMastery.createMany({ data: year7Core.lessons.map(lesson => ({ userId: learnerId, lessonId: lesson.id, assessmentScore: 100, passingScore: 80 })), skipDuplicates: true });
  const readyStudio = await request("/api/courses/year-7-track-a-enterprise-databases/readiness", { token: learnerToken });
  assert(readyStudio.enrolmentBlocked === false && readyStudio.readiness.some(item => item.course.slug === "year-7-common-research-capstone" && item.status === "COMPLETED"), "Passing all shared-core mastery checks must clear the specialist readiness block.");
  await request("/api/courses/year-7-track-a-enterprise-databases/enroll", { method: "POST", token: learnerToken });
  const secondStudioEnrollment = await fetch(base + "/api/courses/year-7-track-b-bioinformatics/enroll", { method: "POST", headers: { authorization: "Bearer " + learnerToken } });
  assert(secondStudioEnrollment.status === 409, "A learner must select only one Year 7 specialist studio.");
  const listedCourse = catalogue.courses?.find(course => course.id === courseId);
  assert(listedCourse?.lessons?.some(item => item.title === "Integration lesson"), "Published programme and its lessons are missing from the public catalogue.");
  assert(listedCourse.lessons.every(item => !Object.prototype.hasOwnProperty.call(item, "body")), "The public catalogue must not send full lesson bodies before a learner opens a programme.");
  const detailedCourse = await request(`/api/courses/${courseId}`);
  assert(detailedCourse.course?.lessons?.some(item => item.id === lesson.lesson.id && item.body === "Test lesson body."), "The course-detail endpoint must return the full published lesson body.");
  await request(`/api/courses/${courseId}/enroll`, { method: "POST", token: learnerToken });
  const enrolledForumSpaces = await request('/api/forums', { token: learnerToken });
  assert(enrolledForumSpaces.categories?.some(item => item.slug === courseForumSlug), 'Enrolled learners must see their course discussion space.');
  const outsiderForumSpaces = await request('/api/forums', { token: outsider.token });
  assert(!outsiderForumSpaces.categories?.some(item => item.slug === courseForumSlug), 'Un-enrolled learners must not see a private course discussion space.');
  const outsiderCourseForum = await fetch(base + '/api/forums/' + courseForumSlug + '/threads', { headers: { authorization: 'Bearer ' + outsider.token } });
  assert(outsiderCourseForum.status === 403, 'Un-enrolled learners must be denied access to course discussions.');
  const evidence = await request(`/api/lessons/${lesson.lesson.id}/evidence`, { method: "POST", token: learnerToken, body: { kind: "PRACTICAL", content: "Implemented the required exercise, tested the edge cases and documented the observed output." } });
  const duplicateEvidence = await request(`/api/lessons/${lesson.lesson.id}/evidence`, { method: "POST", token: learnerToken, body: { kind: "PROOF", content: "A second accepted artifact for the same lesson must not count as evidence for another lesson." } });
  const learnerEvidence = await request("/api/me/evidence", { token: learnerToken });
  assert(learnerEvidence.evidence?.some(item => item.id === evidence.evidence.id && item.status === "SUBMITTED"), "Lesson evidence was not persisted to the learner account.");
  const prematureCertificate = await fetch(base + `/api/courses/${courseId}/certificate`, { method: "POST", headers: { authorization: "Bearer " + learnerToken } });
  assert(prematureCertificate.status === 409, "A learner must not receive a course certificate before instructor-accepted lesson evidence exists.");
  const outsiderEvidence = await fetch(base + "/api/lessons/" + lesson.lesson.id + "/evidence", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + outsider.token }, body: JSON.stringify({ kind: "REFLECTION", content: "This should be denied because the learner is not enrolled in this course." }) });
  assert(outsiderEvidence.status === 403, "An un-enrolled learner must not submit evidence.");
  const instructorEvidence = await request("/api/instructor/evidence", { token: instructorToken });
  assert(instructorEvidence.evidence?.some(item => item.id === evidence.evidence.id), "Instructor evidence inbox did not include the learner submission.");
  const instructorOwnEvidence = await request(`/api/lessons/${lesson.lesson.id}/evidence`, { method: "POST", token: instructorToken, body: { kind: "REFLECTION", content: "Instructor self-review guard test evidence for this lesson." } });
  const selfReview = await fetch(base + "/api/instructor/evidence/" + instructorOwnEvidence.evidence.id + "/review", { method: "PATCH", headers: { authorization: "Bearer " + instructorToken, "content-type": "application/json" }, body: JSON.stringify({ status: "ACCEPTED", score: 100, feedback: "This must be blocked." }) });
  assert(selfReview.status === 403, "An instructor must not review their own evidence.");
  const preReviewProgress = await fetch(base + `/api/courses/${courseId}/lessons/1/complete`, { method: "POST", headers: { authorization: "Bearer " + learnerToken } });
  assert(preReviewProgress.status === 200, "Study completion should be recorded independently of instructor-accepted mastery evidence.");
  const secondLessonProgress = await fetch(base + `/api/courses/${courseId}/lessons/2/complete`, { method: "POST", headers: { authorization: "Bearer " + learnerToken } });
  assert(secondLessonProgress.status === 200, "Study completion should be recordable before instructor-accepted evidence exists.");
  const certificateBeforeReview = await fetch(base + `/api/courses/${courseId}/certificate`, { method: "POST", headers: { Authorization: `Bearer ${learnerToken}` } });
  const certificateBeforeReviewBody = await certificateBeforeReview.json();
  assert(certificateBeforeReview.status === 409, "A certificate must be blocked before all lessons are completed and instructor evidence is accepted.");
  await request("/api/instructor/evidence/" + evidence.evidence.id + "/review", { method: "PATCH", token: instructorToken, body: { status: "ACCEPTED", score: 95, feedback: "Strong practical evidence; tests and reasoning are clear." } });
  const reviewedEvidence = await request("/api/me/evidence", { token: learnerToken });
  assert(reviewedEvidence.evidence?.some(item => item.id === evidence.evidence.id && item.status === "ACCEPTED" && item.score === 95), "Learner cannot retrieve instructor review and score.");
  const acceptedProgress = await request(`/api/courses/${courseId}/lessons/1/complete`, { method: "POST", token: learnerToken });
  assert(acceptedProgress.progress?.completed === true, "Accepted lesson evidence did not unlock mastery progress.");
  const duplicateReview = await request("/api/instructor/evidence/" + duplicateEvidence.evidence.id + "/review", { method: "PATCH", token: instructorToken, body: { status: "ACCEPTED", score: 96, feedback: "Second artifact for the same lesson is also valid." } });
  assert(duplicateReview.evidence?.status === "ACCEPTED", "Second evidence review did not persist.");
  const duplicateOnlyCertificate = await fetch(base + `/api/courses/${courseId}/certificate`, { method: "POST", headers: { Authorization: `Bearer ${learnerToken}` } });
  assert(duplicateOnlyCertificate.status === 409, "A course certificate must remain blocked while the second lesson lacks accepted evidence and mastery.");
  const duplicateDashboard = await request("/api/me/dashboard", { token: learnerToken });
  const duplicateCourseProgress = duplicateDashboard.courseProgress?.find(item => item.courseId === courseId);
  assert(duplicateCourseProgress?.acceptedEvidenceLessons === 1 && duplicateCourseProgress?.totalLessons === 2, "Multiple accepted artifacts for one lesson must count as evidence for only one lesson.");
  await request("/api/instructor/evidence/" + evidence.evidence.id + "/review", { method: "PATCH", token: instructorToken, body: { status: "REVIEWED", score: 70, feedback: "Review updated." } });
  const remainingEvidenceProgress = await request("/api/me/progress", { token: learnerToken });
  assert(remainingEvidenceProgress.progress?.some(item => item.lesson.id === lesson.lesson.id && item.completed), "One remaining accepted artifact must not erase separate study completion.");
  await request("/api/instructor/evidence/" + duplicateEvidence.evidence.id + "/review", { method: "PATCH", token: instructorToken, body: { status: "REVIEWED", score: 70, feedback: "Review updated." } });
  const revokedEvidenceProgress = await request("/api/me/progress", { token: learnerToken });
  assert(revokedEvidenceProgress.progress?.some(item => item.lesson.id === lesson.lesson.id && item.completed), "Rejecting evidence must not erase the learner’s separate study-completion record.");
  await request("/api/instructor/evidence/" + duplicateEvidence.evidence.id + "/review", { method: "PATCH", token: instructorToken, body: { status: "ACCEPTED", score: 96, feedback: "Evidence accepted again." } });
  const restoredEvidenceProgress = await request(`/api/courses/${courseId}/lessons/1/complete`, { method: "POST", token: learnerToken });
  assert(restoredEvidenceProgress.progress?.completed === true, "Study completion must remain available after evidence is re-approved.");
  const secondLessonEvidence = await request(`/api/lessons/${secondLesson.lesson.id}/evidence`, { method: "POST", token: learnerToken, body: { kind: "PRACTICAL", content: "Implemented the second lesson task, included a reproducible test and explained the result." } });
  const secondLessonBeforeReview = await fetch(base + `/api/courses/${courseId}/lessons/2/complete`, { method: "POST", headers: { authorization: "Bearer " + learnerToken } });
  assert(secondLessonBeforeReview.status === 200, "Study completion must be independent of pending instructor evidence.");
  await request("/api/instructor/evidence/" + secondLessonEvidence.evidence.id + "/review", { method: "PATCH", token: instructorToken, body: { status: "ACCEPTED", score: 90, feedback: "Second lesson evidence meets the stated criteria." } });
  const secondLessonAcceptedProgress = await request(`/api/courses/${courseId}/lessons/2/complete`, { method: "POST", token: learnerToken });
  assert(secondLessonAcceptedProgress.progress?.completed === true, "Second-lesson study completion did not persist after evidence review.");
  const publishedQuizzes = await request(`/api/courses/${courseId}/quizzes`, { token: learnerToken });
  assert(publishedQuizzes.quizzes?.length === 1, "Learner cannot see the published quiz.");
  const lessonAssessment = await request(`/api/lessons/${lesson.lesson.id}/assessment`, { token: learnerToken });
  assert(lessonAssessment.assessment?.id === quiz.quiz.id && lessonAssessment.assessment.passingScore === 80 && lessonAssessment.masteryThreshold === 90, "Lesson assessment endpoint did not return its attached quiz and effective threshold.");
  assert(!Object.prototype.hasOwnProperty.call(lessonAssessment.assessment.questions[0], "correctAnswer"), "Lesson assessment endpoint must not expose correct answers before submission.");
  const question = publishedQuizzes.quizzes[0].questions[0];
  const belowThreshold = await request(`/api/quizzes/${quiz.quiz.id}/attempts`, { method: "POST", token: learnerToken, body: { answers: [{ questionId: question.id, answer: "A" }, { questionId: lessonAssessment.assessment.questions[1].id, answer: "B" }] } });
  assert(belowThreshold.attempt.score === 17 && belowThreshold.passed === false && !belowThreshold.mastery, "A score below the lesson mastery threshold must not be reported as passing or award mastery.");
  const attempt = await request(`/api/quizzes/${quiz.quiz.id}/attempts`, { method: "POST", token: learnerToken, body: { answers: [{ questionId: question.id, answer: "A" }, { questionId: lessonAssessment.assessment.questions[1].id, answer: "A" }] } });
  assert(attempt.attempt.score === 20 && attempt.passed === true, "Quiz scoring did not honor the effective lesson mastery threshold.");
  assert(attempt.mastery?.lessonId === lesson.lesson.id && attempt.mastery.assessmentScore === 100, "A passing lesson quiz plus accepted practical evidence must award mastery.");
  const submission = await request(`/api/assignments/${assignment.assignment.id}/submissions`, { method: "POST", token: learnerToken, body: { content: "Integration test response." } });
  await request(`/api/instructor/submissions/${submission.submission.id}/grade`, { method: "POST", token: instructorToken, body: { score: 9, feedback: "Good test submission." } });
  const selfModeration = await fetch(base + `/api/instructor/submissions/${submission.submission.id}/moderation`, { method: "PATCH", headers: { authorization: "Bearer " + instructorToken, "content-type": "application/json" }, body: JSON.stringify({ decision: "APPROVE", feedback: "The original grader cannot independently approve this score." }) });
  assert(selfModeration.status === 403, "The original grader must not independently moderate their own assessment.");
  const submissionModerationQueue = await request("/api/instructor/moderation", { token: moderatorToken });
  assert(submissionModerationQueue.submissions?.some(item => item.id === submission.submission.id && item.grader.id === instructorId), "A different instructor assigned to the same programme must see the independent moderation queue.");
  const approvedSubmission = await request(`/api/instructor/submissions/${submission.submission.id}/moderation`, { method: "PATCH", token: moderatorToken, body: { decision: "APPROVE", feedback: "The rubric has been applied consistently and the awarded score is justified." } });
  assert(approvedSubmission.submission?.moderationStatus === "APPROVED" && approvedSubmission.submission.moderatedById === moderatorId, "Independent lecturer approval must be persisted with the second marker identity.");
  const learnerApprovedGrade = await request("/api/me/submissions", { token: learnerToken });
  assert(learnerApprovedGrade.submissions?.some(item => item.id === submission.submission.id && item.score === 9 && item.feedback === "Good test submission."), "A learner must receive the grade only after independent moderation approves it.");
  const dashboard = await request("/api/me/dashboard", { token: learnerToken });
  assert(dashboard.courseProgress?.some(item => item.courseId === courseId && item.totalLessons === 2 && item.acceptedEvidenceLessons === 2), "Learner dashboard did not include the enrolled programme.");
  assert(dashboard.quizAttempts?.length === 2 && dashboard.submissions?.length === 1, "Learner dashboard did not include assessment history.");
  assert(dashboard.evidence?.some(item => item.id === duplicateEvidence.evidence.id && item.status === "ACCEPTED"), "Learner dashboard did not include the currently accepted lesson evidence.");
  const fileRecord = await request("/api/files", { method: "POST", token: learnerToken, body: { fileName: "integration-notes.pdf", contentType: "", sizeBytes: 1234 } });
  assert(fileRecord.asset?.fileName === "integration-notes.pdf" && fileRecord.asset.contentType === "application/pdf", "Private file metadata should infer supported MIME type from its extension when the browser omits it.");
  const unuploadedAttachment = await fetch(base + `/api/assignments/${attachmentAssignment.assignment.id}/submissions`, { method: "POST", headers: { authorization: "Bearer " + learnerToken, "content-type": "application/json" }, body: JSON.stringify({ content: "", attachmentIds: [fileRecord.asset.id] }) });
  assert(unuploadedAttachment.status === 409, "An assignment must not accept a file whose upload has not completed.");
  const fileList = await request("/api/files", { token: learnerToken });
  assert(fileList.assets?.some(file => file.id === fileRecord.asset.id), "Learner cannot list their private file metadata.");
  const fileDetails = await request("/api/files/" + fileRecord.asset.id, { token: learnerToken });
  const outsiderFileAccess = await fetch(base + "/api/files/" + fileRecord.asset.id, { headers: { Authorization: "Bearer " + outsider.token } });
  assert(outsiderFileAccess.status === 403, "A different learner must not access another learner's private file.");
  assert(fileDetails.asset?.objectKey?.startsWith("uploads/" + learnerId + "/"), "Private file object key is not scoped to its owner.");
  const uploadIntent = await fetch(base + "/api/files/" + fileRecord.asset.id + "/upload-url", { method: "POST", headers: { Authorization: "Bearer " + learnerToken } });
  assert(uploadIntent.status === 404, "Browser-facing signed upload URL endpoint must not be exposed.");
  const outsiderUploadIntent = await fetch(base + "/api/files/" + fileRecord.asset.id + "/upload-url", { method: "POST", headers: { Authorization: "Bearer " + outsider.token } });
  assert(outsiderUploadIntent.status === 404, "Browser-facing signed upload URL endpoint must not be exposed.");
  const outsiderDownloadIntent = await fetch(base + "/api/files/" + fileRecord.asset.id + "/download-url", { headers: { Authorization: "Bearer " + outsider.token } });
  assert(outsiderDownloadIntent.status === 404, "Browser-facing signed download URL endpoint must not be exposed.");
  const expectedFileBytes = Buffer.alloc(1234, "x");
  const uploadBytes = await fetch(base + "/api/files/" + fileRecord.asset.id + "/content", { method: "PUT", headers: { Authorization: "Bearer " + learnerToken, "content-type": "application/octet-stream" }, body: expectedFileBytes });
  assert(uploadBytes.status === 201, "A learner must be able to upload document bytes to private storage.");
  const learnerDownload = await fetch(base + "/api/files/" + fileRecord.asset.id + "/content", { headers: { Authorization: "Bearer " + learnerToken } });
  assert(learnerDownload.status === 200 && Buffer.from(await learnerDownload.arrayBuffer()).equals(expectedFileBytes), "A learner must be able to download the exact uploaded document.");
  const fileSubmission = await request(`/api/assignments/${attachmentAssignment.assignment.id}/submissions`, { method: "POST", token: learnerToken, body: { content: "", attachmentIds: [fileRecord.asset.id] } });
  assert(fileSubmission.submission?.attachmentIds?.includes(fileRecord.asset.id), "A document-only assignment submission must persist its uploaded attachment.");
  const instructorDownload = await fetch(base + "/api/files/" + fileRecord.asset.id + "/content", { headers: { Authorization: "Bearer " + instructorToken } });
  assert(instructorDownload.status === 200 && Buffer.from(await instructorDownload.arrayBuffer()).equals(expectedFileBytes), "The instructor must be able to download a learner document attached to a submitted assignment.");
  const moderatorDownload = await fetch(base + "/api/files/" + fileRecord.asset.id + "/content", { headers: { Authorization: "Bearer " + moderatorToken } });
  assert(moderatorDownload.status === 200 && Buffer.from(await moderatorDownload.arrayBuffer()).equals(expectedFileBytes), "An independently assigned moderator must be able to inspect learner submission evidence.");
  await prisma.user.update({ where: { id: outsiderId }, data: { role: "INSTRUCTOR" } });
  const unassignedFileInstructorLogin = await request("/api/auth/login", { method: "POST", body: { email: `nova-outsider-${suffix}@example.test`, password } });
  const unassignedInstructorDownload = await fetch(base + "/api/files/" + fileRecord.asset.id + "/content", { headers: { Authorization: "Bearer " + unassignedInstructorLogin.token } });
  assert(unassignedInstructorDownload.status === 403, "An instructor must not download submitted files from a course to which they are not assigned.");

  const moderationSubmission = await request(`/api/assignments/${moderationAssignment.assignment.id}/submissions`, { method: "POST", token: learnerToken, body: { content: "The learner has provided a complete practical explanation for independent marking.", attachmentIds: [fileRecord.asset.id] } });
  await request(`/api/instructor/submissions/${moderationSubmission.submission.id}/grade`, { method: "POST", token: instructorToken, body: { score: 8, feedback: "A sound response that needs one further explanation." } });
  const moderationQueueWithEvidence = await request("/api/instructor/moderation", { token: moderatorToken });
  assert(moderationQueueWithEvidence.submissions?.some(item => item.id === moderationSubmission.submission.id && item.attachments?.some(file => file.id === fileRecord.asset.id)), "The second marker must receive private attachment metadata with the assessment.");
  const unassignedModerationQueue = await request("/api/instructor/moderation", { token: unassignedFileInstructorLogin.token });
  assert(!unassignedModerationQueue.submissions?.some(item => item.id === moderationSubmission.submission.id), "Instructors must not discover moderation work from courses to which they are not assigned.");
  await prisma.user.update({ where: { id: outsiderId }, data: { role: "LEARNER" } });
  const returnedSubmission = await request(`/api/instructor/submissions/${moderationSubmission.submission.id}/moderation`, { method: "PATCH", token: moderatorToken, body: { decision: "RETURN", feedback: "Please explain the test coverage and justify the conclusion against the published rubric." } });
  assert(returnedSubmission.submission?.moderationStatus === "RETURNED", "The independent marker must be able to return work to the original grader.");
  const hiddenReturnedGrade = await request("/api/me/submissions", { token: learnerToken });
  assert(hiddenReturnedGrade.submissions?.some(item => item.id === moderationSubmission.submission.id && item.score === null && item.feedback === null && item.gradePending === true && item.moderationFeedback === null), "Learners must not see an unapproved grade or internal moderation rationale.");
  const wrongRegrader = await fetch(base + `/api/instructor/submissions/${moderationSubmission.submission.id}/grade`, { method: "POST", headers: { authorization: "Bearer " + moderatorToken, "content-type": "application/json" }, body: JSON.stringify({ score: 9, feedback: "Only the original grader may revise this returned work." }) });
  assert(wrongRegrader.status === 403, "A second marker must not regrade work returned to the original grader.");
  await request(`/api/instructor/submissions/${moderationSubmission.submission.id}/grade`, { method: "POST", token: instructorToken, body: { score: 9, feedback: "Revised with a clearer explanation of test coverage." } });
  const regradedQueue = await request("/api/instructor/moderation", { token: moderatorToken });
  assert(regradedQueue.submissions?.some(item => item.id === moderationSubmission.submission.id), "A regraded returned submission must re-enter the independent moderation queue.");

  const attachedDelete = await fetch(base + "/api/files/" + fileRecord.asset.id, { method: "DELETE", headers: { Authorization: "Bearer " + learnerToken } });
  assert(attachedDelete.status === 409, "A document attached to submitted work must not be deletable.");
  const outsiderUploadBytes = await fetch(base + "/api/files/" + fileRecord.asset.id + "/content", { method: "PUT", headers: { Authorization: "Bearer " + outsider.token, "content-type": "application/octet-stream" }, body: Buffer.alloc(1234, "x") });
  assert(outsiderUploadBytes.status === 403, "A different learner must not upload bytes to another learner file.");
  const outsiderDownloadBytes = await fetch(base + "/api/files/" + fileRecord.asset.id + "/content", { headers: { Authorization: "Bearer " + outsider.token } });
  assert(outsiderDownloadBytes.status === 403, "A different learner must not download another learner private file bytes.");
  assert(outsiderDownloadBytes.status === 403, "A different learner must not download another learner private file bytes.");
  assert(outsiderDownloadBytes.status === 403, "A different learner must not download another learner's file bytes.");
  await prisma.user.update({ where: { id: instructorId }, data: { role: "ADMIN" } });
  const adminLogin = await request("/api/auth/login", { method: "POST", body: { email: instructorEmail, password } });
  const deniedFile = await fetch(base + "/api/files/" + fileRecord.asset.id, { headers: { Authorization: "Bearer " + adminLogin.token } });
  assert(deniedFile.status === 200, "Administrator file access should be allowed.");
  const history = await request("/api/me/quiz-attempts", { token: learnerToken });
  assert(history.attempts?.[0]?.answers?.length === 2, "Quiz attempt review data is missing.");
  const grades = await request("/api/me/submissions", { token: learnerToken });
  assert(grades.submissions?.some(item => item.score === 9 && item.feedback === "Good test submission."), "Learner cannot retrieve grading feedback for an existing graded submission.");
  const deliveredMailBeforeUploadSupport = deliveredMail.length;
  const support = await request("/api/support", { method: "POST", token: learnerToken, body: { category: "UPLOAD", subject: "Upload test", message: "The smoke test is checking Nova support request persistence." } });
  assert(support.ticket?.id && support.ticket.status === "OPEN" && support.emailQueued === true, "Support request should be stored and forwarded through the configured mail bridge.");
  assert(deliveredMail.length === deliveredMailBeforeUploadSupport + 1 && deliveredMail[deliveredMail.length - 1].to === supportEmail && deliveredMail[deliveredMail.length - 1].subject.includes("Upload test"), "The support ticket must be delivered to the configured support inbox.");
  const progress = await request(`/api/courses/${courseId}/lessons/1/complete`, { method: "POST", token: learnerToken });
  assert(progress.progress?.completed === true, "Lesson completion did not persist.");
  const moderationBlockedCertificate = await fetch(base + `/api/courses/${courseId}/certificate`, { method: "POST", headers: { Authorization: "Bearer " + learnerToken } });
  const moderationBlockedBody = await moderationBlockedCertificate.json();
  assert(moderationBlockedCertificate.status === 409 && moderationBlockedBody.pendingModerationAssignments?.includes("Independent moderation assignment"), "Certificate issuance must remain blocked until every required assignment receives independent approval.");
  const approvedReturnedSubmission = await request(`/api/instructor/submissions/${moderationSubmission.submission.id}/moderation`, { method: "PATCH", token: moderatorToken, body: { decision: "APPROVE", feedback: "The revised response now addresses the rubric and the evidence supports the awarded score." } });
  assert(approvedReturnedSubmission.submission?.moderationStatus === "APPROVED", "The independent moderator must be able to approve the revised assessment.");
  const certificate = await request(`/api/courses/${courseId}/certificate`, { method: "POST", token: learnerToken });
  assert(certificate.certificate?.certificateNumber?.startsWith("NOVA-"), "Course completion certificate was not issued.");
  const verified = await request(`/api/certificates/${certificate.certificate.certificateNumber}/verify`);
  assert(verified.valid === true && verified.certificate.learnerName === "Nova Test Learner", "Public certificate verification failed.");
  await prisma.user.update({ where: { id: outsiderId }, data: { role: "ADMIN" } });
  const adminRegrade = await request(`/api/instructor/submissions/${submission.submission.id}/grade`, { method: "POST", token: adminToken, body: { score: 8, feedback: "Administrator reopened the assessment for independent reassessment." } });
  assert(adminRegrade.submission?.moderationStatus === "PENDING", "An administrator reopening an approved grade must return it to independent moderation.");
  const revokedCertificate = await request(`/api/certificates/${certificate.certificate.certificateNumber}/verify`);
  assert(revokedCertificate.valid === false && revokedCertificate.certificate.revokedAt, "A certificate must be revoked when an administrator reopens an approved assessment.");
  const reapprovedGrade = await request(`/api/instructor/submissions/${submission.submission.id}/moderation`, { method: "PATCH", token: moderatorToken, body: { decision: "APPROVE", feedback: "The reassessed score is supported by the rubric and the learner's submitted evidence." } });
  assert(reapprovedGrade.submission?.moderationStatus === "APPROVED", "The moderator must be able to approve an administrator-reopened assessment.");
  const moderationReissuedCertificate = await request(`/api/courses/${courseId}/certificate`, { method: "POST", token: learnerToken });
  assert(moderationReissuedCertificate.certificate?.certificateNumber === certificate.certificate.certificateNumber, "The certificate should become valid again after all reopened assessments are independently approved.");
  const moderationReverifiedCertificate = await request(`/api/certificates/${certificate.certificate.certificateNumber}/verify`);
  assert(moderationReverifiedCertificate.valid === true, "Certificate verification must reflect re-approval after reassessment.");
  await prisma.user.update({ where: { id: outsiderId }, data: { role: "LEARNER" } });
  const revokedEvidence = await request("/api/instructor/evidence/" + duplicateEvidence.evidence.id + "/review", { method: "PATCH", token: instructorToken, body: { status: "RETURNED", score: 0, feedback: "Revoke the final qualifying practical evidence for the certificate test." } });
  assert(revokedEvidence.mastery === null, "Returning the final approved practical evidence must revoke lesson mastery.");
  const invalidCertificate = await request("/api/certificates/" + certificate.certificate.certificateNumber + "/verify");
  assert(invalidCertificate.valid === false && Boolean(invalidCertificate.certificate?.revokedAt), "Public verification must reject a certificate after supporting mastery is revoked.");
  const restoredEvidence = await request("/api/instructor/evidence/" + duplicateEvidence.evidence.id + "/review", { method: "PATCH", token: instructorToken, body: { status: "ACCEPTED", score: 96, feedback: "Practical evidence re-approved after correction." } });
  assert(restoredEvidence.mastery?.lessonId === lesson.lesson.id, "Re-approving practical evidence must restore mastery when the learner has a passing quiz.");
  const reissuedCertificate = await request("/api/courses/" + courseId + "/certificate", { method: "POST", token: learnerToken });
  assert(reissuedCertificate.certificate?.certificateNumber === certificate.certificate.certificateNumber && reissuedCertificate.certificate?.revokedAt === null, "Re-earning mastery must reactivate the existing certificate number.");
  const reverifiedCertificate = await request("/api/certificates/" + certificate.certificate.certificateNumber + "/verify");
  assert(reverifiedCertificate.valid === true, "A reactivated certificate must verify successfully.");
  const secondLessonQuiz = await request(`/api/instructor/courses/${courseId}/quizzes`, { method: "POST", token: instructorToken, body: {
    title: "Second lesson mastery quiz", description: "A published assessment added after certification.", published: true, lessonId: secondLesson.lesson.id, passingScore: 80,
    questions: [{ prompt: "Which value is correct?", options: ["A", "B"], correctAnswer: "A", explanation: "A is correct.", points: 2 }]
  }});
  const invalidatedByAssessment = await request(`/api/certificates/${certificate.certificate.certificateNumber}/verify`);
  assert(invalidatedByAssessment.valid === false && Boolean(invalidatedByAssessment.certificate?.revokedAt), "Adding a published lesson assessment must invalidate an existing certificate until the new requirement is met.");
  const secondAssessment = await request(`/api/lessons/${secondLesson.lesson.id}/assessment`, { token: learnerToken });
  assert(secondAssessment.assessment?.id === secondLessonQuiz.quiz.id, "New lesson-linked assessment was not exposed to the enrolled learner.");
  const secondAttempt = await request(`/api/quizzes/${secondLessonQuiz.quiz.id}/attempts`, { method: "POST", token: learnerToken, body: { answers: [{ questionId: secondAssessment.assessment.questions[0].id, answer: "A" }] } });
  assert(secondAttempt.mastery?.lessonId === secondLesson.lesson.id, "A passing quiz should award mastery when the lesson does not require practical evidence.");
  const reissuedAfterNewAssessment = await request(`/api/courses/${courseId}/certificate`, { method: "POST", token: learnerToken });
  assert(reissuedAfterNewAssessment.certificate?.certificateNumber === certificate.certificate.certificateNumber && reissuedAfterNewAssessment.certificate?.revokedAt === null, "Completing a newly added assessment should reactivate the same certificate.");
  const thirdLesson = await request(`/api/instructor/courses/${courseId}/lessons`, { method: "POST", token: instructorToken, body: {
    title: "Third integration lesson", summary: "A newly published lesson invalidates the old certificate.", body: "New lesson body.", published: true
  }});
  assert(thirdLesson.lesson?.id, "A new published lesson could not be created.");
  const invalidatedByNewLesson = await request(`/api/certificates/${certificate.certificate.certificateNumber}/verify`);
  assert(invalidatedByNewLesson.valid === false && Boolean(invalidatedByNewLesson.certificate?.revokedAt), "Adding a new published lesson must invalidate previously issued course certificates.");
  const blockedAfterNewLesson = await fetch(base + `/api/courses/${courseId}/certificate`, { method: "POST", headers: { Authorization: `Bearer ${learnerToken}` } });
  assert(blockedAfterNewLesson.status === 409, "A new published lesson must block certificate re-issuance until its completion and evidence requirements are met.");
  const users = await request("/api/admin/users?limit=100", { token: adminLogin.token });
  assert(users.users?.some(user => user.id === learnerId), "Administrator user listing is missing the learner.");
  const changedRole = await request(`/api/admin/users/${learnerId}/role`, { method: "PATCH", token: adminLogin.token, body: { role: "INSTRUCTOR" } });
  assert(changedRole.user?.role === "INSTRUCTOR", "Administrator role management did not update the account.");
  const audit = await request("/api/admin/audit-events?limit=50", { token: adminLogin.token });
  assert(audit.events?.some(event => event.action === "USER_ROLE_CHANGED"), "Administrator audit log is missing the role change.");
  const resetToken = "nova-smoke-reset-token-" + suffix;
  await prisma.authToken.create({ data: { userId: learnerId, type: "PASSWORD_RESET", tokenHash: createHash("sha256").update(resetToken).digest("hex"), expiresAt: new Date(Date.now() + 60_000) } });
  const resetPassword = "NovaNewIntegrationPass456!";
  const resetRequests = await Promise.all([1, 2].map(() => fetch(base + "/api/auth/reset-password", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ token: resetToken, password: resetPassword })
  })));
  assert(resetRequests.filter(response => response.status === 200).length === 1 && resetRequests.filter(response => response.status === 400).length === 1, "A password reset token must be consumed exactly once under concurrent requests.");
  const newLogin = await request("/api/auth/login", { method: "POST", body: { email: learnerEmail, password: resetPassword } });
  assert(newLogin.token, "The new password did not authenticate after a successful reset.");
  const oldSession = await fetch(base + "/api/auth/me", { headers: { Authorization: "Bearer " + learnerToken } });
  assert(oldSession.status === 401, "Password reset must revoke existing sessions.");
  const verificationToken = "nova-smoke-verification-token-" + suffix;
  await prisma.user.update({ where: { id: learnerId }, data: { emailVerifiedAt: null } });
  await prisma.authToken.create({ data: { userId: learnerId, type: "EMAIL_VERIFICATION", tokenHash: createHash("sha256").update(verificationToken).digest("hex"), expiresAt: new Date(Date.now() + 60_000) } });
  const verificationRequests = await Promise.all([1, 2].map(() => fetch(base + "/api/auth/verify-email?token=" + encodeURIComponent(verificationToken))));
  assert(verificationRequests.filter(response => response.status === 200).length === 1 && verificationRequests.filter(response => response.status === 400).length === 1, "Email verification concurrent response statuses: " + verificationRequests.map(response => response.status).join(", ") + ". Expected exactly one 200 and one 400.");
  const verifiedUser = await prisma.user.findUnique({ where: { id: learnerId } });
  assert(Boolean(verifiedUser?.emailVerifiedAt), "A successfully consumed email verification token must verify the account.");

  const protectedCourse = await prisma.course.findFirst({
    where: { published: true, lessons: { some: { published: true } }, assignments: { some: { published: true } } },
    orderBy: [{ discipline: "asc" }, { year: "asc" }],
    include: {
      lessons: { where: { published: true }, orderBy: { position: "asc" }, take: 1 },
      assignments: { where: { published: true }, take: 1 }
    }
  });
  assert(protectedCourse?.lessons[0] && protectedCourse.assignments[0], "A published curriculum course with a lesson and assignment is required for the repeat-import safety test.");
  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: learnerId, courseId: protectedCourse.id } },
    create: { userId: learnerId, courseId: protectedCourse.id, status: "ACTIVE" },
    update: { status: "ACTIVE" }
  });
  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: learnerId, lessonId: protectedCourse.lessons[0].id } },
    create: { userId: learnerId, lessonId: protectedCourse.lessons[0].id, completed: true, completedAt: new Date() },
    update: { completed: true, completedAt: new Date() }
  });
  const protectedSubmission = await prisma.submission.create({
    data: { assignmentId: protectedCourse.assignments[0].id, learnerId, content: "Synthetic learner submission retained across curriculum initialization." }
  });
  const curriculumCounts = async () => ({
    courses: await prisma.course.count(),
    lessons: await prisma.lesson.count(),
    quizzes: await prisma.quiz.count(),
    questions: await prisma.quizQuestion.count(),
    assignments: await prisma.assignment.count()
  });
  const assertProtectedLearnerRecords = async pass => {
    const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: learnerId, courseId: protectedCourse.id } } });
    const progress = await prisma.lessonProgress.findUnique({ where: { userId_lessonId: { userId: learnerId, lessonId: protectedCourse.lessons[0].id } } });
    const submissionAfterImport = await prisma.submission.findUnique({ where: { id: protectedSubmission.id } });
    assert(enrollment?.status === "ACTIVE" && progress?.completed === true && submissionAfterImport?.content === "Synthetic learner submission retained across curriculum initialization.", `Curriculum maintenance pass ${pass} changed or removed learner-owned enrolment, progress or submission data.`);
  };
  await runMaintenanceScript("db:seed");
  await runMaintenanceScript("db:import-curricula");
  await assertProtectedLearnerRecords(1);
  const beforeCounts = await curriculumCounts();
  await runMaintenanceScript("db:seed");
  await runMaintenanceScript("db:import-curricula");
  await assertProtectedLearnerRecords(2);
  const afterCounts = await curriculumCounts();
  assert(JSON.stringify(beforeCounts) === JSON.stringify(afterCounts), "Curriculum counts before=" + JSON.stringify(beforeCounts) + " after=" + JSON.stringify(afterCounts));
  console.log("PASS: two repeated seed/import cycles preserve learner enrolment, lesson progress and assignment submission records without duplicating curriculum records.");
  console.log("PASS: atomic single-use password reset and email verification tokens under concurrent requests; password reset revokes existing sessions.");
  console.log("PASS: registration, roles, course/lesson/quiz/assignment authoring, publishing, enrolment, quiz scoring/history, assignment grading, accepted-evidence-gated mastery, instructor review, learner dashboard and lesson progress.");
} catch (error) {
  console.error(error);
  console.error(serverOutput);
  process.exitCode = 1;
} finally {
  if (courseId) await prisma.course.deleteMany({ where: { id: courseId } }).catch(() => {});
  if (learnerId) await prisma.user.deleteMany({ where: { id: learnerId } }).catch(() => {});
  if (instructorId) await prisma.user.deleteMany({ where: { id: instructorId } }).catch(() => {});
  if (moderatorId) await prisma.user.deleteMany({ where: { id: moderatorId } }).catch(() => {});
  if (outsiderId) await prisma.user.deleteMany({ where: { id: outsiderId } }).catch(() => {});
  if (completedUserId) await prisma.user.deleteMany({ where: { id: completedUserId } }).catch(() => {});
  server.kill("SIGTERM");
  storageServer.close();
  storedObjects.clear();
  await prisma.$disconnect();
}
