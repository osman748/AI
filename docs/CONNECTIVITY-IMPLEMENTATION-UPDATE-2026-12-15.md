# Nova connectivity and programme-experience implementation update

**Date:** 15 December 2026  
**Branch:** `nova-connectivity-institutional-learning`  
**Status:** Changes committed to an isolated branch; not yet merged or deployed.

## Completed in this work session

### Institutional architecture and practical learning
- Added `docs/CONNECTIVITY-AND-PHYSICAL-FACILITIES-PARTNERSHIP-PLAN.md`.
- Defined a distributed host-facility model so Nova can connect learners to existing local universities, technical universities, research institutes, farms, workshops, laboratories, archives, aviation training providers and other qualified organisations instead of building costly facilities itself.
- Defined global learner-to-host matching, consent, placement lifecycle, due diligence, supervision, safety, accessibility, costs, written agreements and partner-record requirements.
- Identified KNUST in Kumasi as the initial science/engineering anchor and University of Ghana as an additional regional partner lead. Added Kumasi Technical University, CSIR institutes, UCC, UDS and specialist aviation/science organisations as leads requiring current official contact verification.
- Explicitly distinguishes online theory, virtual simulations, physical experiments and regulated supervised practice.

### Actual partner outreach
Eleven separate collaboration enquiries were sent through the connected Gmail account on 15 December 2026:
- Seven KNUST departments/faculties: Physics, Chemistry, Biochemistry & Biotechnology, Civil and Geo Engineering, Electrical and Computer Engineering, Mechanical Engineering, Chemical Engineering.
- Three University of Ghana units: School of Arts, School of Social Sciences, University of Ghana Business School.

The enquiries ask about a small, supervised pilot, eligible activities, departmental liaisons, prerequisites, capacity, safety, accessibility, insurance/liability, approvals and whether outreach-supported/no-fee/low-cost access might be possible. They do not assume facilities are free or commit Nova to any cost, dates, liability, cohort size or exclusive arrangement.

Exact Gmail message IDs and recipient addresses are recorded in `docs/academic-reviews/NOVA-PHYSICAL-PRACTICAL-PARTNER-OUTREACH-REGISTER-2026-12-15.md`. All eleven are recorded as **sent; awaiting response** at the time of this update. None is an active partnership.

### Programme-led learning and student innovation
- Added `docs/NOVA-PROGRAMME-BASED-LEARNING-AND-STUDENT-INNOVATION-FRAMEWORK.md`.
- Defines programme-level academic journeys, school/programme front doors, year/term progression, classroom experience, mastery evidence, practical work, portfolio milestones and capstones.
- Adds a cross-disciplinary innovation and enterprise spine: problem identification, research, design, prototyping, testing, costing, communication, IP/licensing, customer discovery and sustainable delivery.
- Requires programme outputs that demonstrate capability without promising employment, income or business success.

### Accessibility and multilingual inclusion
- Added `docs/NOVA-ACCESSIBILITY-MULTILINGUAL-AND-FOCUSED-INTERFACE-STANDARD.md` and a 20-session professional language/AI-era communication pathway blueprint.
- Defines focused student destinations, light/dark/high-contrast modes, preferred interface language, RTL support, low-bandwidth/offline learning, captions/transcripts, screen-reader/keyboard support, Deaf-led sign-language design and independent accessibility testing.
- Makes clear that Ghanaian Sign Language, BSL, ASL and other sign languages are distinct and require Deaf-led local expertise.

### Student-facing application changes
- Added `SchoolProgrammeView.jsx` and replaced the catalogue-style faculty course-card grid with a school selector and sequenced year-by-year progression map.
- The landing page now opens at the student overview instead of dropping learners directly into a course listing.
- Renamed the navigation destination to “Schools & programmes”.
- Added “Practical learning”, “Projects & portfolio”, “Careers & enterprise” and “Mentors & alumni” focused pages.
- Added “Accessibility” preferences for light, dark and high-contrast appearance, preferred interface language (explicitly marked as a saved preference, not full translation), and reduced-motion preference.
- Added CSS for the new focused pages, dark/high-contrast themes and reduced-motion preference.
- Added a practical-facility status statement that clearly says ten enquiries were sent and no placements are yet confirmed.

## Validation still required

- Run the complete frontend build, Playwright E2E, backend policy/smoke and curriculum-quality workflows on the exact branch head.
- Manually inspect the responsive programme progression page and all new navigation destinations at desktop and mobile widths.
- Run keyboard, screen-reader, high-contrast and reduced-motion checks; the initial preference controls are not an accessibility certification.
- Confirm that each current school/faculty grouping and programme-year sequence is accurate against the authoritative programme map and database.
- Update the programme model/API later so year/term, outcomes, prerequisites, practical requirements, academic review status and partner availability are first-class data rather than inferred from course labels.
- Verify and contact Kumasi Technical University, CSIR institutes, UCC, UDS, aviation organisations and other specialist facilities only after checking their current official contact routes.
- Wait for institutional replies; conduct due diligence and obtain written agreements before advertising placements.
- No production deployment, database migration, paid service, facility payment or legal commitment has been made by this work.

## Release boundary

The current changes are a tested-candidate preparation, not an accredited university launch. External academic review, institutional partner acceptance, safety/accessibility due diligence, staffing, legal review and applicable registration remain separate requirements.


### Partnership and student aid templates
- Added a draft host-facility MOU and a facility due-diligence checklist; neither is a signed agreement.
- Added a student-facing aid page that states no scholarship fund is confirmed and applications are not open.

- The Practical Learning page now names KNUST (eight departmental contacts) and the University of Ghana (three units) as initial outreach recipients, explicitly labelled invited/awaiting response rather than confirmed partners.


## Global practical-learning expansion

- Added [global distributed practical-learning network](./GLOBAL-PRACTICAL-LEARNING-NETWORK.md), including multi-region host categories, five delivery modes, local matching, academic equivalency and regulated-activity boundaries.
- Sent seven global enquiries to Fab Foundation, WorldSkills International, Open University OpenSTEM Labs, CGIAR, IAU Office for Astronomy Outreach, EPICS in IEEE and ASME Engineering Education & Outreach. All are awaiting response; none is a confirmed partner.
- Added a public student-facing global outreach directory to Practical Learning and tests for its visibility.
- Added official discovery directories for Fab Labs, WorldSkills members, IEEE/ASME sections, CGIAR centres and IAU outreach offices.
- The design explicitly does not require international travel to Ghana and does not promise free host access. Any third-party fees require disclosure and separate approval.

- A second tranche of six regional enquiries was sent to UNESCO-UNEVOC, EURASHE, Polytechnics Canada, SENAI CIMATEC (Brazil), TAFE Queensland (Australia) and Queensborough Community College (United States). Total global enquiries: 13. The Practical Learning page lists all 13 network/institution enquiries and links to their official facility/member directories. All remain awaiting response; no partnership is confirmed.

- A third tranche added four Asia-focused enquiries: IIT Madras Centre for Innovation referral route, NUS Nanoscience Initiative, NTU Global Partnerships and CSIR India Industry Interface. Total global enquiries now 17; all await responses and none is a confirmed host.
