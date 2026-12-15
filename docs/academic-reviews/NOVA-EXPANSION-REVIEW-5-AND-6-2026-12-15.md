# Nova Expansion — Independent Internal Re-review Passes 5 and 6

**Date:** 2026-12-15  
**Branch:** `nova-language-forensics-expansion`  
**Review target before this record:** `82a9c81d99715fa96655d0bedcb645f7a058c3af`  
**Review type:** Two additional internal engineering, release-boundary and evidence-consistency passes. These reviews are not independent professional sign-off, accreditation or legal approval.

## Pass 5 — Engineering, data integrity and release-gate review

### Scope examined
- Pull request #152 metadata and all 38 changed-file entries.
- The four existing expansion review records and the comprehensive verification and external sign-off frameworks.
- The curriculum importer, supplemental course mastery question banks, lesson-assessment extraction logic, language/forensics audit, Case 01 parser and synthetic source dataset.
- The language-practice component and lesson-body renderer.
- Current-head GitHub Actions evidence available at the time of review.

### Finding 5.1 — supplemental publication gate did not cover every pre-existing child record

The importer explicitly unpublished each supplemental course and the lesson/quiz rows it reconciled by current lesson position. However, it only updated the first existing course assignment. It did not first force every pre-existing lesson, quiz and assignment belonging to each supplemental course to unpublished. A stale, manually-added or extra child row outside the current reconciliation path could therefore retain a published flag after an importer rerun.

**Severity:** High release-control defect; potential unintended exposure of supplemental material.

**Correction committed:** The importer now executes course-scoped bulk updates to set every existing lesson, quiz and assignment to `published: false` for each supplemental pathway before reconciling current content. The course itself is also explicitly unpublished. This is a defensive release-gate correction; it does not modify production data until an authorised deployment/import occurs.

**Regression guard added:** The language/forensics audit now checks that the importer contains all three child-record bulk unpublish operations. The exact-head CI result is pending at the time this record was authored.

### Other findings reviewed

- Case 01 remains explicitly synthetic and the parser refuses datasets not marked `TRAINING_ONLY_SYNTHETIC`.
- The parser preserves source timestamps, applies the stipulated two-minute adjustment only to the named synthetic endpoint source, retains duplicate timestamped rows, reports skipped records and warnings, and records source/output SHA-256 values.
- The source dataset has 16 events across four synthetic evidence sources. The case does not identify a human operator, establish archive contents or prove a specific file transfer.
- Case 02 and Case 03 are tabletop exercises, not executable acquisition labs.
- The language curricula explicitly avoid CEFR/HSK certification claims and identify qualified educator review as outstanding.
- Browser/device speech synthesis is not represented as native-speaker audio; microphone recording is optional and described as browser-local, not uploaded to Nova.
- The review/sign-off framework correctly distinguishes automated structural checks from educator, practitioner, legal/privacy, accessibility and rights-holder decisions.

## Pass 6 — Independent cross-check of claims, tests and release status

### Checks performed
1. Re-read the existing internal review records and compared their claimed corrections with the actual source files and release-gate framework.
2. Compared PR #152's current changed-file inventory and branch state with the review scope.
3. Checked actual GitHub review submissions and inline threads.
4. Checked workflow runs associated with the exact commit, rather than relying on earlier green runs.
5. Compared the documented synthetic forensic scope with the actual dataset, parser and supplied lab files.

### Results

- GitHub PR #152 has no submitted review objects and no inline review threads. The four existing markdown review records are internal review artefacts, not GitHub reviewer approvals.
- The current PR is a draft and remains unmerged. The supplemental pathways are designed to remain unpublished.
- At the pre-fix commit, comprehensive verification, curriculum quality and platform CI all passed. The platform CI included isolated database migration/import/audit, API build, policy/smoke checks, synthetic encrypted backup/restore, frontend build/E2E and deployed-service smoke.
- Those workflow results are automated evidence only. The synthetic backup/restore job is not a production database backup or a production restore drill.
- The actual supplied Digital Forensics lab inventory supports one reproducible Case 01 structured-log parser exercise and two paper tabletop exercises. It does not support claims that disk, memory, mobile, cloud-acquisition, malware or PCAP practical datasets are already supplied and validated.
- The reviewer outreach register records thirteen messages, one explicit DNS bounce, no confirmed expert acceptance and no completed independent sign-off. A Sent record or absence of a bounce is not proof that a reviewer read or accepted an invitation.
- The university-wide practical inventory and student-success/advising framework are planning and capability specifications. They do not prove that every faculty has staffed laboratories, qualified instructors, accessibility support, safeguarding personnel or guaranteed service capacity.

### Outcome

**Internal re-review:** Conditional pass for the reviewed draft, subject to successful exact-head CI after the publication-gate correction.

**Blocking release conditions remain:**
- French educator sign-off.
- Modern Standard Arabic educator sign-off.
- Standard Mandarin educator sign-off.
- Practising digital-forensics examiner review.
- Ghana/jurisdiction-aware legal, privacy and safeguarding review.
- Manual accessibility testing with assistive technology, keyboard, mobile and Arabic bidirectional content.
- Rights-cleared, human-reviewed language audio and transcripts.
- Development and practitioner validation of any specialist forensic labs before they are advertised or assessed as executable practicals.
- Production encrypted backup configuration and successful disposable restore drill.
- Exact-head CI success and explicit owner release approval.

**Decision:** Do not merge or publish this draft as a student-facing release until the applicable independent sign-offs and operational gates are evidenced. This decision protects the integrity of the university programme; it does not prevent continued work on the isolated branch.
