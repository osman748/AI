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

- The canonical CS teaching map is structured into 250 imported lesson sections: 20 each for Years 1–5, 100 five-day sections across 20 Year 6 modules, and 50 Year 7 specialist-track days across five tracks. These are instructional sections, not 250 independently validated courses or proof that every section meets the full teaching-quality standard.
- Years 1–5 have day-by-day teaching sequences. Year 6 covers advanced systems, AI/ML, LLM engineering, cybersecurity and distributed systems. Year 7 offers five distinct specialist tracks: enterprise database/cloud, bioinformatics, security research, embedded systems and real-time graphics.
- Year 1 Day 20 has been expanded into an integrated Python data-processing and Boolean-logic capstone. Year 1's browser Python lab now checks the mathematical domain of rectangle dimensions and rejects negative lengths.
- The learner application now opens directly into the classroom lesson view; the course catalogue remains a secondary navigation destination. The classroom player renders authored lesson bodies and includes a browser-based Python practice lab for the first lesson.
- Account-backed enrolment, lesson study records, quizzes, assignment submissions/grading, research notes and certificates are implemented in the API. A study-completion record is not a mastery credential; mastery evidence and lesson-specific assessment linkage still require further implementation and verification.
- The latest curriculum quality workflow reports 250/250 sections passing its automated screen for minimum length, instructional-component signals and absence of generic templates. Platform CI also checks builds, database migrations, API smoke tests and learner journeys. These automated checks are review aids, not human academic validation.
- WordPress remains a public-facing knowledge and curriculum site. The React application and API are the intended learning environment; WordPress pages are not a substitute for the teacher-led classroom.
- The current resource catalogue covers Years 1–7 and records access/licensing caveats. The 59-source Years 2–7 gap-filling report and active research gap register are in `research/year-2-to-7-gap-filling-oer-report-2026-11-28.md`. A source being free to view does not automatically grant permission to republish it.
- Nova is still a developing platform. The seven-year CS structure exists, but the entire lesson set has not yet been independently reviewed against every criterion in `docs/TEACHING-QUALITY-STANDARD.md`; interactive teaching tools beyond the first Python lab, mathematics workspaces, logic simulators, and persistent mastery evidence remain incomplete. No accreditation or external degree-awarding authority is claimed.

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
