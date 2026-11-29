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
- `platform/` — future application architecture and implementation documentation.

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

## Learning platform application
An initial React/Vite MVP now lives in `platform/app/`. It includes a seven-year CS course catalogue, learner/instructor demo views, course enrolment, lesson navigation, browser-local progress, sample knowledge checks, a learning journal draft, a curated resource library and a research centre with a Scite external link. See `platform/app/README.md` for setup instructions and limitations.

The current MVP is a frontend prototype. It does not yet include production authentication, server-side persistence, secure file uploads, shared learner records, grading workflows, certificate verification or a direct Scite API integration.

## Project status
The WordPress public curriculum and research portal remains active. The independent learning application has begun as an MVP in this repository; backend, security, persistent storage, testing and production deployment remain future milestones.
