> **Free to use • Actively in development • Contributions welcome**
>
> **Explore Nova:** [Open the learning platform](https://nova-web-qqwc.onrender.com) · [Visit Nova Learning](https://novase1.wordpress.com/)
>
> Nova is a free, independent open-learning project being built in public. It is **not finished**: courses and platform features are still being improved, and some material needs qualified academic review and source verification. It is not an accredited university and does not award accredited degrees.
>
> **Help make Nova better:** students can try the platform and report bugs; educators and subject specialists can review lessons and assessments; developers can contribute code; researchers, translators and volunteers can help improve resources and accessibility. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [open issues](https://github.com/osman748/AI/issues).
>
> There is no charge to use Nova during this development phase. The project is community-supported and welcomes constructive feedback and contributions. Availability and features may change while development continues.
>
> ---
>
# Nova — Open Learning, Research & Discovery Across Disciplines

Nova is an independent, teacher-led learning platform and open knowledge commons. The live catalogue currently contains 68 published year-level courses across nine disciplines and seven academic years, with 1,398 published daily lessons, 1,466 published quizzes, 68 published assignments and 64 course-prerequisite edges. Computer Science is the first programme benchmark and priority for detailed academic review. The eight other faculties also have seven year-level courses in production; their presence and lesson counts do not by themselves establish academic equivalence, independent review or accreditation. All nine pathways still require subject-matter review, lesson-level source verification and assessment moderation. French A1–C2 and digital-forensics foundations are being developed as additional unpublished pathways and are not included in the 68-course live catalogue.

- **Learner platform:** https://nova-web-qqwc.onrender.com
- **API readiness:** https://nova-api-nnq6.onrender.com/api/health/ready
- **Public knowledge and resource site:** https://novase1.wordpress.com/
- **Source repository:** https://github.com/osman748/AI

The WordPress site is the public information/resource site. The React application and API provide the actual learning platform.

## Current Computer Science programme

The repository contains a seven-year CS curriculum corpus with **270 instructional sections**: 200 across Years 1–6, a 20-day shared Year 7 research/capstone core, and five alternative 10-day specialist studios. The intended published structure is twelve course records: six for Years 1–6, one Year 7 common core and five distinct elective studios. Learners complete the common core and select one specialist studio; the five alternatives are not a single 50-lesson sequence. The initial additional faculty pathways include 20-day Mathematics and Physics foundations, followed by a 23-day Engineering Foundations pathway and a 22-day Chemistry Foundations pathway and a 22-day Biology Foundations pathway and a 21-day Arts and Humanities Foundations pathway and a 20-day Social Sciences Foundations pathway and a 20-day Business and Management Foundations pathway:

| Year | Sections | Main emphasis |
|---|---:|---|
| 1 | 20 | Python, programming foundations, discrete mathematics, calculus and digital logic |
| 2 | 20 | Java, C, object-oriented design, algorithms, memory and databases |
| 3 | 20 | Operating systems, systems programming, networks, search and distributed systems |
| 4 | 20 | Computation theory, compilers, Rust, TypeScript and GPU computing |
| 5 | 20 | Backend engineering, React, Next.js, containers, orchestration and streaming |
| 6 | 100 | Advanced systems, C++, Rust, Go, ML, LLM engineering, security and distributed systems |
| 7 | 70 corpus sections | 20-day common research/capstone core + one selected 10-day studio (five specialist options; 50 option sections) |

The source corpus contains 270 instructional sections: 200 across Years 1–6, a 20-day Year 7 common core, and five alternative 10-day specialist studios. The revised importer and seed data define twelve published Computer Science course records: six for Years 1–6, one shared Year 7 common-core course, and five separate specialist electives. Learners must enrol in and master all 20 common-core lessons before choosing a specialist studio. Only one active or completed studio enrolment is allowed at a time; an administrator can withdraw an enrolment if a pathway change is approved. The five alternatives are not a single 50-lesson sequence. The production catalogue already contains the same 270 Computer Science lessons, but Year 7 is still bundled into one legacy 70-lesson course. This deployment replaces that public bundle with one 20-day common-core course and five separate 10-day elective courses without changing the 270-section CS total. The live audit should then confirm 68 published courses and 1,398 total published lessons across the nine disciplines. Automated curriculum checks screen instructional depth and missing components. Passing these checks does **not** mean every lesson has been independently peer-reviewed or that the programme is an accredited degree.

**Academic review evidence:** [Two-pass CS academic review](docs/curriculum/CS-TWO-PASS-ACADEMIC-REVIEW.md) and [270-section verification register](docs/curriculum/CS-LESSON-VERIFICATION-REGISTER.md). These documents record findings and outstanding tests; they do not claim external academic peer review.


## Language learning and digital forensics — unpublished development work

The repository contains a 20-session French A1 foundation and staged A2, B1, B2, C1 and C2 daily curricula. The importer creates these as unpublished courses; it does not make them visible to learners automatically. The A1–C2 sequence has explicit prerequisite edges, four-skill portfolio assessment and an educator-review gate. Internal level labels are not official CEFR certificates. Audio, pronunciation, translations, descriptor mapping and every assessment key require qualified French educator verification before release.

Arabic MSA and beginner Mandarin curricula are also present as unpublished foundations. They are not represented as complete intermediate-to-advanced pathways. Their distinct language standards and spoken-variety considerations require separate curriculum design and specialist review rather than mechanically reusing the French CEFR sequence.

A 20-session Digital Forensics and Incident Investigation foundation is also registered as unpublished. The live API currently has administrative audit-event logging, but not a dedicated forensic case-management, chain-of-custody, evidence-hash verification, timeline-correlation or forensic-reporting workflow. The curriculum and the product capability must be treated separately; neither should be described as a validated forensic service.

## Learning and platform capabilities

- Learner accounts, authentication, programme enrolment and role-based API authorization.
- Teacher-led lesson navigation, saved progress, knowledge checks and assessment history.
- Assignment submission, instructor grading and feedback.
- Lesson-specific evidence submission, instructor review/scoring and learner feedback history.
- Study-completion records are separate from formal lesson mastery. A lesson with a published attached quiz requires the effective mastery threshold; when practical evidence is configured, an instructor must also accept a PRACTICAL or PROOF submission. A lesson without a published attached quiz uses the legacy certificate path of study completion plus instructor-accepted evidence. Withdrawing the final qualifying evidence revokes mastery and affected certificates; after requirements are met again, the same certificate record can be reactivated.
- Instructor authoring and review workflows, admin/audit views and learner dashboards.
- Research discovery through Crossref and Semantic Scholar integrations, plus learner research notes.
- Private file metadata, authenticated API-proxied upload/download/delete, ownership checks and a 20 MB per-file limit.
- A live private-storage startup check that writes, heads, reads and deletes a temporary object in the private Neon bucket.
- Interactive Python practice using browser-based WebAssembly execution, a Boolean gate simulator, a polynomial/derivative workspace, a step-by-step bubble/insertion sort visualizer, a CPU scheduling simulator (FCFS, non-preemptive SJF and Round Robin), a recursive-descent compiler/parser playground, a 2D graphics transformation workspace, a DNA sequence-alignment lab, a defensive STRIDE threat-modelling workspace, an embedded register/bit-mask simulator, a DFA automata simulator, a virtual-memory page-table/TLB simulator, a TF-IDF retrieval and ranking lab, a TCP handshake and sequence-number simulator, a Raft quorum and log-replication simulator, a linear-regression/gradient-descent workspace, and an isolated SQLite SQL studio.

The API never exposes storage credentials or signed storage URLs to the browser. The live storage connectivity self-test has passed. A manual learner-facing upload/download acceptance test is still required.

## Verification

The GitHub Actions pipeline checks:

- Frontend production build and Playwright learner journeys.
- Prisma validation, client generation, database migrations, API build and database-backed smoke tests.
- Learner evidence, instructor review and certificate-gating behavior.
- Automated instructional-depth checks across all seven CS years.
- Deployed API readiness, database connectivity, private-storage verification, programme catalogue and unauthenticated learner-dashboard protection.

These checks validate software behavior. They do not replace academic review, source verification, security review or user acceptance testing.

## Remaining work

1. **Academic quality:** independent review of all 270 sections, worked examples, assessments, answer rationales and references against the teaching-quality standard.
2. **Research and licensing:** verify exact chapters/sections, current access conditions and redistribution licences for every recommended resource.
3. **Teaching tools:** deepen assessment coverage, accessibility and worked explanations in the existing Python, logic, mathematics, algorithms, operating-systems, compiler, machine-learning, SQL, networking, distributed-systems, virtual-memory, bioinformatics, embedded-systems, graphics and security labs; add further discipline-specific tools after academic review.
4. **Learner acceptance:** complete a real authenticated learner upload/download test through the deployed Private Files interface.
5. **Email and identity:** production email delivery requires a verified sender domain and a Resend API key. Set `RESEND_API_KEY` as a Render secret, `EMAIL_FROM` to the verified sender mailbox (Nova automatically appears as the display name), `NOVA_SUPPORT_EMAIL` to the support destination, and confirm `FRONTEND_ORIGIN`. Enable `REQUIRE_EMAIL_VERIFICATION=1` only after a successful delivery test. The public readiness endpoint reports whether email and support forwarding are configured without exposing addresses or secrets. Do not paste API keys into chat. MFA and additional account-security controls remain future work.
6. **Operations:** add a separate private-object-storage backup process, dependency vulnerability remediation, monitoring/alerting and production-grade hosting capacity. The current Render free service may sleep and is not sized for public-scale use.
7. **University breadth:** after the CS programme has passed its academic release gate, complete the eight additional faculties in sequence. Their existing foundation files, course maps and assignment packs are starting evidence, not proof of complete seven-year daily teaching.

Nova is an educational platform in development, not an accredited university or degree-awarding institution. Its certificates are platform completion records, not accredited qualifications. Content is educational and should not be treated as medical, legal or professional safety advice.

## Local development

### API
```bash
cd platform/api
npm install
# Configure DATABASE_URL and JWT_SECRET, plus optional email and private-storage environment variables.
npx prisma generate
npx prisma migrate deploy
npm run db:seed
npm run db:import-curricula
npm run dev
```

### Frontend
```bash
cd platform/app
npm install
npm run dev
```

See `platform/api/README.md` and `platform/api/tests/manual-smoke.md` for API setup and the manual acceptance checklist.
