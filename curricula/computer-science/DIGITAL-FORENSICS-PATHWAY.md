# Computer Science Specialisation: Digital Forensics and Incident Investigation

**Status:** Proposed academic pathway for review; not yet a live published course.  
**Placement:** Computer Science specialisation connected to cybersecurity, operating systems, networks, databases, privacy, law and research methods.  
**Prerequisites:** Programming fundamentals, operating systems, file systems, networking, basic security, and research ethics.  
**Safety boundary:** Training uses synthetic datasets, instructor-provided forensic images, deliberately vulnerable lab systems and devices/accounts for which explicit authorisation exists. No unauthorised access, surveillance, credential theft, evasion or real-person investigation.

## Programme learning outcomes

By completion, learners should be able to:
1. Explain the purpose, scope and limits of digital forensic investigation.
2. Identify potential evidence sources across endpoints, removable media, networks, mobile systems, memory and cloud services.
3. Plan and document lawful, proportionate acquisition and preservation.
4. Explain write-blocking, hashing, chain of custody and evidence integrity.
5. Use forensic tools to examine authorised training images and correlate artefacts.
6. Construct timelines while distinguishing timestamps, time zones, clock drift and inference.
7. Interpret network and system logs without overstating attribution.
8. Document methods so another analyst can reproduce the work.
9. Communicate findings, uncertainty, alternative explanations and limitations.
10. Apply privacy, data minimisation, retention and professional ethics.

## 20-session teaching sequence

| Session | Topic and instruction | Practical work / evidence |
|---|---|---|
| 1 | Digital forensics: scope, terminology, investigative questions and the scientific method | Classify synthetic case questions; separate observation, inference and hypothesis |
| 2 | Legal authority, consent, privacy, proportionality and professional ethics | Draft an authorisation and scope checklist for a fictional organisation |
| 3 | Evidence lifecycle: identification, acquisition, examination, analysis and reporting | Map the lifecycle; identify decision gates and risks |
| 4 | Chain of custody, notes, evidence identifiers and handling | Complete a chain-of-custody record for a simulated evidence item |
| 5 | Integrity, cryptographic hashes, write blockers and forensic copies | Hash a supplied training file; verify a copy; explain what a matching hash establishes and does not establish |
| 6 | Storage media, partitions, file systems and metadata | Examine a provided disk image in a read-only lab; document partition and file-system observations |
| 7 | Deleted files, file carving and recovery limits | Use a curated training image; compare recovered artefacts with directory metadata |
| 8 | Operating-system artefacts: users, processes, logs, persistence and event records | Build a timeline from synthetic Windows/Linux event artefacts |
| 9 | Browser and application artefacts; privacy and shared-device ambiguity | Analyse a synthetic browser profile; record alternative explanations and avoid identity assumptions |
| 10 | Network evidence: packet capture, protocols, DNS, DHCP, flow records and logs | Examine a supplied PCAP in Wireshark; identify endpoints and protocol sequence |
| 11 | Network timeline correlation and incident reconstruction | Correlate packet and server logs; report clock/time-zone uncertainty |
| 12 | Memory forensics: volatile evidence, acquisition constraints and process context | Inspect an instructor-provided memory image with a documented Volatility workflow |
| 13 | Malware analysis for defenders: static/dynamic concepts, sandbox safety and indicators | Analyse benign or pre-approved sample reports; no live malware execution outside isolated instructor-managed lab |
| 14 | Mobile forensics: backups, app artefacts, encryption, device ownership and consent | Examine synthetic mobile backup artefacts; distinguish device data from account/cloud data |
| 15 | Cloud and identity investigations: audit logs, IAM events, object access and shared responsibility | Reconstruct a fictional account compromise from synthetic cloud audit logs |
| 16 | Incident response integration, containment trade-offs and evidence preservation | Write a response plan that preserves relevant evidence while limiting ongoing harm |
| 17 | Forensic analysis, hypothesis testing, corroboration and exculpatory evidence | Compare competing hypotheses and identify evidence that would falsify each |
| 18 | Reporting, reproducibility, peer review and expert communication | Produce a methods-and-findings report with hashes, tool versions and limitations |
| 19 | Integrated case practicum | Investigate a synthetic multi-source case; submit evidence register, timeline and reproducible notes |
| 20 | Capstone defence and remediation | Present findings, answer peer questions, revise report and complete individual reflection |

## Recommended practical stack

Use stable, free/open-source tools where possible, subject to current licence and platform verification.

- **Autopsy:** graphical digital investigation platform; https://www.autopsy.com/
- **The Sleuth Kit:** file-system and disk-image analysis; https://www.sleuthkit.org/
- **Wireshark:** network protocol analysis; https://www.wireshark.org/
- **Volatility 3:** memory forensics; https://volatility3.readthedocs.io/
- **Velociraptor:** endpoint visibility and collection; https://docs.velociraptor.app/
- **Plaso/log2timeline:** timeline construction; https://plaso.readthedocs.io/
- **CyberChef:** transparent data transformations; https://gchq.github.io/CyberChef/

Tool installation is not itself a learning outcome. Students must explain acquisition choices, tool limitations, validation, interpretation and reproducibility. Verify current operating-system compatibility, maintenance status and licences before each cohort.

## Core authoritative references

1. NIST SP 800-86, *Guide to Integrating Forensic Techniques into Incident Response*: https://csrc.nist.gov/pubs/sp/800/86/final. This is foundational guidance published in 2006; pair it with current incident-response guidance and current law.
2. NIST IR 8354, *Digital Investigation Techniques: A NIST Scientific Foundation Review*: https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf. Use it to teach scientific foundations and limitations, not as a substitute for jurisdiction-specific legal advice.
3. NIST SP 800-61 Rev. 3, *Incident Response Recommendations and Considerations for Cybersecurity Risk Management*: https://csrc.nist.gov/pubs/sp/800/61/r3/final. Verify current revision and use with incident response topics.
4. SWGDE best-practice documents: https://www.swgde.org/documents/ — check each document's version, scope and current status.
5. Tool documentation linked above; cite the exact version and command/workflow used in every lab.

## Assessment and grading proposal

- Evidence handling and chain-of-custody portfolio: 15%
- Practical disk/file-system examination: 15%
- Network and log correlation lab: 15%
- Memory/mobile/cloud case exercises: 15%
- Written forensic report and reproducibility: 20%
- Integrated capstone and oral defence: 20%

A pass requires both technical correctness and professional conduct. Fabricating evidence, omitting material exculpatory evidence, unauthorised acquisition or misrepresenting uncertainty is a serious academic and professional failure. A polished report cannot compensate for an invalid or unauthorised acquisition.

## Lab governance and controls

- Isolate practical environments from production and public networks where appropriate.
- Use synthetic evidence or explicitly licensed training datasets; record provenance and licence.
- Provide disposable snapshots and reset procedures.
- Use read-only evidence originals; analyse verified working copies.
- Record acquisition time, system time, time zone, tool version, operator, commands and hash values.
- Do not ask students to upload personal devices, private messages or third-party data.
- No live malware or exploit testing on public systems.
- Do not teach stealth, persistence, credential theft or anti-forensics as operational procedures; discuss defensive recognition and evidential implications at a safe conceptual level.
- Require instructor approval for any non-synthetic dataset and documented authorisation.

## Release gate

Do not publish as a complete specialisation until each session has full instruction, worked examples, guided and independent practice, reviewed knowledge checks with explanations, lab instructions, safe synthetic datasets, marking rubrics, resource/licence records and accessibility testing. Obtain review from a qualified digital-forensics practitioner and a legal/privacy reviewer familiar with the jurisdiction in which the learning activity is delivered.
