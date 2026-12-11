import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const port = 4179;
const base = `http://127.0.0.1:${port}`;
const suffix = Date.now().toString(36);
const learnerEmail = `nova-learner-${suffix}@example.test`;
const instructorEmail = `nova-instructor-${suffix}@example.test`;
const password = "NovaIntegrationPass123!";
const server = spawn(process.execPath, ["dist/src/server.js"], {
  env: { ...process.env, PORT: String(port), FRONTEND_ORIGIN: "http://localhost:5173" },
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

let learnerId;
let instructorId;
let outsiderId;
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

  const learner = await request("/api/auth/register", { method: "POST", body: { name: "Nova Test Learner", email: learnerEmail, password } });
  learnerId = learner.user.id;
  const instructor = await request("/api/auth/register", { method: "POST", body: { name: "Nova Test Instructor", email: instructorEmail, password } });
  instructorId = instructor.user.id;
  const outsider = await request("/api/auth/register", { method: "POST", body: { name: "Nova Test Outsider", email: `nova-outsider-${suffix}@example.test`, password } });
  outsiderId = outsider.user.id;
  await prisma.user.update({ where: { id: instructorId }, data: { role: "INSTRUCTOR" } });

  const instructorLogin = await request("/api/auth/login", { method: "POST", body: { email: instructorEmail, password } });
  const instructorToken = instructorLogin.token;
  const learnerToken = learner.token;
  const created = await request("/api/instructor/courses", { method: "POST", token: instructorToken, body: {
    slug: `integration-${suffix}`, year: 1, title: "Integration Test Programme",
    description: "A temporary programme used to validate Nova's core learning workflows.", published: false
  }});
  courseId = created.course.id;
  const lesson = await request(`/api/instructor/courses/${courseId}/lessons`, { method: "POST", token: instructorToken, body: {
    title: "Integration lesson", summary: "A valid lesson summary for testing.", body: "Test lesson body.", published: true, requiresPracticalEvidence: true, masteryThreshold: 80
  }});
  const assignment = await request(`/api/instructor/courses/${courseId}/assignments`, { method: "POST", token: instructorToken, body: {
    title: "Integration assignment", instructions: "Write a short response to validate submission and grading.", maxPoints: 10, published: true
  }});
  const quiz = await request(`/api/instructor/courses/${courseId}/quizzes`, { method: "POST", token: instructorToken, body: {
    title: "Integration quiz", description: "A one-question integration quiz.", published: true, lessonId: lesson.lesson.id,
    questions: [{ prompt: "Which value is correct?", options: ["A", "B"], correctAnswer: "A", explanation: "A is correct.", points: 2 }]
  }});
  await request(`/api/instructor/courses/${courseId}`, { method: "PATCH", token: instructorToken, body: { published: true } });
  const catalogue = await request("/api/courses");
  const listedCourse = catalogue.courses?.find(course => course.id === courseId);
  assert(listedCourse?.lessons?.some(item => item.title === "Integration lesson"), "Published programme and its lessons are missing from the public catalogue.");
  await request(`/api/courses/${courseId}/enroll`, { method: "POST", token: learnerToken });
  const publishedQuizzes = await request(`/api/courses/${courseId}/quizzes`, { token: learnerToken });
  assert(publishedQuizzes.quizzes?.length === 1, "Learner cannot see the published quiz.");
  const question = publishedQuizzes.quizzes[0].questions[0];
  const attempt = await request(`/api/quizzes/${quiz.quiz.id}/attempts`, { method: "POST", token: learnerToken, body: { answers: [{ questionId: question.id, answer: "A" }] } });
  assert(attempt.attempt.score === 2, "Quiz scoring did not award expected points.");
  const masteryBeforeEvidence = await prisma.lessonMastery.findUnique({ where: { userId_lessonId: { userId: learnerId, lessonId: lesson.lesson.id } } });
  assert(!masteryBeforeEvidence, "A quiz pass must not award mastery before required practical evidence is approved.");
  const evidenceOne = await request(`/api/lessons/${lesson.lesson.id}/evidence`, { method: "POST", token: learnerToken, body: { kind: "CODE_LAB", description: "First practical evidence submission.", artifactText: "print('first')" } });
  const approvalOne = await request(`/api/instructor/lesson-evidence/${evidenceOne.evidence.id}/review`, { method: "POST", token: instructorToken, body: { status: "APPROVED", feedback: "Evidence meets the lesson requirements." } });
  assert(approvalOne.mastery?.lessonId === lesson.lesson.id, "Approved practical evidence plus a passing quiz must award mastery.");
  const evidenceTwo = await request(`/api/lessons/${lesson.lesson.id}/evidence`, { method: "POST", token: learnerToken, body: { kind: "PROJECT", description: "Second practical evidence submission.", artifactText: "print('second')" } });
  const approvalTwo = await request(`/api/instructor/lesson-evidence/${evidenceTwo.evidence.id}/review`, { method: "POST", token: instructorToken, body: { status: "APPROVED", feedback: "Replacement evidence meets the requirements." } });
  assert(approvalTwo.mastery?.lessonId === lesson.lesson.id, "A second approved evidence submission must preserve mastery.");
  const rejectionOne = await request(`/api/instructor/lesson-evidence/${evidenceOne.evidence.id}/review`, { method: "POST", token: instructorToken, body: { status: "REJECTED", feedback: "First evidence is rejected while replacement remains approved." } });
  assert(rejectionOne.mastery?.lessonId === lesson.lesson.id, "Rejecting one submission must not revoke mastery while another approved submission remains.");
  const masteryWithReplacement = await prisma.lessonMastery.findUnique({ where: { userId_lessonId: { userId: learnerId, lessonId: lesson.lesson.id } } });
  assert(Boolean(masteryWithReplacement), "A remaining approved evidence submission must preserve the persisted mastery record.");
  const rejectionTwo = await request(`/api/instructor/lesson-evidence/${evidenceTwo.evidence.id}/review`, { method: "POST", token: instructorToken, body: { status: "REJECTED", feedback: "Final approved evidence is rejected for certificate test." } });
  assert(!rejectionTwo.mastery, "Rejecting the final approved evidence must revoke mastery.");
  const masteryAfterFinalRejection = await prisma.lessonMastery.findUnique({ where: { userId_lessonId: { userId: learnerId, lessonId: lesson.lesson.id } } });
  assert(!masteryAfterFinalRejection, "Learner must not retain mastery after all qualifying evidence is rejected.");
  const evidenceThree = await request(`/api/lessons/${lesson.lesson.id}/evidence`, { method: "POST", token: learnerToken, body: { kind: "CODE_LAB", description: "Final approved evidence for certificate issuance.", artifactText: "print('final')" } });
  await request(`/api/instructor/lesson-evidence/${evidenceThree.evidence.id}/review`, { method: "POST", token: instructorToken, body: { status: "APPROVED", feedback: "Evidence approved for final certificate test." } });
  const submission = await request(`/api/assignments/${assignment.assignment.id}/submissions`, { method: "POST", token: learnerToken, body: { content: "Integration test response." } });
  await request(`/api/instructor/submissions/${submission.submission.id}/grade`, { method: "POST", token: instructorToken, body: { score: 9, feedback: "Good test submission." } });
  const dashboard = await request("/api/me/dashboard", { token: learnerToken });
  assert(dashboard.courseProgress?.some(item => item.courseId === courseId && item.totalLessons === 1), "Learner dashboard did not include the enrolled programme.");
  assert(dashboard.quizAttempts?.length === 1 && dashboard.submissions?.length === 1, "Learner dashboard did not include assessment history.");
  await prisma.user.update({ where: { id: instructorId }, data: { role: "ADMIN" } });
  const adminLogin = await request("/api/auth/login", { method: "POST", body: { email: instructorEmail, password } });
  const fileRecord = await request("/api/files", { method: "POST", token: learnerToken, body: { fileName: "integration-notes.pdf", contentType: "application/pdf", sizeBytes: 1234 } });
  assert(fileRecord.asset?.fileName === "integration-notes.pdf", "Private file metadata could not be created.");
  const fileList = await request("/api/files", { token: learnerToken });
  assert(fileList.assets?.some(file => file.id === fileRecord.asset.id), "Learner cannot list their private file metadata.");
  const fileDetails = await request("/api/files/" + fileRecord.asset.id, { token: learnerToken });
  const outsiderFileAccess = await fetch(base + "/api/files/" + fileRecord.asset.id, { headers: { Authorization: "Bearer " + outsider.token } });
  assert(outsiderFileAccess.status === 403, "A different learner must not access another learner's private file.");
  assert(fileDetails.asset?.objectKey?.startsWith("uploads/" + learnerId + "/"), "Private file object key is not scoped to its owner.");
  const deniedFile = await fetch(base + "/api/files/" + fileRecord.asset.id, { headers: { Authorization: "Bearer " + adminLogin.token } });
  assert(deniedFile.status === 200, "Administrator file access should be allowed.");
  const history = await request("/api/me/quiz-attempts", { token: learnerToken });
  assert(history.attempts?.[0]?.answers?.length === 1, "Quiz attempt review data is missing.");
  const grades = await request("/api/me/submissions", { token: learnerToken });
  assert(grades.submissions?.[0]?.score === 9 && grades.submissions?.[0]?.feedback === "Good test submission.", "Learner cannot retrieve grading feedback.");
  const progress = await request(`/api/courses/${courseId}/lessons/1/complete`, { method: "POST", token: learnerToken });
  assert(progress.progress?.completed === true, "Lesson completion did not persist.");
  const certificate = await request(`/api/courses/${courseId}/certificate`, { method: "POST", token: learnerToken });
  assert(certificate.certificate?.certificateNumber?.startsWith("NOVA-"), "Course completion certificate was not issued.");
  const verified = await request(`/api/certificates/${certificate.certificate.certificateNumber}/verify`);
  assert(verified.valid === true && verified.certificate.learnerName === "Nova Test Learner", "Public certificate verification failed.");
  const revokeAfterCertification = await request(`/api/instructor/lesson-evidence/${evidenceThree.evidence.id}/review`, { method: "POST", token: instructorToken, body: { status: "REJECTED", feedback: "Withdraw the only approved evidence after certificate issuance." } });
  assert(!revokeAfterCertification.mastery, "Rejecting final approved evidence after certification must revoke mastery.");
  const revokedCertificate = await request(`/api/certificates/${certificate.certificate.certificateNumber}/verify`);
  assert(revokedCertificate.valid === false && Boolean(revokedCertificate.certificate?.revokedAt), "Public verification must reject a certificate after its supporting mastery is revoked.");
  const restoreAfterCertification = await request(`/api/instructor/lesson-evidence/${evidenceThree.evidence.id}/review`, { method: "POST", token: instructorToken, body: { status: "APPROVED", feedback: "Restore approved practical evidence for re-certification." } });
  assert(restoreAfterCertification.mastery?.lessonId === lesson.lesson.id, "Re-approval must restore lesson mastery.");
  const reissuedCertificate = await request(`/api/courses/${courseId}/certificate`, { method: "POST", token: learnerToken });
  assert(reissuedCertificate.certificate?.certificateNumber === certificate.certificate.certificateNumber && reissuedCertificate.certificate?.revokedAt === null, "A learner who regains mastery must be able to reactivate their existing certificate record.");
  const reverifiedCertificate = await request(`/api/certificates/${certificate.certificate.certificateNumber}/verify`);
  assert(reverifiedCertificate.valid === true, "Re-certified learner's certificate must verify again.");
  const users = await request("/api/admin/users?limit=100", { token: adminLogin.token });
  assert(users.users?.some(user => user.id === learnerId), "Administrator user listing is missing the learner.");
  const changedRole = await request(`/api/admin/users/${learnerId}/role`, { method: "PATCH", token: adminLogin.token, body: { role: "INSTRUCTOR" } });
  assert(changedRole.user?.role === "INSTRUCTOR", "Administrator role management did not update the account.");
  const audit = await request("/api/admin/audit-events?limit=50", { token: adminLogin.token });
  assert(audit.events?.some(event => event.action === "USER_ROLE_CHANGED"), "Administrator audit log is missing the role change.");
  console.log("PASS: registration, instructor promotion, programme/lesson/quiz/assignment authoring, publishing, enrolment, quiz scoring/history, assignment submission/grading/feedback, learner dashboard and lesson progress.");
} catch (error) {
  console.error(error);
  console.error(serverOutput);
  process.exitCode = 1;
} finally {
  if (courseId) await prisma.course.deleteMany({ where: { id: courseId } }).catch(() => {});
  if (learnerId) await prisma.user.deleteMany({ where: { id: learnerId } }).catch(() => {});
  if (instructorId) await prisma.user.deleteMany({ where: { id: instructorId } }).catch(() => {});
  if (outsiderId) await prisma.user.deleteMany({ where: { id: outsiderId } }).catch(() => {});
  server.kill("SIGTERM");
  await prisma.$disconnect();
}
