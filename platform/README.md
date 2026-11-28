# Platform roadmap — Nova Knowledge Commons

## Product direction

Nova Knowledge Commons is intended to become a cross-disciplinary academic learning and research platform. Computer Science is the first subject pathway. The product should not be named or positioned as a single-course description tag.

## Current implementation

- Public WordPress.com site: https://novase1.wordpress.com/
- Public homepage and site identity: Nova Knowledge Commons — Open Learning, Research & Discovery Across Disciplines.
- Main navigation links to Home, Curriculum, Year 1, Year 3, Resources, Research Standards and About.
- Public seven-year CS curriculum map and individual year overview pages.
- Twenty Year 1 instructional day pages.
- Curated initial CS resource catalogue with access/license caveats and research standards.
- Year 3 syllabus preserved with a partial operating-systems and architecture resource map.
- GitHub repository `osman748/AI` is the curriculum and research documentation workspace.

## Not implemented yet

The WordPress site is currently a public content and learning-resource portal. It is not yet a full learning-management application. The following features require separate application development and testing:

1. Learner accounts, profiles and progress tracking.
2. Course enrolment and personalized learning paths.
3. Search/filter across disciplines, courses, resources and skill levels.
4. Interactive quizzes, auto-marked assessments and saved results.
5. Code execution or secure integration with hosted coding environments.
6. Resource submission, editorial review and change history.
7. Accessibility testing and responsive behavior across mobile devices.
8. Administrative dashboard for curriculum, research and moderation workflows.

## Recommended implementation phases

### Phase 1 — Content foundation
- Preserve supplied source curriculum and track publication status.
- Complete course-level resource mapping and provenance metadata.
- Publish year landing pages and stable navigation.
- Run link and content quality checks.

### Phase 2 — Searchable resource and course catalogue
- Structured data model for disciplines, courses, topics, resources, licenses, access and prerequisites.
- Filters and search.
- Resource verification/review workflow.

### Phase 3 — Learner experience
- Accounts and progress tracking.
- Course enrollment, lesson completion and bookmarks.
- Assessments and feedback.

### Phase 4 — Practical learning
- Safe code runner integration (do not execute untrusted submissions on the WordPress server).
- Project submissions and rubric-based review.
- Optional integrations with external development platforms.

### Phase 5 — Cross-disciplinary expansion
- Add disciplines only with curriculum sources, qualified review and verified learning materials.
- Reuse the same provenance, access, license and assessment standards.

## Non-functional requirements

- Free-to-access core learning experience where hosting and service limits permit.
- Clear distinction between free access and open licenses.
- Mobile-first, low-bandwidth design suitable for learners using phones and limited connectivity.
- Accessibility aligned with WCAG 2.2 AA as a target.
- Privacy-by-design and data minimization; do not collect sensitive information without a clear need.
- Security controls for accounts, uploads, code execution and moderation.
- Backups, audit trail and recovery plan before major site or application changes.
- No fabricated claims about accreditation, certification, institutional endorsement or job guarantees.

## Definition of done for the full platform

The project is not complete merely because a WordPress site is public. Completion requires the implemented learner and research features above, working end-to-end, documented, tested for security/accessibility, and supported by a verified multi-disciplinary catalogue. Current deployment must be described as a content portal until then.
