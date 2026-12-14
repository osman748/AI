# Digital Forensics Lab — Case 01 Instructor Guide

**Dataset:** `CASE-01-SYNTHETIC-EVIDENCE.json`  
**Use:** Instructor-led formative practicum only. This is not a real incident and must not be used to accuse or identify anyone.  
**Data provenance:** All names, account IDs, domains, timestamps and addresses are fictional. IPs use documentation-only ranges (RFC 5737 TEST-NET). Domains use the reserved `.invalid` suffix.

## Learning outcomes

Students should:
1. Preserve the original data and record a SHA-256 hash of the downloaded dataset.
2. Register E01–E04 in an evidence register and state the scope.
3. Correct E01 timestamps by two minutes in a separate normalised field, preserving source values.
4. Correlate endpoint, identity, network and browser events without treating correlation as attribution.
5. Build at least two competing hypotheses.
6. Identify evidence gaps and state what further authorised data would be needed.
7. Write a balanced report with explicit limitations.

## Instructor setup

1. Distribute only the student JSON file.
2. Ask learners to work on a copy; retain the supplied original unchanged.
3. Have each learner record file name, size, SHA-256, acquisition time, tool/version and operator.
4. Do not connect to any IP address or domain in the dataset. All network values are documentation-only placeholders.
5. Provide a blank evidence register, timeline worksheet and hypothesis matrix.
6. For a spreadsheet alternative, learners may import each events array into a local CSV/worksheet; no internet connection is needed.

## Expected analysis points

- E01 is two minutes fast. A corrected copy of EP-001 at 09:00:12Z becomes 09:00:12Z minus two minutes = 08:58:12Z. Preserve 09:00:12Z as the original value and label the adjusted value as a normalised interpretation.
- EP-003, EP-004 and NW-202 occur near one another, but the available records do not establish that the archive contents were transferred.
- NW-202 is encrypted flow metadata. It does not reveal payload, exact file, application action or human operator.
- ID-103 and NW-203 show a separate service-account flow. They may be related to a scheduled process, but the owner/configuration is missing.
- EP-005 and EP-006 show a locked session followed by a new interactive logon record. They do not identify the person who operated the session.
- BR-302 and NW-202 are close in time but do not prove that the browser action caused the network flow or that a specific person read the page.
- ID-104 is one failed sign-in record. It is not proof of malicious activity.

## Acceptable competing hypotheses

A strong student may compare:
- H1: the account holder performed a routine training-file workflow.
- H2: an authorised background/synchronisation service generated some activity.
- H3: another user or process operated a shared session/account.
- H4: the available records are insufficient to determine which explanation is correct.

Students must not choose one solely because it sounds plausible. They should identify what would discriminate between hypotheses, such as approved device assignment records, service ownership/configuration, relevant file metadata, a properly acquired training disk image or additional identity-provider context.

## Marking rubric (100 points)

- Scope and evidence register: 15
- Original-data preservation and hash record: 15
- Correct timestamp normalisation: 15
- Timeline and source correlation: 15
- Competing hypotheses and alternative explanations: 15
- Findings, uncertainty and limitations: 15
- Clear, reproducible reporting: 10

## Common errors to correct

- Changing the source timestamps rather than adding a separate normalised field.
- Treating a hash as proof of authorship or truth.
- Treating an IP address or account ID as a person.
- Claiming that encrypted flow metadata identifies a file.
- Inferring intent from an archive creation or failed sign-in event.
- Omitting the missing service-account owner and absent payload.
- Treating a synthetic exercise as a real investigation.

## Instructor answer boundary

There is no single justified human attribution. The expected high-quality conclusion is that the supplied records support a limited event correlation but are insufficient to determine the human operator, archive contents or exact transfer. Marks should reward defensible uncertainty and the quality of proposed additional evidence, not confident speculation.
