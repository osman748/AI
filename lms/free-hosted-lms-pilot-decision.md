# Nova LMS decision: zero-cost hosted pilot

**Decision date:** 2026-11-29  
**Status:** Recommended for a limited pilot; no account has been created and no external LMS is connected.

## Requirement

Nova needs a hosted learning-management system that can be used without buying a hosting plan or managing a server. The platform should support structured courses, learner accounts, assessments, progress tracking and mobile access. The existing WordPress site remains the public curriculum and resource portal; GitHub remains the source of truth for versioned course materials.

## Recommended zero-cost pilot: TalentLMS Free

Official plan page: https://www.talentlms.com/prices  
Official free LMS page: https://www.talentlms.com/free-lms  
Plan explanation: https://help.talentlms.com/hc/en-us/articles/9652402239516-How-TalentLMS-subscription-plans-work

The vendor currently advertises a free plan with:
- Up to 5 users
- Up to 10 courses
- No time limit
- No credit card required
- Hosted cloud portal (no separate hosting purchase)
- Course builder, tests, surveys, discussion boards, certificates, reports, SCORM/xAPI/cmi5 support and mobile apps, subject to current plan entitlements

The free tier is suitable for building and testing a small Nova pilot. It is **not** suitable as Nova's permanent public university platform because the five-user ceiling is extremely restrictive. Confirm the precise definition of active users and any feature restrictions during account creation. Do not promise unlimited public enrolment.

## Proposed pilot course layout

Use one course shell for a coherent subject rather than trying to squeeze all seven years into the ten-course cap. Initial Year 1 pilot could use:
1. Python Programming Foundations
2. Python Control Flow and Functions
3. Data Structures and Object-Oriented Programming
4. Discrete Mathematics and Logic
5. Calculus for Computing
6. Computer Architecture and Digital Logic

The remaining four course slots can be reserved for integrated practice, assessments, a capstone, and instructor/admin testing. This is a provisional pilot layout; align final course names and scope against the user's original curriculum documents before publishing.

Each course should contain:
- Course overview, prerequisites and measurable learning outcomes
- Ordered lessons and curated open resources
- Worked examples and guided practical activities
- Independent exercises and assignment submission instructions
- Quizzes or knowledge checks
- Assessment rubric and feedback guidance
- Completion criteria and accessibility/mobile notes

Do not upload copyrighted textbooks or paid course materials. Link to legitimate open versions and record licence/access conditions in the Nova resource catalogue.

## Architecture and migration safeguards

- Public portal: https://novase1.wordpress.com/
- Curriculum and guided workbooks: remain published on WordPress.
- Version-controlled content: https://github.com/osman748/AI
- LMS pilot: TalentLMS Free, if the user creates and authorizes the account.
- Internal planning and source verification: Nova Notion workspace.

Keep master lesson content in Markdown in GitHub and use the LMS as a delivery layer. This reduces vendor lock-in. Export course content, learner records and assessment data periodically where the plan permits. Do not place sensitive personal data in the pilot.

## Alternatives checked

### MoodleCloud
Official page: https://www.moodlecloud.com/free-trial/
Hosted by Moodle, but the free trial is time-limited to 28 days, up to 50 users and 1 GB storage; it is not a permanent free plan. Current Starter paid plan is shown at US$160/year for 50 users and 1 GB storage (taxes may apply).

### Google Classroom
Official page: https://edu.google.com/intl/en-US/workspace-for-education/products/classroom/
Potential no-cost classroom workflow for eligible education users, but it is not a full public-facing Nova LMS with an independent open enrolment catalogue. Workspace for Education eligibility and edition terms need confirmation.

### LearnHouse
Open-source repository and self-hosted version: https://learnhouse.app/oss
The open-source software is free, but the official page says it runs on your own server and requires Docker, at least 1 CPU core and 2 GB RAM. Hosted LearnHouse Cloud is a separate offering. It does not meet the no-hosting-cost requirement without a separate free compute provider.

### Canvas Free-for-Teacher
Do not select as the current foundation without checking service availability directly. Search results contain conflicting 2026 claims about its availability; no reliable confirmation of a stable new-account signup was established in this review.

## Implementation checklist

1. User creates a TalentLMS Free account using an email they control.
2. User shares the portal URL and invites the assistant only through an officially supported authorized integration, if one becomes available. Never share passwords or verification codes.
3. Configure Nova branding, public-facing description, instructor roles and learner privacy settings.
4. Build one Year 1 course first; test lesson display, quiz, assignment, rubric, completion tracking, email notifications and phone browser/app experience.
5. Verify the actual five-user and ten-course restrictions in the live account.
6. Invite a very small test group only after privacy and access settings are checked.
7. If the pilot succeeds and more than five users are needed, compare a genuine sponsored/free institutional offer or a managed Moodle plan before committing to paid hosting.

## Procurement conclusion

TalentLMS Free is the most practical hosted no-cost pilot identified in this check. It is a temporary delivery choice for validating Nova's learning workflow, not a long-term platform commitment. No paid hosting should be purchased for this pilot.
