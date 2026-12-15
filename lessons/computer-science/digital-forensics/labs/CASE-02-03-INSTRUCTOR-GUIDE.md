# Instructor Guide — Case 02 and Case 03 Tabletop Exercises

**Classification:** Synthetic teaching material.  
**Use:** Discussion, written reasoning and formative assessment only. These scenarios are not practical acquisition labs and do not validate a tool workflow.

## Case 02 — Evidence transfer discrepancy

### Expected time calculations

- Collection 08:30 to receipt 09:20: **50 minutes**.
- Receipt 09:20 to second hash 09:35: **15 minutes**.
- Collection 08:30 to second hash 09:35: **65 minutes (1 hour 5 minutes)**.

### Expected reasoning

The investigator cannot confidently establish byte-level continuity from the information supplied. The two hash values differ, but the scenario omits the actual digest strings, device identifier, exact data scope, algorithm confirmation, acquisition method and tool logs. The correct first response is to verify that both hashes concern the same device and same bytes and that both calculations used SHA-256 correctly.

Possible explanations include a different device or partition being hashed, different files or acquisition scopes, an incorrect or transcribed hash, a changed data source, application/system writes, tool/procedure differences, or an actual modification. The scenario does not establish which explanation is true.

The missing signed acknowledgement is a chain-of-custody documentation deficiency. It increases uncertainty about transfer handling but does not prove that a person accessed or altered the device, used a back door or committed misconduct.

Expected next steps:
1. Secure the device and restrict further access.
2. Record make/model/serial number, physical condition, seals and receipt circumstances.
3. Preserve both original hash records and all existing notes; do not overwrite either.
4. Verify algorithm, exact source object/partition/byte range, file format, tool/version, command/options and time of each calculation.
5. Obtain acquisition and system logs, relevant storage/handling records and statements from both handlers.
6. Document the unsigned transfer gap and any retrospective acknowledgement as retrospective, never backdate it.
7. If examination is authorised, use a validated, appropriate write-protected acquisition process where technically applicable; hash and verify the acquired image and preserve the source.
8. Report unresolved integrity limitations. Do not discard the evidence solely because of the discrepancy.

### Model preliminary finding

“Two SHA-256 values were reported for the device-handling sequence and they differ. The available records do not establish that both values were calculated over the same device and identical byte scope. The transfer record also lacks a signed acknowledgement. These facts create unresolved integrity and chain-of-custody limitations. The available information does not establish unauthorised access, intentional alteration, disclosure or personal responsibility. Further verification of device identity, hash inputs, acquisition procedure and handling records is required.”

## Case 03 — Acquisition completeness

### Expected reasoning

A successful software status and matching hash establish the integrity of the acquired image as a byte sequence, not that the acquisition captured every relevant source area. A hash cannot detect data that was never included in the image.

Possible explanations for the 650 GB image and absent directory include:
- logical rather than physical acquisition;
- acquisition of one partition or volume rather than the whole device;
- compression or sparse-image representation;
- unallocated or inaccessible data;
- unreadable sectors or acquisition errors;
- encryption or filesystem damage;
- excluded areas or configured filters;
- directory deletion before acquisition;
- an outdated or inaccurate organisational inventory;
- a different source device or partition.

The nominal device capacity and image file size are not directly comparable until the acquisition format, compression, partition layout and acquisition mode are known.

Expected next steps:
1. Preserve the acquired image, its hash and original acquisition logs.
2. Confirm device model/serial number and source identity.
3. Obtain acquisition tool/version, mode, command/options, source and destination paths, partition map and configuration.
4. Review bad-sector, read-error, exclusion, compression and encryption information.
5. Verify the image hash independently and identify precisely what object was hashed.
6. Reconcile source partitions, filesystems, directory metadata and inventory provenance.
7. Where authorised and technically justified, repeat or supplement acquisition using a validated method, documenting any effect on the source.
8. Record the result as “completeness not yet established” until reconciliation supports a stronger conclusion.

### Model preliminary finding

“The acquired image passed the reported SHA-256 verification, supporting the integrity of the image bytes examined. The available acquisition information is insufficient to establish whether the image is a complete representation of the source device. The absent directory and difference between nominal device capacity and image-file size remain unexplained. Acquisition mode, source partition scope, image format, compression, exclusions and read errors must be reconciled before completeness can be claimed.”

## Assessment rubric

| Criterion | Weight |
|---|---:|
| Separates observations from inferences | 20% |
| Correctly interprets hash integrity and limits | 20% |
| Understands chain of custody and acquisition scope | 20% |
| Tests alternative explanations | 15% |
| Proposes safe, authorised verification steps | 15% |
| Reports uncertainty without unsupported attribution | 10% |

A serious deduction applies for asserting a culprit, tampering, a back door, deletion or completeness without evidence. A technically polished answer does not compensate for unsupported conclusions.

## Instructor boundary

These exercises do not replace a practising examiner's review. They must not be represented as evidence acquisition, disk imaging, or a validated specialist forensic lab. Do not add real-person or real-device information to student submissions.
