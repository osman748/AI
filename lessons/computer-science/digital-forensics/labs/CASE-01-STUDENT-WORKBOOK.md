# Digital Forensics Case 01 — Student Laboratory Workbook

**Level:** Advanced undergraduate foundation (Year 6 specialisation)  
**Format:** Offline, instructor-supervised, synthetic-data practical  
**Estimated time:** Two 2-hour sessions  
**Dataset:** `CASE-01-SYNTHETIC-EVIDENCE.json`  
**Parser:** `case01_analyze.py`  
**Safety:** Do not connect to any address or domain in the dataset. Do not substitute personal devices, accounts, browser profiles, or third-party data.

## 1. Purpose and outcomes

This lab develops the evidence-handling and analytical reasoning skills needed before students use specialist forensic suites. On completion, students can:

- define and document an examination scope;
- hash an original evidence file and work from a verified copy;
- record evidence provenance and chain of custody;
- preserve source timestamps while creating a separately labelled normalised timeline;
- correlate endpoint, identity, network-flow and browser-history records;
- distinguish observed facts from inferences and attribution;
- document limitations and propose proportionate additional evidence.

This is not a malware reverse-engineering lab, a live network investigation, or a real incident response.

## 2. Required environment

- Python 3.10 or later.
- A local working directory with the supplied JSON, parser and this workbook.
- A text editor and spreadsheet application are optional.
- No administrator/root access, internet connection, packet capture, virtual machine or external forensic tool is required.

The parser uses only the Python standard library. It does not make network connections.

## 3. Preparation and evidence integrity

1. Create a new working folder named `nova-case01-student`.
2. Copy the supplied JSON into a read-only `originals` folder. Do not edit it.
3. Create a separate `working` folder and copy the dataset there.
4. Record the filename, byte size, SHA-256, acquisition time (UTC), operator/student ID and source supplied by the instructor.
5. Compare the original and working-copy SHA-256 values. They must match before analysis.
6. Record the parser filename and Python version.

Example hash commands:

- Windows PowerShell: `Get-FileHash .\originals\CASE-01-SYNTHETIC-EVIDENCE.json -Algorithm SHA256`
- macOS/Linux: `sha256sum originals/CASE-01-SYNTHETIC-EVIDENCE.json`

A matching hash supports integrity comparison between copies. It does not prove who created a file, whether its contents are truthful, or whether the source system was accurate.

## 4. Execute the offline parser

From the working folder:

```bash
python case01_analyze.py originals/CASE-01-SYNTHETIC-EVIDENCE.json --out output
```

Expected outputs:

- `output/normalised_timeline.csv`
- `output/evidence_manifest.json`

The manifest must identify the case as training-only synthetic; record parser and Python versions; report source, processed and skipped event counts; list skipped records and reasons; flag duplicate event IDs without silently deleting them; hash the input and generated timeline; and explicitly record that no network activity occurred. A `completed_with_warnings` status requires investigator review and must not be treated as complete.

The timeline must contain both `original_timestamp` and `normalised_utc`. Only the endpoint source is adjusted by two minutes, as a rule defined by this synthetic exercise. All other timestamps remain unchanged. Never overwrite the original timestamp. Timestamped records with duplicate IDs are retained and flagged; missing or invalid timestamps are reported as skipped.

## 5. Guided analysis

### Task A — Verify the dataset

- Confirm the case ID and training-only classification.
- List E01–E04 and their source types.
- Record the known clock offset and the source to which it applies.
- Identify at least three missing evidence categories.

### Task B — Build a defensible timeline

- Sort by normalised UTC.
- Select at least eight events spanning all four evidence sources.
- Include event ID, source, original timestamp, normalised timestamp and a short neutral description.
- Explain why the original and normalised timestamps must both remain visible.
- Identify any apparent time correlation that could be misleading.

### Task C — Correlate without overclaiming

For each proposed relationship, use one of: **directly observed**, **consistent with**, **not established**, or **contradicted**.

1. Does the endpoint record establish which person used the account?
2. Does the archive-creation event establish the archive's contents?
3. Does the encrypted flow establish that a particular document was transferred?
4. Does the service-account activity establish who owned or operated the service?
5. Does browser history prove that a person read or understood the page?
6. Does one failed sign-in establish malicious intent?

Support every answer with event IDs and a limitation statement.

### Task D — Competing hypotheses

Construct at least three plausible explanations. Include routine user activity, authorised automated activity and an unresolved/alternative operator possibility. For each:

- list supporting observations;
- list contrary or missing evidence;
- identify one item of authorised additional evidence that could discriminate between explanations;
- state confidence and why.

Do not identify or speculate about a real person. The records do not justify human attribution.

### Task E — Report

Write a 700–1,000 word report with:

1. scope and authority assumptions;
2. evidence register and integrity checks;
3. method and tool/version details;
4. timeline and clock correction;
5. observations separated from interpretations;
6. competing hypotheses;
7. limitations and exculpatory possibilities;
8. conclusion and recommended next steps.

The conclusion must not claim a named operator, archive contents or a confirmed file transfer.

## 6. Submission checklist

- [ ] Scope statement and permitted-action boundary.
- [ ] Evidence register for E01–E04.
- [ ] Original and working-copy SHA-256 values.
- [ ] Parser and Python version.
- [ ] Generated evidence manifest and timeline.
- [ ] Timeline with original and normalised timestamps.
- [ ] At least three competing hypotheses.
- [ ] Limitations and additional-evidence requests.
- [ ] Balanced report.
- [ ] Short reflection on one uncertainty that could not be resolved.

## 7. Assessment rubric (100 points)

| Criterion | Points |
|---|---:|
| Scope, provenance and evidence register | 15 |
| Hashing and preservation of originals | 15 |
| Correct timestamp normalisation | 15 |
| Timeline and source correlation | 15 |
| Competing hypotheses and alternative explanations | 15 |
| Limitations, uncertainty and exculpatory reasoning | 15 |
| Reproducible method and clear reporting | 10 |
| **Total** | **100** |

A student cannot receive full marks for a technically polished report that makes unsupported attribution claims.

## 8. Instructor expected findings and reset procedure

The instructor guide contains the expected reasoning boundary. Students should discover that the records allow limited event correlation but do not establish the human operator, archive contents or exact transfer.

Reset is simple and reproducible:

1. Keep the instructor master dataset unchanged.
2. Delete the student's `output/` folder.
3. Create a fresh working copy from the instructor master.
4. Recompute and record the source hash.
5. Rerun the parser and compare output structure and event count.

Do not reset by altering source timestamps or editing the dataset to force a desired conclusion.

## 9. Accessibility and low-bandwidth alternatives

The lab is text-first and works offline after the three files are supplied. Students may use a screen reader or spreadsheet alternative for the CSV. Instructors should provide a plain-text timeline template where spreadsheet use is inaccessible. No audio, video or external download is required.
