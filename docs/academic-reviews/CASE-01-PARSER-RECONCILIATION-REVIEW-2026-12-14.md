# Case 01 — Parser Reconciliation Review

**Date:** 2026-12-14  
**Scope:** Internal code and synthetic-dataset review of the offline Case 01 structured-log parser.  
**Branch:** `nova-language-forensics-expansion`  
**Status:** Internal review record; not an independent forensic examiner's certification.

## 1. Scope and evidence examined

The review examined the parser, its supplied synthetic JSON dataset, student workbook and instructor guide. The dataset is explicitly classified `TRAINING_ONLY_SYNTHETIC` and contains four fictional evidence sources:

| Evidence item | Source | Events |
|---|---|---:|
| E01 | Synthetic endpoint event export | 6 |
| E02 | Synthetic identity-provider audit export | 4 |
| E03 | Synthetic network-flow summary | 3 |
| E04 | Synthetic browser-history export | 3 |
| **Total** | | **16** |

All 16 source event identifiers are distinct in the supplied clean dataset. The exercise specifies that the endpoint source clock is two minutes fast; the parser preserves each original timestamp and creates a separate normalised UTC timestamp. This is a stipulated property of this synthetic dataset, not a general assumption that may be applied to real evidence without supporting clock records.

## 2. Initial findings

The first parser version had a material completeness-reporting weakness: events with absent/falsy timestamps were silently skipped. It did not expose an omission count or event-level omission reason in the manifest. Duplicate event identifiers were not detected. The manifest also lacked parser and Python runtime version fields.

These weaknesses meant that a successful process exit and a plausible output count could be mistaken for complete processing. A matching total alone is not enough: the investigator must reconcile event identifiers and inspect duplicates, omissions and transformations.

## 3. Corrective engineering changes

The parser was updated to:

- report the total number of source events, processed events and skipped events;
- record the location, event ID (where available) and reason for each skipped record;
- detect duplicate string event IDs and retain timestamped duplicate rows for investigator review rather than silently deleting them;
- label the run `completed_with_warnings` whenever warnings exist, and reserve `complete` for a warning-free run;
- record parser version and Python runtime version;
- preserve the original timestamp alongside the separately normalised UTC value;
- preserve the original input file and calculate its SHA-256 without modifying it;
- calculate and record the generated timeline SHA-256;
- retain the existing `event_count` manifest key for compatibility with the current CI check.

The workbook and instructor guide were updated to require event-ID reconciliation, completeness checks and controlled malformed-input tests.

## 4. Automated validation

The curriculum quality workflow successfully executed the clean supplied dataset and verified:

- 16 source events;
- 16 processed events;
- zero skipped events;
- zero duplicate IDs;
- zero warnings;
- processing status `complete`;
- offline processing statement and generated timeline/manifest.

A regression test then altered a temporary copy of the dataset to include one missing timestamp and a duplicate event ID. The test passed by verifying:

- processing status `completed_with_warnings`;
- 16 source events, 15 processed events and one skipped event;
- the missing timestamp is listed with a reason;
- the duplicate ID is identified and both timestamped rows are retained;
- the original supplied dataset bytes remain unchanged.

The latest successful curriculum audit for the reviewed PR head is recorded at:
https://github.com/osman748/AI/actions/runs/49424510598

The associated platform CI run also completed successfully, including curriculum audit, backend validation/build/policy/smoke checks, isolated synthetic backup/restore verification, frontend build and end-to-end tests, and deployed-service smoke checks:
https://github.com/osman748/AI/actions/runs/49424510950

These are automated engineering checks. The isolated synthetic backup/restore job is not a production backup or production restore drill.

## 5. Remaining limitations and required human verification

Automated tests do not establish that the parser is forensically fit for real investigations. The current case is only a synthetic structured-log correlation exercise. It does not validate disk, memory, mobile, cloud acquisition or packet-capture analysis.

Before any professional forensic use or student publication, an independent practising digital-forensics examiner should review:

1. evidence acquisition and provenance assumptions;
2. chain-of-custody model and evidence handling;
3. parser behaviour, validation and error handling;
4. duplicate-ID policy and source-to-output reconciliation;
5. timestamp semantics, source clock reliability and any correction basis;
6. hash handling and reproducibility;
7. expected outputs, limitations and instructor conclusions.

The parser does not establish human identity, archive contents or a specific file transfer. Network-flow metadata remains insufficient to establish encrypted payload contents. Missing evidence must be reported as a limitation, not treated as proof of misconduct or proof that an event did not occur.

## 6. Review conclusion

The initial silent-omission and duplicate-detection weaknesses were addressed, and the clean-data plus controlled incomplete/duplicate-data regression checks passed in the curriculum quality workflow. This is an internal engineering review result only. It is not external expert sign-off, legal approval or authorisation to use the parser on real people, devices, accounts or networks.

The expansion remains on its draft feature branch and must remain unpublished until all required external reviews and release gates are completed.
