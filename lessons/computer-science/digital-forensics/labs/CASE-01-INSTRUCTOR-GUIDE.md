# Digital Forensics Case 01 — Instructor Key and Reproducibility Notes

**Dataset:** `CASE-01-SYNTHETIC-EVIDENCE.json`  
**Parser:** `case01_analyze.py`  
**Status:** Synthetic, offline, formative practical. Instructor validation is required before cohort use.

## Expected parser behaviour

- Refuses datasets without the `TRAINING_ONLY_SYNTHETIC` classification.
- Reads only the supplied local JSON file; it makes no network connections.
- Parses timestamped events from E01–E04.
- Preserves source timestamps in `original_timestamp`.
- Subtracts exactly two minutes only for E01 (endpoint event source), writing the result separately as `normalised_utc`.
- Sorts by normalised UTC, evidence ID and event ID.
- Writes a SHA-256/byte-count manifest and output timeline hash.

Expected event count: 16 (6 endpoint, 4 identity-provider, 3 network-flow, 3 browser-history events). Confirm against the supplied dataset before distributing the lab.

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
2. Verify it emits 16 records and both output files.
3. Recompute output hashes independently.
4. Confirm no network connections are made (static review plus operating-system process/network observation where available).
5. Check the student copy against the instructor master hash.
6. Confirm reset procedure works from a clean copy.
7. Record parser commit/version, Python version, operating system, test date and instructor initials in the cohort delivery record.

## Instructor-only answer boundary

There is no single justified human attribution. The justified conclusion is that the synthetic records support limited event correlation. They do not determine the human operator, archive contents or exact transfer. Award marks for disciplined uncertainty, transparent methods and proportionate requests for further authorised evidence—not confident speculation.

## Limitations and future practical work

This is an offline structured-log analysis exercise, not a substitute for validated disk, memory, mobile, cloud or packet-capture acquisition laboratories. Those require separately sourced synthetic images/PCAPs, tool-version matrices, verified expected outputs, safe reset procedures and practitioner review. Do not claim those capabilities based on this case alone.
