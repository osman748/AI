# Nova Knowledge Commons (nova-se)

**Open Learning, Research & Discovery Across Disciplines.**

Nova Knowledge Commons is a developing academic learning and research platform. Computer Science is the first structured pathway; the project is intended to support multiple university disciplines rather than one course or department.

## Current public learning site
- Website: https://novase1.wordpress.com/
- Curriculum map: https://novase1.wordpress.com/curriculum/
- Year 1 pathway: https://novase1.wordpress.com/year-1-programming-logic/
- Learning resources: https://novase1.wordpress.com/resources/
- Research standards: https://novase1.wordpress.com/research-standards/
- Year 2 overview: https://novase1.wordpress.com/year-2-programming-paradigms/
- Year 3 systems mapping: https://novase1.wordpress.com/year-3-systems/
- Year 4 overview: https://novase1.wordpress.com/year-4-theory-compilers/
- Year 5 overview: https://novase1.wordpress.com/year-5-application-platform-engineering/
- Year 6 overview: https://novase1.wordpress.com/year-6-advanced-systems/
- Year 7 overview: https://novase1.wordpress.com/year-7-specialization-research/

## Repository structure
- `curricula/year-1/semester-1/` — Year 1, Days 1–10 instructional material and curriculum expansions.
- `curricula/year-1/semester-2/` — Year 1, Days 11–20 data structures and hardware synthesis.
- `curricula/year-2/` through `curricula/year-7/` — source-aligned year scopes, day/quarter blocks and development status.
- `docs/` — canonical curriculum map and research standards.
- `research/` — evidence records, resource mappings and verification notes.
- `platform/app/` — React/Vite Nova learner interface.
- `platform/api/` — Express/TypeScript API, PostgreSQL/Prisma schema, migrations, seed data, Docker Compose and deployment guide.
- `render.yaml` — optional Render + Neon pilot deployment blueprint.
- `.github/workflows/nova-platform-ci.yml` — frontend/backend build and Prisma validation checks.

## Current content status
- WordPress has 20 published Year 1 instructional day pages, covering the two blocks in the supplied outline.
- The seven-year CS map and individual Year 2–7 overview pages are published with evidence-checked resource starting points; these years are not yet complete day-by-day courses.
- Year 3 has its supplied syllabus plus expanded mappings for C sockets, TCP/IP, Wireshark, information retrieval, Go concurrency and Raft. Neural IR, Packet Tracer access and cloud VM layouts remain explicit gaps.
- The resource catalogue now covers Years 1–7, records access/licensing caveats, and links to the full 59-source Years 2–7 gap-filling report and the active research gap register in `research/year-2-to-7-gap-filling-oer-report-2026-11-28.md`. A resource being free to view does not automatically grant permission to republish it.

## Research and content integrity
1. Preserve the supplied curriculum as the source of truth.
2. Clearly label editorial expansions and external resource mappings.
3. Verify primary URLs, actual syllabus coverage, prerequisites, access and license before recommending.
4. Never invent authors, editions, course runs or review claims.
5. Do not recommend pirated copies or paywall bypasses.
6. Mark incomplete evidence as unverified.

## Disclaimer
Nova Knowledge Commons is an educational and research aid, not medical diagnostics, legal counsel or professional engineering safety certification. AI-generated explanations may contain errors; verify important claims against primary sources and course requirements.

## Independent Nova learning platform

The independent React/Vite application is in `platform/app/`; the Express/TypeScript backend and PostgreSQL schema are in `platform/api/`.

Implemented foundations:
- Learner registration and sign-in with bcrypt password hashing and JWT-protected API routes.
- Role-controlled instructor endpoints for course, lesson and assignment creation.
- Persistent course enrolment, lesson completion, assignment submission and grading records.
- Persistent research notes and a server-side search proxy for Crossref and Semantic Scholar.
- Instructor-authored multiple-choice quizzes, automatic scoring, attempt limits and instructor result views.
- PostgreSQL/Prisma schema and initial migration, seed data for the seven CS year shells, Docker Compose setup and GitHub Actions build checks.

The frontend now connects to account, enrolment, lesson-progress and research-note APIs when the backend is running. The instructor preview selector is only a demo interface; backend instructor operations require a server-assigned instructor/admin role.

This is a deployable development foundation, not a finished production LMS. Production deployment still requires a PostgreSQL instance, application hosting, strong secrets, HTTPS, backups, operational monitoring and end-to-end verification. Quiz engine, password recovery/email verification, MFA, secure file storage, certificates, full admin UI and broader automated tests remain outstanding. The starter course records are not substitutes for the full published workbooks.

See `platform/app/README.md`, `platform/api/README.md` and `platform/api/DEPLOYMENT.md` for setup, deployment and the exact implemented scope. The root `render.yaml` defines a free Render + Neon pilot; it is intentionally not approved for real student data because the free tiers lack reliable uptime and full backups.
## Project status
The WordPress public curriculum and research portal remains active. The independent application now has a React frontend, authenticated API foundation, PostgreSQL schema/migration and container deployment configuration. Production hosting, full LMS functionality and end-to-end operational testing remain in progress.
