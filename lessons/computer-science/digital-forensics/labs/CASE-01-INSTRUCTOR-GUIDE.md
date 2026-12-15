# Digital Forensics Case 01 — Instructor Key and Reproducibility Notes

**Dataset:** `CASE-01-SYNTHETIC-EVIDENCE.json`  
**Parser:** `case01_analyze.py`  
**Status:** Synthetic, offline, formative practical. Instructor validation is required before cohort use.

## Expected parser behaviour

- Refuses datasets without the `TRAINING_ONLY_SYNTHETIC` classification.
- Reads only the supplied local JSON file; it makes no network connections.
- Parses timestamped events from E01–E04.
- Reconciles source-event count against processed and skipped counts.
- Reports missing/invalid timestamps and malformed records with their location and reason.
- Detects duplicate event IDs and retains timestamped rows for investigator review rather than silently deduplicating them.
- Emits `complete` only when no warnings were raised; otherwise emits `completed_with_warnings`.
- Preserves source timestamps in `original_timestamp`.
- Subtracts exactly two minutes only for E01 (endpoint event source), writing the result separately as `normalised_utc`.
- Sorts by normalised UTC, evidence ID and event ID.
- Writes a SHA-256/byte-count manifest and output timeline hash.

Expected source and processed event count: 16 (6 endpoint, 4 identity-provider, 3 network-flow, 3 browser-history events), with zero skipped records and zero duplicate event IDs. Confirm source count, CSV row count, event-ID coverage and manifest before distributing the lab. The clean supplied dataset should report `complete`.

## Expected analytical boundaries

- EP-001 source time 09:00:12Z normalises to 08:58:12Z. Do not alter the source field.
- EP-003 and EP-004 are endpoint observations. The archive event does not list archive contents.
- NW-202 is encrypted flow metadata. It cannot identify a transferred file or payload.
- ID-103 and NW-203 show service-account activity; service ownership/configuration is absent.
- EP-005 and EP-006 record lock/new logon events. They do not identify the human operator.
- BR-302 is a browser-history entry; it does not prove that a person read or understood a page.
- ID-104 is one failed sign-in with no reason code. It does not establish malicious activity.

Acceptable hypotheses include routine user activity, authorised automated synchronisation, another operator/process, and insufficient evidence to choose. Students must not select a hypothesis solely because it sounds plausible.

## Validation before use

1. Run the parser using the supported Python version on a clean workstation.
2. Confirm source count = processed count = 16, skipped count = 0, duplicate IDs = none, warning count = 0 and status = `complete`.
3. Independently compare all 16 source event IDs with the timeline event IDs; matching totals alone are insufficient.
4. Run controlled test copies with one missing timestamp, one invalid timestamp and one duplicate event ID. Confirm the manifest identifies each condition and never labels the output `complete`.
5. Confirm the original dataset bytes and SHA-256 remain unchanged.
6. Recompute output hashes independently.
7. Confirm no network connections are made (static review plus operating-system process/network observation where available).
8. Check the student copy against the instructor master hash.
9. Confirm reset procedure works from a clean copy.
10. Record parser commit/version, Python version, operating system, test date and instructor initials in the cohort delivery record.

## Instructor-only answer boundary

There is no single justified human attribution. The justified conclusion is that the synthetic records support limited event correlation. They do not determine the human operator, archive contents or exact transfer. Award marks for disciplined uncertainty, transparent methods and proportionate requests for further authorised evidence—not confident speculation.

## Limitations and future practical work

This is an offline structured-log analysis exercise, not a substitute for validated disk, memory, mobile, cloud or packet-capture acquisition laboratories. Those require separately sourced synthetic images/PCAPs, tool-version matrices, verified expected outputs, safe reset procedures and practitioner review. Do not claim those capabilities based on this case alone.
