# Nova Learning Platform — MVP

Nova is an independent, multi-disciplinary learning and research platform. Computer Science is the first structured pathway.

## Run locally
- Install Node.js 20 or newer.
- Copy `.env.example` to `.env` and set `VITE_NOVA_API_URL` to the API origin (default local API: `http://localhost:4000`).
- Run `npm install`.
- Run `npm run dev`.
- Start and seed the API separately; follow `../api/README.md`.

## Current prototype capabilities
- Seven-year Computer Science course catalogue seeded from Nova's supplied curriculum summaries.
- Learner and instructor demo-preview views.
- Learner registration and sign-in connected to the backend API.
- Account-backed course enrolment and lesson completion synchronisation.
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
- Search requests are proxied through Nova's backend, so an optional Semantic Scholar key stays server-side. Provider rate limits and API terms still apply.
- Signed-in learners can save and retrieve research notes through the backend. Signed-out research notes remain local to the browser.

Official documentation:
- Crossref REST API: https://www.crossref.org/documentation/retrieve-metadata/rest-api/
- Semantic Scholar API: https://api.semanticscholar.org/api-docs/

## Important limitations
The frontend now has an initial account and persistence integration, but it is not production-ready. The API and PostgreSQL must be deployed and configured before account features work outside local development. Demo progress can still be browser-local when signed out. There is no secure file upload, email verification, password recovery, MFA, payment processing, complete quiz engine, certificate verification or production-grade admin console. Scholarly integrations retrieve provider metadata; they do not fetch and analyse full-text papers or automatically determine citation intent.

## Next engineering milestones
1. Deploy the API and PostgreSQL using the configuration in `../api/README.md`.
2. Complete quiz authoring/attempts, email verification, password reset and MFA.
3. Add secure file storage, learner notifications, certificates and expanded instructor analytics.
4. Add automated integration/security tests, accessibility checks, backups and operational monitoring.

## Content integrity
The seven-year curriculum summaries reflect Nova's existing project scope. The small lesson samples are original starter prompts, not complete academic lessons. Verify external resources, access terms and licences before reuse. Unverified bibliographic references must remain labelled as unverified.
