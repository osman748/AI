# Nova Forensic Workbench — implementation and safety specification

## Status

**Design specification only. Not implemented and not a validated forensic product.** The current API has administrative audit-event logging. The repository also contains an unpublished 20-session Digital Forensics and Incident Investigation curriculum. Neither provides a forensic case-management, evidence-integrity or parser-reconciliation workflow.

The first implementation should be an instructor/admin-controlled training workbench using synthetic datasets. It must not be marketed as a substitute for a qualified digital-forensics practitioner, law enforcement process, legal advice or a certified forensic suite.

## Intended outcomes

A learner or authorised analyst should be able to:

1. define a case, authority, scope, purpose, retention period and authorised participants;
2. register original evidence and acquisition metadata without altering the original;
3. verify file integrity with independently computed cryptographic hashes;
4. record every custody transfer and examination as an append-only event;
5. reconcile a source dataset against parser output and report omissions, extras, duplicates and field-level differences;
6. preserve source timestamps while creating reproducible UTC-normalised timeline values;
7. correlate events without treating temporal proximity as proof of causation or identity;
8. produce a reproducible report that separates observations, interpretations, hypotheses, limitations and unresolved questions.

## Phase 1 — Case governance and access control

Required case fields:
- case identifier, title and factual question;
- written authority/permission reference and scope;
- dataset provenance and acquisition method;
- purpose, jurisdiction/retention policy and expiry date;
- case owner, assigned reviewers and access-control role;
- status: draft, active, under review, sealed, closed.

Controls:
- restrict all routes to authorised forensic instructors/administrators and explicitly assigned learners;
- require least-privilege access and log every view, export, upload and state change;
- use synthetic training datasets by default;
- prohibit scanning third-party systems, accessing personal accounts/devices without lawful authority, credential harvesting, covert surveillance and malware deployment;
- do not expose evidence files through public URLs or the frontend bundle.

## Phase 2 — Evidence register and chain of custody

Each evidence item must record:
- immutable evidence ID and case ID;
- original filename, media type, byte size and source system;
- collector, authority/scope reference, acquisition method and acquisition timestamp;
- original timezone/clock source and any known clock offset;
- SHA-256 digest computed by the server from the received bytes;
- storage object key, encryption status and retention classification;
- acquisition tool name/version and relevant settings.

Every custody event must be append-only and contain:
- sequence number;
- evidence ID;
- actor and role;
- action (acquired, transferred, accessed, copied, examined, sealed, exported);
- timestamp recorded by the platform;
- source timestamp/timezone where applicable;
- purpose, recipient and notes;
- previous-event digest and current-event digest.

Do not provide an ordinary update/delete endpoint for custody entries. A correction is a new event that references the event being corrected. A hash chain detects accidental or unsophisticated alteration; it does not make a database administrator technically incapable of changing records. Stronger assurance requires signed periodic manifests and write-once/retention-locked external storage, independent key custody and external audit.

## Phase 3 — Integrity verification

- Compute SHA-256 server-side from the bytes actually received or read from private object storage; never trust a client-supplied digest as the computed result.
- Preserve the original object and write derived working copies separately.
- Recompute hashes on read/export and compare with the acquisition manifest.
- Record algorithm, implementation/runtime version, digest, byte count, verification time and result.
- A matching digest supports byte-level equality for the compared objects; it does not prove authorship, authenticity, lawful acquisition, truth or attribution to a person.
- Failed or unavailable verification must remain visible as an exception; never silently label an item verified.

## Phase 4 — Source dataset / parser-output reconciliation

This phase directly addresses the requirement that parser output be checked against the original dataset rather than trusted on its own.

Inputs:
- immutable source dataset;
- parser output;
- declared record identifier or deterministic canonicalisation rule;
- parser name/version/configuration;
- expected fields and timestamp fields.

Report:
- source record count and parser-output record count;
- unique identifiers, duplicate identifiers and malformed records;
- source records with no parser match;
- parser records with no source match;
- matched records with field-level differences;
- null/empty values introduced or dropped;
- parse failures, unsupported encodings and truncated rows;
- duplicate or reordered events;
- source-to-output hash/manifest comparisons;
- sample rows for every mismatch, with safe redaction.

The report must reconcile counts and record identities before drawing conclusions. It must never infer an actor or culprit from a mismatch alone. An unmatched hash or timestamp anomaly is an investigative lead, not proof of unauthorised disclosure.

## Phase 5 — Timestamp normalisation and event timeline

For every event preserve:
- original timestamp string exactly as supplied;
- declared source timezone or explicit “unknown” value;
- parsed timestamp and parser/format version;
- normalised UTC timestamp;
- known source clock offset and its basis;
- precision (date, minute, second, sub-second);
- confidence/quality status and any ambiguity.

Never replace the original timestamp with UTC. Never assume a timestamp identifies an account holder or proves a person performed an action. Show uncertain ordering where clock drift, missing timezone, coarse precision or asynchronous processing prevents a reliable sequence.

Timeline entries distinguish:
- **observation:** what the source record literally contains;
- **interpretation:** what the analyst thinks it may mean;
- **hypothesis:** a testable explanation;
- **confidence and limitations:** why the conclusion is or is not supported.

## Phase 6 — Reproducible examination and reporting

A report should include:
- case scope and authority;
- evidence inventory and hash manifest;
- custody chronology;
- tools, versions, configurations and commands;
- source/parser reconciliation results;
- timestamp normalisation and timeline methodology;
- observations, alternative hypotheses and corroborating/disconfirming evidence;
- limitations, missing records, clock uncertainty and assumptions;
- conclusions phrased in proportion to evidence;
- reviewer sign-off and reproducibility checklist.

Exports should be versioned, signed where feasible, and accompanied by a machine-readable manifest. Redact personal data and secrets by default.

## Data model proposal

- `ForensicCase`
- `ForensicEvidence`
- `ForensicCustodyEvent` (append-only)
- `ForensicHashVerification`
- `ForensicDataset`
- `ForensicReconciliationRun`
- `ForensicRecordMismatch`
- `ForensicTimelineEvent`
- `ForensicExamination`
- `ForensicReport`

All records should carry case-scoped foreign keys, creation provenance and access-control checks. Evidence blobs remain in private object storage; relational metadata remains in Neon. Do not duplicate evidence blobs into Redis or Sentry.

## Acceptance tests

1. A source file is hashed by the server and the same bytes reproduce the digest.
2. A changed byte produces a mismatch; the original remains unchanged.
3. Custody events are strictly ordered, append-only and verifiable as a hash chain.
4. A correction creates a new event and preserves the original event.
5. A synthetic source dataset and parser output with one missing, one extra, one duplicate and one modified record produce the exact expected mismatch categories.
6. Timestamp tests cover UTC, explicit offsets, daylight-saving transitions, missing zones, malformed values and clock skew; originals remain unchanged.
7. Timeline output distinguishes observed event time from ingestion/processing time.
8. A user outside the assigned case cannot list, read, upload, export or mutate case data.
9. Every view, export and state transition is audited.
10. A report never identifies a person from IP address, hash mismatch or timestamp alone.
11. Retention expiry and case closure follow the approved policy.
12. An independent digital-forensics practitioner and privacy/legal reviewer approve the workflow before any real evidence is accepted.

## Release gates

- Phase 1–3 must pass security and data-integrity tests before any evidence upload is enabled.
- Phase 4–6 require reproducibility tests and a qualified forensic practitioner review.
- A privacy/legal review must approve lawful scope, retention, access, export and disclosure handling.
- Start with synthetic datasets only. Do not accept live production logs, private user files or third-party device images until these gates pass.
