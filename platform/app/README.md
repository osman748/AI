# Nova Learning Platform — MVP

Nova is an independent, multi-disciplinary learning and research platform. Computer Science is the first structured pathway.

## Run locally
- Install Node.js 20 or newer.
- Run `npm install`.
- Run `npm run dev`.

## Current prototype capabilities
- Seven-year Computer Science course catalogue seeded from Nova's supplied curriculum summaries.
- Learner and instructor demo views.
- Course enrolment, lesson navigation and completion tracking.
- Short knowledge checks with immediate feedback.
- Browser-local learning journal/assignment draft.
- Curated resource catalogue.
- Research record template with citation-evidence categories.
- External Scite link.

## Important limitations
This is an MVP frontend prototype. Demo progress and notes use browser local storage and are not shared across devices or users. There is no production authentication, server-side database, secure file upload, email service, payment processing, LMS-grade assessment engine, certificate verification or direct Scite API integration yet. The Scite link opens its external platform; it does not authenticate or retrieve citation data automatically.

## Next engineering milestones
1. Add backend API, PostgreSQL schema and migrations.
2. Implement secure authentication, role-based access and enrolment.
3. Persist lessons, quizzes, assignment submissions, grading and audit events server-side.
4. Add instructor authoring workflow and learner analytics.
5. Integrate a permitted Scite API or approved connector after credentials and terms are confirmed.
6. Add tests, accessibility checks, backups, privacy controls and deployment configuration.

## Content integrity
The seven-year curriculum summaries reflect Nova's existing project scope. The small lesson samples are original starter prompts, not complete academic lessons. Verify external resources, access terms and licences before reuse. Unverified bibliographic references must remain labelled as unverified.
