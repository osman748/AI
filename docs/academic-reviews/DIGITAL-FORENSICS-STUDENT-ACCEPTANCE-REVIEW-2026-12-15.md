# Digital Forensics — Student Acceptance Review Record

**Review date:** 2026-12-15  
**Scope:** Guided discussion-based acceptance review of the draft Digital Forensics and Incident Investigation pathway.  
**Classification:** Internal student-level review record; not independent practitioner validation, certification or legal advice.  
**Case data:** All scenarios discussed are fictional training scenarios. No real person, device, account, organisation or incident is represented.

## 1. Purpose and method

A learner participated in guided questions covering timestamps, clock offsets, timeline interpretation, hashing, chain of custody, parser reconciliation, account attribution, shared-device ambiguity, coercion, evidence integrity and acquisition completeness. Responses were evaluated for reasoning, not as a professional qualification.

## 2. Competencies demonstrated in discussion

The learner demonstrated a developing understanding of the following principles:

- A timestamp describes when a system records an event; it does not independently identify the human actor, intent or authorisation.
- Preserve source timestamps and record normalisation separately. Clock correction requires an evidenced offset and must not be assumed.
- Hashes support byte-level integrity comparisons, not authenticity, provenance, truthfulness or human attribution.
- A parser must disclose missing records, duplicate identifiers, warnings and processing counts. Investigators must reconcile source datasets against parser output.
- Account authentication does not establish that the account owner personally performed a later action. Shared sessions, shared devices, compromised credentials and coercion remain hypotheses requiring corroboration.
- Matching hashes support byte-identical copies, not proof that a source is genuine.
- Missing records or incomplete documentation are limitations; they do not independently prove tampering, a back door, misconduct or absence of an event.
- Investigators should preserve originals, work from verified copies, document discrepancies and actively test alternative explanations.
- Findings should distinguish observations, inferences, hypotheses and unresolved questions.

## 3. Corrections and learning points recorded

### 3.1 Hash discrepancy and independent verification

A third independent hash calculation can help diagnose a disagreement, but SHA-256 is not a majority vote. If all examiners hash the exact same bytes using the same algorithm and correct procedure, the results should match. A mismatch requires checking the exact input, algorithm, file/copy identity, procedure, tool behaviour and handling history before attributing cause.

### 3.2 Shared device and personal attribution

An authenticated account and endpoint event associate activity with a recorded account/session and device context. If multiple people can access the device, personal attribution remains undetermined unless independent corroboration supports it. Interviews may generate investigative leads but do not alone establish who operated the device.

### 3.3 Evidence-transfer discrepancy — Case 02

Scenario records:
- Device reportedly collected at 08:30 UTC.
- First hash recorded at 08:45 UTC.
- Device received at 09:20 UTC.
- Second hash recorded at 09:35 UTC.
- The two reported hashes differ and no signed transfer acknowledgement exists.

Time calculations:
- Collection to receipt: 50 minutes.
- Receipt to second hash: 15 minutes.
- Collection to second hash: 65 minutes (1 hour 5 minutes).

The mismatch is an integrity warning, not proof of unauthorised disclosure or a culprit. The missing acknowledgement is a chain-of-custody documentation gap, not proof of a back door. The correct response is to secure the device, preserve the existing records, verify device identity and exact hash inputs/procedures, obtain acquisition logs and statements, document the transfer gap, and conduct any acquisition through an appropriate write-protected workflow. Preserve and investigate; do not discard the evidence or make an unsupported allegation.

### 3.4 Acquisition completeness — Case 03

A successful acquisition process and a matching hash for the resulting image establish neither that all source data were acquired nor that an inventory directory should necessarily be present. Investigators must inspect acquisition method, source device and partition identity, logs, exclusions, unreadable sectors, image format/compression, encryption and inventory provenance. The proper status is “completeness not yet established” until source-to-image reconciliation is complete.

### 3.5 Opening a file and hash changes

Opening a file does not necessarily change its content hash. An application may modify or autosave file contents; an access may instead change external filesystem metadata without changing the file bytes. Preserve the current item, calculate and record its hash, examine application/filesystem logs and compare with independently preserved copies before assigning cause.

## 4. Review boundary

This record captures guided student-level reasoning. It does not validate the forensic soundness of the parser for real investigations, prove the existence of specialist disk/memory/mobile/cloud/PCAP labs, or replace review by a practising digital-forensics examiner. No real devices, accounts, networks, malware or third-party data were accessed.

## 5. Outcome

**Student discussion review:** Completed.  
**Learning status:** Developing understanding demonstrated; further supervised practical training recommended.  
**Independent practitioner sign-off:** Not obtained.  
**Publication status:** The pathway must remain unpublished until all applicable educator, practitioner, legal/privacy, accessibility, rights and release gates are evidenced.
