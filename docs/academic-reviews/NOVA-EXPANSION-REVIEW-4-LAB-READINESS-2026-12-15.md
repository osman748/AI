# Nova Expansion — Review Pass 4: Lab Readiness and Student Acceptance

**Review date:** 2026-12-15  
**Scope:** Post-student-acceptance review of the language-centre and Digital Forensics draft expansion.  
**Review type:** Internal editorial, academic-boundary and release-readiness review. This is not independent subject-matter approval.

## 1. Trigger and review question

The guided student acceptance discussion surfaced a need to ensure the Digital Forensics course does not imply that specialist practical artefacts exist merely because a topic is covered in the curriculum. This pass reconciles every described practical activity against the actual repository contents and records the learner review without treating it as professional certification.

## 2. Finding — specialist lab availability was overstated

The 20-session Digital Forensics curriculum previously referred to hands-on deleted-file recovery, Windows/Linux event logs, a full browser profile, PCAP analysis, memory-image analysis, sandbox reports, mobile backups, cloud audit exports and a combined endpoint-image/PCAP/cloud capstone. Those artefacts are not supplied in the repository's current forensic lab pack.

The only currently supplied reproducible forensic practical is Case 01: a synthetic 16-event structured-log correlation exercise spanning endpoint, identity-provider, network-flow-summary and browser-history records, with a student workbook, instructor guide and offline parser.

This was a material curriculum-accuracy issue. A reference to a tool or a hypothetical exercise must not be read as evidence that an executable lab, dataset or validated expected output exists.

## 3. Corrective actions completed

1. Added a prominent practical-asset availability and assessment-boundary section to the Digital Forensics daily curriculum.
2. Rewrote the relevant lesson activities as conceptual/tabletop exercises or Case 01-based structured-log tasks where appropriate.
3. Explicitly stated that no disk image, deleted-file image, separate Windows/Linux event-log pack, browser-profile image, PCAP, memory image, malware sample/sandbox report, mobile backup or cloud-audit dataset is currently supplied.
4. Clarified that Wireshark, Volatility, Autopsy and similar references are learning resources for possible future practicals, not proof of a validated lab.
5. Added automated audit guards to fail if the previous unsupported hands-on claims reappear or the asset-availability boundary is removed.
6. Added a separate student acceptance-review record. It distinguishes demonstrated discussion-level reasoning from areas where the instructor supplied the worked technical resolution.
7. Added Case 02 (evidence-transfer discrepancy) and Case 03 (acquisition completeness) as explicitly labelled paper-based tabletop exercises, with instructor model findings and the corrected time intervals.
8. Extended the curriculum and CI guard to remove remaining implied availability of disk-image, recovered-file, memory-output, malware-report and cloud-object-access artefacts that are not in the repository.

## 4. Student acceptance review record

The learner's guided discussion covered timestamps, clock offsets, evidence integrity, SHA-256, chain of custody, parser reconciliation, personal attribution, shared devices, coercion, transfer discrepancies and acquisition completeness.

The learner demonstrated developing reasoning about evidence limitations and investigative neutrality. Corrections were recorded where the learner inferred unauthorised activity or a back door from hash mismatches or missing transfer documentation. A SHA-256 mismatch is an integrity warning, not proof of tampering or disclosure; a missing acknowledgement is a documentation gap, not proof of intrusion.

The Case 02 time arithmetic was reconciled: collection to receipt is 50 minutes; receipt to the second hash is 15 minutes; collection to the second hash is 65 minutes. The Case 03 worked resolution was supplied by the instructor after the learner stated they were tired; it is not recorded as an independently demonstrated answer.

## 5. Validation evidence

The prior reviewed head passed both curriculum-quality and platform CI. The final lab-readiness revision passed current-head curriculum-quality run 49443625868 and platform CI run 49443625942. The curriculum audit passed all seven Computer Science years, the eight additional faculty pathways, the three language curricula and the Digital Forensics curriculum; Case 01 execution, parser regression, Case 02/03 tabletop checks and the specialist-lab availability guard passed. Platform CI passed backend validation/build/policy/smoke, isolated synthetic backup/restore verification, frontend build/E2E and deployed-service smoke. These are automated engineering results, not external subject-matter approval or a production backup/restore drill.

Automated CI verifies structural requirements and regression conditions. It does not establish that external links are live, resources are licensed for redistribution, instruction is pedagogically effective, or a forensic tool workflow is professionally sound.

## 6. Remaining release blockers

- French educator review and signed decision.
- Modern Standard Arabic educator review and signed decision.
- Standard Mandarin educator review and signed decision.
- Practising digital-forensics examiner review.
- Jurisdiction-aware legal/privacy and safeguarding review.
- Accessibility testing, including Arabic RTL, mixed-direction text, keyboard, screen reader and mobile use.
- Rights-cleared, human-reviewed audio and transcripts; device TTS is not a substitute.
- Development and practitioner validation of each specialist forensic lab before it is described or assessed as hands-on.
- Owner verification of production backups and a disposable production restore drill.
- Final current-head CI success and explicit owner publication approval.

## 7. Decision

**Conditional internal pass for editorial and implementation corrections only. Not approved for public student release or production import.**

Keep all four supplemental pathways unpublished and keep the PR in draft until the independent review and operational release gates are evidenced. Do not describe the programme as accredited, professionally certified or equivalent to an official language qualification.
