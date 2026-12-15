# Nova Accessibility, Multilingual Delivery and Focused Interface Standard

**Prepared:** 15 December 2026  
**Status:** Product and content acceptance standard.

## 1. Design goal

Nova must be usable across countries, devices, languages, bandwidth conditions and disability access needs. The interface must support a focused academic journey rather than forcing learners through endless scrolling or an undifferentiated list of courses.

## 2. Focused page architecture

The primary navigation should be organised around student tasks:

- **Home:** personalised next steps, deadlines, support notices and current projects.
- **Schools:** academic disciplines, faculty purpose, academic leadership and programme availability.
- **Programmes:** coherent multi-year progression, entry requirements, outcomes, electives and practical requirements.
- **My Learning:** enrolments, weekly plan, progress, mastery gaps, feedback and deadlines.
- **Classrooms:** course syllabus, daily lessons, assessments, instructor announcements and discussion.
- **Practical Learning:** virtual labs, simulations, local facility directory, placement eligibility and practical evidence.
- **Projects & Portfolio:** project briefs, milestones, submissions, demonstrations and evidence of competence.
- **Research:** literature discovery, methods, ethics and research outputs.
- **Careers & Enterprise:** skills translation, career planning, entrepreneurship, cooperative models and opportunity verification.
- **Library:** books, open educational resources, software, datasets, dictionaries and subject references.
- **Languages:** language centre, proficiency pathways, practice and professional communication.
- **Community:** faculty forums, cross-university forum, alumni and mentoring when staffed.
- **Accessibility:** access preferences, assistive technology guidance, accommodations and reporting barriers.
- **Support:** help requests, appeals, safeguarding and service-status information.

Each destination must be a focused page with a clear heading, breadcrumb, meaningful sub-navigation and short sections. Long lesson content belongs in the classroom/lesson route, not on the school landing page. Use pagination, tabs or progressive disclosure for long resource lists, while preserving direct links and screen-reader clarity.

## 3. Learner-controlled appearance and language

Offer user-selectable:
- light, dark and high-contrast themes;
- text size and line spacing;
- reduced motion;
- preferred interface language;
- preferred date/time format and time zone;
- language-learning preferences;
- captions/transcripts and audio playback preferences.

Interface language and subject-language learning are separate settings. A learner may use a French interface while studying physics in English, or use an English interface while learning Arabic. Preserve RTL direction and script shaping for Arabic and other right-to-left languages.

## 4. Accessibility baseline

Use WCAG 2.2 AA as the target, subject to independent accessibility audit. Implement:
- semantic headings, landmarks, labels and form instructions;
- keyboard navigation and visible focus;
- sufficient text and non-text contrast;
- meaningful alternative text;
- captions for video and transcripts for audio;
- audio descriptions where visual information is essential;
- screen-reader compatible charts, tables and diagrams;
- no colour-only information;
- accessible authentication and error recovery;
- sufficient touch target size;
- zoom/reflow without loss of content;
- reduced-motion support;
- accessible quizzes, drag/drop alternatives and time-limit accommodations;
- accessible document formats and downloadable alternatives.

Automated accessibility scans are useful but cannot replace disabled-user testing and manual assistive-technology review.

## 5. Sign-language inclusion

Sign languages are full natural languages with their own grammar and regional variation. Nova must:
- partner with Deaf educators, sign-language interpreters and local Deaf organisations;
- prioritise Ghanaian Sign Language for Ghana-based cohorts and add other national sign languages according to learner demand and qualified capacity;
- label the exact sign language and dialect/variety used;
- provide sign-language video for priority instructional and support content where feasible;
- include captions and transcripts as additional, not interchangeable, access modes;
- avoid presenting automated avatars or machine-generated signing as authoritative without Deaf-led validation;
- include sign-language access in support, orientation and safeguarding information.

Ghanaian Sign Language, British Sign Language, American Sign Language and other sign languages are not interchangeable.

## 6. Multilingual academic content

Each content record should include:
- content language and locale;
- script and direction;
- original versus translated status;
- translator/editor identity and review status;
- subject-specific terminology record;
- source and licence;
- version and review date;
- accessibility assets;
- localised examples and legal/safety references.

Machine translation may support discovery or drafting, but high-stakes instructions, assessment keys, safety guidance, legal notices and professional terminology require qualified human review.

## 7. Low-bandwidth and offline learning

- Text-first page rendering and progressive loading.
- Responsive design for phones, tablets and desktop.
- Downloadable, rights-cleared lesson packs.
- Audio/video quality controls and transcripts.
- Offline drafts with explicit sync state and conflict resolution.
- No large media auto-play.
- Clear data-use warnings and an option to defer nonessential media.
- Test with constrained bandwidth and low-memory devices.

## 8. Privacy and accommodations

Disability, health and accommodation details are sensitive. Collect only what is necessary, explain purpose, restrict access and establish retention/deletion rules. Do not disclose accommodation details to a placement host without the learner's informed consent and a specific need.

## 9. Acceptance and audit

Before release, test:
- keyboard-only journeys from registration through assessment and support;
- at least one screen reader on desktop and mobile;
- contrast, zoom, reflow and focus states;
- captions/transcripts and audio controls;
- RTL Arabic content and mixed-direction text;
- sign-language assets with Deaf reviewers;
- low-bandwidth and offline recovery;
- accessible project, lab and placement workflows;
- learner feedback and issue remediation.

A visual theme selector or translation toggle alone does not establish accessibility or multilingual readiness.
