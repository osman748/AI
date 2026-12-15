# Digital Forensics — Case 02 and Case 03 Tabletop Exercises

**Classification:** Fictional classroom discussion exercises.  
**Exercise type:** Paper-based reasoning only; these are not executable acquisition labs and contain no real evidence.  
**Prerequisites:** Case 01 concepts: timestamps, hashes, source provenance, evidence preservation and limitations.

## Case 02 — Evidence transfer discrepancy

### Scenario

An organisation reports a suspected unauthorised disclosure of confidential documents. An investigator receives a USB storage device from an IT officer.

The transfer record contains:

| Event | Recorded information |
|---|---|
| Collection | IT officer says the device was collected at 08:30 UTC. |
| Initial hash | IT officer records a SHA-256 hash at 08:45 UTC. |
| Receipt | Investigator receives the device at 09:20 UTC. |
| Second hash | Investigator records a different SHA-256 hash at 09:35 UTC. |
| Transfer statement | IT officer says nobody accessed the device between collection and transfer. |
| Acknowledgement | No signed transfer acknowledgement is present. |

The actual hash strings, device serial number, exact bytes hashed, acquisition method and tool logs have not been supplied in this scenario. Do not invent them.

### Tasks

1. State whether the investigator can establish that the device remained unchanged from collection to receipt.
2. Explain what the differing hashes establish and what they do not establish.
3. Explain the significance and limits of the missing signed acknowledgement.
4. Calculate the intervals between collection and receipt, receipt and second hash, and collection and second hash.
5. List the records and checks needed to investigate the discrepancy.
6. Recommend how to preserve the device and decide whether to proceed with examination.
7. Write a neutral preliminary finding that separates observations, interpretations and unresolved questions.

### Required reporting discipline

Do not infer unauthorised disclosure, a “back door”, tampering or a culprit from the hash mismatch or missing acknowledgement alone. A mismatch is an integrity warning requiring verification of the exact device, bytes, algorithm, procedure and handling history. A missing acknowledgement is a chain-of-custody documentation gap.

## Case 03 — Acquisition completeness

### Scenario

An investigator receives a forensic image of a computer storage device. The acquisition report states:

- The original device has a nominal capacity of 1 TB.
- The acquired image file is 650 GB.
- Acquisition software reports successful completion.
- The acquired image's SHA-256 verification succeeds.
- A directory listed in the organisation's inventory is not visible in the acquired image.

The acquisition format, compression settings, source partition layout, acquisition mode, exclusions, unreadable-sector report, encryption status and inventory provenance have not been supplied. Do not assume that the 350 GB difference represents missing evidence.

### Tasks

1. Explain why a successful acquisition and matching image hash do not independently prove acquisition completeness.
2. Give at least five possible explanations for the absent directory or size difference.
3. List the acquisition logs, source identifiers and configuration details required.
4. Explain how to reconcile the original source against the acquired image.
5. Choose a defensible status: complete, incomplete, or completeness not yet established. Explain why.
6. Identify what additional authorised acquisition or validation work may be required.

### Required reporting discipline

Distinguish image integrity from acquisition completeness. Do not claim that the directory was deleted, concealed or deliberately omitted without evidence. Preserve the image and acquisition records while the discrepancy is investigated.

## Submission format

For each case, submit:
- observed facts;
- assumptions and missing information;
- at least two alternative explanations;
- verification steps in a safe and authorised order;
- a neutral preliminary conclusion;
- limitations and further evidence required.

Do not connect devices, examine personal accounts, access live networks, use third-party data or perform acquisition for this exercise.
