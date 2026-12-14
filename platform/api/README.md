# Nova API

Express + TypeScript API, PostgreSQL and Prisma. This is the first persistent backend slice for Nova's independent learning platform.

## REST API reference

The API is documented in the OpenAPI 3.1 specification at [openapi.json](./openapi.json). It inventories all 57 registered operations across 51 paths, including authentication, courses, lessons, quizzes, assignments, evidence, certificates, private files, research, support and administration. The specification is served publicly at `GET /api/openapi.json`. The specification is an endpoint inventory; endpoint-specific field validation and response contracts remain authoritative in the implementation and tests.

Production base URL: https://nova-api-nnq6.onrender.com

- Liveness: `GET /api/health`
- Readiness (database and feature flags): `GET /api/health/ready`
- Authentication: register or log in, then send `Authorization: Bearer <token>` to protected endpoints.
- CORS: set `FRONTEND_ORIGIN` to the exact trusted frontend origin(s), comma-separated.
- Public scholarly search: `GET /api/research/search?q=<query>` uses Crossref and Semantic Scholar; provider availability can vary.

The API is already deployed as a Render web service. Do not expose database or object-storage credentials in browser code. Use HTTPS and keep all secrets in the hosting provider's environment settings.

## Local setup
1. Install Node.js 22+ and Docker.
2. Copy `.env.example` to `.env`; set a unique random `JWT_SECRET` of at least 32 characters. Set `DATABASE_URL` to the runtime connection and `DIRECT_URL` to a direct (non-pooler) PostgreSQL connection for Prisma migrations. For local PostgreSQL, both may point to the same local database.
3. Start PostgreSQL: `docker compose up -d db`.
4. Install and prepare: `npm install && npm run db:generate && npm run db:dev -- --name initial`.
5. Seed the current discipline course shells and assessment templates: `npm run db:seed`.
6. Run the API: `npm run dev`. Liveness: `GET http://localhost:4000/api/health`; database readiness: `GET http://localhost:4000/api/health/ready`.

For a one-command container deployment, set `POSTGRES_PASSWORD`, `JWT_SECRET` and `FRONTEND_ORIGIN`, then run `docker compose up --build -d`. The API container applies committed Prisma migrations at startup. Create and commit a migration before first deployment; do not use `prisma db push` for production.

## Implemented API
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/courses`, `GET /api/courses/:courseId`, `POST /api/courses/:courseId/enroll`
- `POST /api/instructor/courses`, `PATCH /api/instructor/courses/:courseId`
- `POST /api/instructor/courses/:courseId/lessons`, `POST /api/instructor/courses/:courseId/assignments`
- `GET /api/me/courses`, `GET /api/me/progress`, `GET /api/lessons/:lessonId`
- `POST|DELETE /api/courses/:courseId/lessons/:position/complete` (completion progress)
- `POST /api/instructor/courses/:courseId/quizzes` (MCQ quiz authoring with answer-key validation)
- `GET /api/courses/:courseId/quizzes`, `POST /api/quizzes/:quizId/attempts`, `GET /api/me/quiz-attempts`
- `GET /api/instructor/quizzes/:quizId/attempts`
- `POST /api/assignments/:assignmentId/submissions`, `GET /api/me/submissions`
- `POST /api/lessons/:lessonId/evidence`, `GET /api/me/evidence`, `GET /api/instructor/evidence`, `PATCH /api/instructor/evidence/:evidenceId/review`
- `POST /api/files` (register private file metadata), `GET /api/files` (list owned files), `GET /api/files/:fileId` (owned metadata), `POST /api/files/:fileId/confirm`, `PUT /api/files/:fileId/content` (authenticated upload), `GET /api/files/:fileId/content` (authenticated download), `DELETE /api/files/:fileId`
- `GET /api/instructor/submissions`, `POST /api/instructor/submissions/:submissionId/grade`
- `GET /api/research/search?q=...` (Crossref and Semantic Scholar server-side proxy; optional Semantic Scholar key remains server-side)
- `GET /api/research-notes`, `POST /api/research-notes`, `DELETE /api/research-notes/:noteId`

## First administrator bootstrap

Registration intentionally creates learner accounts only. After creating the first trusted account, grant administrator status through a secure database session (never expose this command as a public endpoint):

```sql
UPDATE "User" SET "role" = 'ADMIN' WHERE "email" = 'admin@example.com';
```

Replace the email with the exact account address. Verify the account owner before running this statement. An administrator can then provision instructor access through a future admin console; until that console exists, role changes must remain a trusted database operation.

## Security baseline
- Passwords are hashed with bcrypt (12 rounds); registration cannot self-assign instructor/admin roles.
- JWT-protected routes and role checks protect learner/instructor operations.
- Helmet, CORS allow-list, JSON body size cap, authentication rate limiting and Zod input validation are enabled.
- Audit events record enrolment, lesson completion, lesson-evidence submission/review, assignment submission/grading and research-note changes.
- Lesson evidence is stored against the learner and lesson in PostgreSQL. Instructor acceptance is recorded separately from study completion; no lesson is automatically certified as mastered merely because it was opened or marked studied.
- Private uploads and downloads pass through authenticated API endpoints to the private Neon Object Storage bucket using the AWS SDK for JavaScript. Browser clients never receive storage credentials or signed URLs. Uploads are size-checked and verified against the stored object before success is reported; the owner or an administrator is required to download or delete a file.
- On each API start, a small private-storage smoke test writes, reads, verifies and deletes a temporary object. `/api/health/ready` exposes only boolean configuration/verification flags, never credentials.
- Required API environment: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, and `NOVA_STORAGE_BUCKET`. Use a project/branch-scoped Neon credential with the `storage:write` scope (which grants the read/write operations required by the API); rotate it before expiry.
- Set a strong unique JWT secret, enforce HTTPS at the hosting edge, use managed database backups, restrict database network access, rotate credentials and configure log retention before production use.
- Optional `SEMANTIC_SCHOLAR_API_KEY` is configured only in the backend environment. Never put this key in the frontend bundle.
- Set `TRUST_PROXY=1` only when the API is actually behind a trusted reverse proxy/load balancer.

## Acceptance checks

See [manual deployment smoke-test checklist](tests/manual-smoke.md) for registration, role isolation, enrolment, lesson progress, evidence review, evidence-gated certificates, private object-storage upload/download/delete, quizzes, assignment grading and research persistence checks. Automated integration tests cover API authorization and persistence. The live private-storage startup test has passed its write/head/read/delete round-trip; a separate authenticated learner-interface upload/download acceptance test remains.

## Current scope limitations
This is an initial backend foundation, not a finished production LMS. The quiz engine currently supports single-answer multiple-choice assessments only; timed exams, question banks, randomized variants and rubric-based assignment grading remain outstanding. Lesson evidence now supports instructor feedback and acceptance, but discipline-specific automated mastery rules, richer rubrics and a complete accessibility review remain outstanding. Email verification and password reset still require a verified production sender; refresh-token rotation and MFA remain outstanding. The current browser-based labs cover Python, Boolean gates and polynomial calculus; further discipline-specific workspaces, accessibility review and broader discipline curricula remain to be built. The current deployment imports 418 instructional sections across Computer Science and eight additional disciplines. Automated curriculum audits verify structural depth and coverage; they are not independent academic peer review, accreditation or a substitute for the user's planned academic review and course-document uploads.
