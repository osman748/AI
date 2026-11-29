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
- Research centre with live scholarly search through the Crossref REST API and Semantic Scholar Academic Graph API.
- Research result records display available metadata, abstracts, DOI/record links, provider citation counts and open-access PDF links when supplied by Semantic Scholar.
- Learners can save a critical research note and a manually selected evidence assessment (supporting, contrasting, mentioning, methodological/contextual or not assessed).

## Free research-source integration
- **Crossref REST API:** public metadata search; no sign-up required. It provides DOI and publisher-deposited bibliographic metadata, and some records include abstracts and citation counts.
- **Semantic Scholar Academic Graph API:** public paper search with abstracts, author metadata, citation counts and open-access PDF links where available. API availability and rate limits apply. Anonymous requests can be throttled; the research screen accepts an optional API key in the request header. Keep keys private and do not use this browser-only key field on shared devices.
- Neither service should be treated as a Scite-equivalent citation-context classifier. A citation count does not show whether a paper supports or contradicts another paper. Nova therefore requires a researcher to read the relevant passage and record the reason for their classification.
- Search requests are made from the browser to the providers. If a provider changes CORS policy, rate limits or API terms, a server-side proxy may be needed.
- Research notes are saved in browser local storage only; they are not shared across devices or accounts.

Official documentation:
- Crossref REST API: https://www.crossref.org/documentation/retrieve-metadata/rest-api/
- Semantic Scholar API: https://api.semanticscholar.org/api-docs/

## Important limitations
This remains an MVP frontend prototype. Demo progress and notes use browser local storage and are not shared across devices or users. There is no production authentication, server-side database, secure file upload, email service, payment processing, LMS-grade assessment engine, certificate verification or shared research library. The scholarly integrations retrieve provider metadata; they do not fetch and analyse full-text papers or automatically determine citation intent.

## Next engineering milestones
1. Add backend API, PostgreSQL schema and migrations.
2. Implement secure authentication, role-based access and enrolment.
3. Persist lessons, quizzes, assignment submissions, grading, research notes and audit events server-side.
4. Add instructor authoring workflow and learner analytics.
5. Add server-side scholarly API proxy, caching, rate limiting and source provenance.
6. Add tests, accessibility checks, backups, privacy controls and deployment configuration.

## Content integrity
The seven-year curriculum summaries reflect Nova's existing project scope. The small lesson samples are original starter prompts, not complete academic lessons. Verify external resources, access terms and licences before reuse. Unverified bibliographic references must remain labelled as unverified.
