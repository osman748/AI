# Computer Science — Digital Forensics and Incident Investigation

**Programme placement:** Computer Science specialist pathway; cross-linked to operating systems, networks, cybersecurity, databases, cloud systems, research methods, privacy and law.  
**Prerequisites:** Programming fundamentals, operating systems, file systems, networking and introductory security.  
**Lab safety:** Use only synthetic evidence, instructor-provided training images or data for which written authorisation exists. No unauthorised device/account access, covert surveillance, credential theft or public malware execution.  
**Release requirement:** A qualified digital-forensics practitioner and jurisdiction-aware legal/privacy reviewer must approve the lab pack before students use it.

## Day 1: Scope, terminology and scientific method

**Learning outcomes:** Define digital forensics; distinguish evidence, observation, inference and hypothesis; formulate a bounded investigative question.  
**Core study:** Digital forensics is the disciplined identification, preservation, examination, analysis and reporting of digital information for a defined purpose. It is not simply “recovering deleted files” or attributing an action to a person. An artefact is an observable digital trace; an interpretation is an explanation of what it may mean. Investigators must state scope, assumptions, alternative explanations and limitations.  
**Worked application:** A synthetic case shows a file modified at a particular time. The timestamp is an observation; “a named employee modified it” is an inference requiring corroboration and identity controls.  
**Guided practice:** Classify ten case statements as observation, inference, hypothesis or unsupported assertion.  
**Independent practice:** Draft three neutral investigative questions for a fictional incident.  
**Check:** Does a file timestamp by itself prove which person performed an action?  
**Self-check answer:** No. Timestamps can be affected by system clocks, copying, applications, time zones and shared accounts; attribution requires corroborating evidence.  
**Study references:** [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final); [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf).

## Day 2: Authority, consent, privacy and proportionality

**Learning outcomes:** Identify the need for lawful authority; define scope and minimisation; explain why technical access does not equal permission.  
**Core study:** An investigator must establish authority before collecting or examining data. Authority may arise from informed consent, organisational policy, contract, court order or other lawful basis depending on jurisdiction and context. Scope should identify devices/accounts, time period, data categories, purpose, responsible people, retention and escalation. Data minimisation limits collection to what is relevant and proportionate. Cross-border cloud data and employee/personal devices create additional legal questions.  
**Worked application:** A fictional employer authorises examination of a company-owned laptop for a defined incident. The authorisation does not automatically extend to a worker's personal cloud account.  
**Guided practice:** Complete an authorisation checklist and mark out-of-scope sources.  
**Independent practice:** Write a one-page scope statement for a simulated internal investigation.  
**Check:** Does possession of a device automatically authorise examination of every account accessible from it?  
**Self-check answer:** No. Ownership or possession alone does not automatically establish authority over every account, data subject or third-party service.  
**Study references:** [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final); [SWGDE best-practice documents](https://www.swgde.org/documents/).

## Day 3: Evidence lifecycle and investigation planning

**Learning outcomes:** Describe identification, acquisition, preservation, examination, analysis and reporting; plan decision gates.  
**Core study:** A defensible workflow begins with a question and authority, identifies likely sources, assesses volatility and risk, selects an acquisition method, preserves integrity, examines a working copy, analyses and corroborates findings, and reports limitations. The sequence is not always strictly linear; new findings may require a documented return to an earlier step. Avoid collecting everything simply because it is technically possible.  
**Worked application:** For a synthetic suspected account compromise, identify likely sources: identity audit logs, endpoint event logs, relevant network records and approved cloud audit events. Explain why each source is relevant.  
**Guided practice:** Build a process map with decision gates for authority, volatility, integrity and scope.  
**Independent practice:** Prepare a source-to-question matrix for a fictional incident.  
**Check:** Why should investigators define the question before selecting tools?  
**Self-check answer:** The question and scope determine which sources are relevant and proportionate; tool-led collection risks gathering irrelevant data and missing the actual issue.  
**Study references:** [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final); [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf).

## Day 4: Chain of custody and contemporaneous notes

**Learning outcomes:** Complete an evidence register; document transfers and handling; distinguish contemporaneous notes from later interpretation.  
**Core study:** Chain of custody records who collected, received, accessed, transferred, stored or disposed of an evidence item, with date/time, purpose and relevant conditions. Each item needs a unique identifier, description, source, acquisition method and integrity record. Notes should be contemporaneous, factual, legible and attributable. Corrections should preserve the original entry and record the correction rather than silently overwrite it.  
**Worked application:** Complete a synthetic evidence record for a training disk image, including item ID, source, collector, time zone, hash and storage location.  
**Guided practice:** Review a deliberately incomplete chain-of-custody form and identify missing links.  
**Independent practice:** Create a chain-of-custody form for a second simulated evidence item.  
**Check:** Why is an undocumented transfer a serious weakness?  
**Self-check answer:** It creates uncertainty about who controlled the item, whether it was altered and whether its integrity was maintained.  
**Study references:** [SWGDE documents](https://www.swgde.org/documents/); [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final).

## Day 5: Hashing, write protection and verified working copies

**Learning outcomes:** Explain cryptographic hashes; verify file-copy integrity; describe the purpose and limits of write blockers.  
**Core study:** A cryptographic hash maps input data to a fixed-length digest. Matching hashes provide strong evidence that two byte sequences are identical under the chosen algorithm, subject to the algorithm's security properties and correct process. Hashing does not prove who created a file, whether the source was lawfully acquired or whether the content is truthful. Write blockers reduce the risk of altering a storage source during acquisition. Preserve originals and analyse verified working copies.  
**Worked application:** Hash a supplied training file, copy it, hash the copy and compare values. Record algorithm, tool/version, time and file identity.  
**Guided practice:** Interpret matching and mismatching hash scenarios; list possible reasons for a mismatch.  
**Independent practice:** Produce a hash manifest for a small authorised training dataset.  
**Check:** What does a matching cryptographic hash support, and what does it not establish?  
**Self-check answer:** It supports byte-level identity of the compared data under that hash process; it does not prove provenance, lawful authority, authorship or truth.  
**Study references:** [NIST Secure Hash Standard FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final); [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final).

## Day 6: Storage media, partitions and file systems

**Learning outcomes:** Explain sectors, partitions, file systems and metadata; examine a supplied disk image read-only.  
**Core study:** Storage media expose logical blocks that are organised into partitions and file systems. File systems maintain structures for directories, allocation, timestamps and metadata. FAT/exFAT, NTFS, ext-family and APFS have different structures and semantics. A displayed timestamp is not self-interpreting: identify which timestamp field is shown, how the operating system records it, and how tools convert it.  
**Worked application:** Examine an instructor-provided image in Autopsy or a Sleuth Kit workflow; record partition layout and file-system type without modifying the source.  
**Guided practice:** Match file-system artefacts to the question they may help answer; identify tool output that needs corroboration.  
**Independent practice:** Produce a short acquisition/examination note with image hash, tool version and observations.  
**Check:** Why must an analyst identify the timestamp type before interpreting it?  
**Self-check answer:** Different file systems and applications record different timestamp semantics; a displayed date may be converted or altered by copying, clock settings or time-zone handling.  
**Study references:** [The Sleuth Kit](https://www.sleuthkit.org/); [Autopsy](https://www.autopsy.com/).

## Day 7: Deleted data, file carving and recovery limits

**Learning outcomes:** Explain deletion and allocation at a conceptual level; distinguish file-system recovery from carving; report recovery uncertainty.  
**Core study:** Deleting a file often removes or changes directory/allocation references rather than instantly overwriting every byte. Recovery depends on file-system behaviour, subsequent writes, encryption, trim operations, storage type and other factors. File carving searches for known content structures when metadata is unavailable; it can produce fragments, false positives and incomplete files. A recovered artefact does not automatically establish that a user intentionally deleted it.  
**Worked application:** Use a curated training image containing known deleted test files; compare metadata-based recovery with a carving result and document uncertainty.  
**Guided practice:** Classify recovered items as complete, partial, metadata-supported or carving-only.  
**Independent practice:** Write a short finding that explains why recovery status does not establish intent.  
**Check:** Does recovery of deleted content prove deliberate concealment by a user?  
**Self-check answer:** No. Deletion may be routine, automated, accidental or caused by application/system behaviour; intent requires independent evidence.  
**Study references:** [The Sleuth Kit](https://www.sleuthkit.org/); [Autopsy](https://www.autopsy.com/).

## Day 8: Operating-system artefacts and event logs

**Learning outcomes:** Identify common operating-system artefact categories; distinguish event records from conclusions; correlate independent records.  
**Core study:** Operating systems generate event logs, authentication records, process information, service records, configuration artefacts and application traces. Their meaning depends on the operating-system version, configuration, retention, clock state and logging policy. Missing logs do not prove that an event did not occur; logs may be disabled, rotated, overwritten or unavailable.  
**Worked application:** Analyse synthetic Windows and Linux event records to identify a login event, process start and service change. Record the exact event fields rather than paraphrasing beyond what they support.  
**Guided practice:** Build an event table with source, timestamp, time zone, event identifier, observation and confidence.  
**Independent practice:** Draft a timeline from synthetic logs and list two alternative explanations.  
**Check:** Does absence of an event in one log source prove the event never happened?  
**Self-check answer:** No. Logging configuration, retention, collection gaps and tampering can explain missing records; corroborate with other sources.  
**Study references:** [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final); [Velociraptor documentation](https://docs.velociraptor.app/).

## Day 9: Browser and application artefacts

**Learning outcomes:** Identify browser artefact categories; explain shared-device and account ambiguity; protect private data.  
**Core study:** Browser histories, caches, downloads, cookies and application databases may help reconstruct activity, but their meaning is contextual. A browser profile may be shared, synchronised or used by automated processes. A URL in history does not prove a person read or understood the page. Cookies and tokens can be highly sensitive; do not expose or reuse authentication secrets in training reports.  
**Worked application:** Examine a synthetic browser profile containing fictional visits and downloads. Separate what the artefacts show from claims about a human actor.  
**Guided practice:** Build an artefact table with provenance, timestamp field and interpretation limit.  
**Independent practice:** Write a short privacy-aware finding using neutral language.  
**Check:** Does a browser history entry prove that the account owner personally viewed the page?  
**Self-check answer:** No. Shared devices, background activity, synchronisation and other users may create records; identity requires corroboration.  
**Study references:** [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf); [Autopsy](https://www.autopsy.com/).

## Day 10: Network evidence and packet analysis

**Learning outcomes:** Identify packet capture, protocol and flow-log evidence; interpret basic network metadata; state capture limitations.  
**Core study:** Network forensics may use packet captures, DNS/DHCP records, firewall logs, proxy records, flow telemetry and server logs. A packet capture shows traffic visible at the capture point and time; it may be incomplete, encrypted or affected by network address translation. An IP address does not uniquely identify a human user. Use Wireshark on a supplied PCAP and explain the capture location and scope.  
**Worked application:** Inspect a training PCAP to identify DNS lookup and a TCP connection; record endpoints and protocol sequence without inferring user identity.  
**Guided practice:** Filter a small capture by protocol and explain the filter; compare packet evidence with synthetic server logs.  
**Independent practice:** Produce a one-page network observation note with capture limitations.  
**Check:** Why does an IP address alone not identify a person?  
**Self-check answer:** Addresses can be shared, translated, reassigned, proxied or used by devices and services; identity needs corroboration.  
**Study references:** [Wireshark documentation](https://www.wireshark.org/docs/); [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final).

## Day 11: Timeline correlation, time zones and clock drift

**Learning outcomes:** Normalise timestamps transparently; distinguish event time from collection time; identify clock uncertainty.  
**Core study:** Digital timelines combine sources with different clocks, time zones, precision and semantics. Preserve original timestamp values and record any normalisation. Consider daylight-saving transitions, device clock drift, server time synchronisation, application-specific timestamp formats and ingestion delays. A timeline is a model of available records, not a complete replay of reality.  
**Worked application:** Correlate synthetic endpoint and server events where one system clock is five minutes fast. Record original times and the offset assumption.  
**Guided practice:** Convert selected timestamps to UTC while preserving source values; mark uncertain intervals.  
**Independent practice:** Build a timeline with confidence and source columns.  
**Check:** Why should an analyst preserve original timestamps after converting them to a common time zone?  
**Self-check answer:** Preserving originals makes transformations auditable and allows another analyst to reproduce or challenge the normalisation.  
**Study references:** [Plaso/log2timeline](https://plaso.readthedocs.io/); [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf).

## Day 12: Memory forensics and volatile evidence

**Learning outcomes:** Explain volatile evidence; identify memory-forensics questions; examine a supplied memory image using a documented workflow.  
**Core study:** RAM may contain process state, loaded modules, network connections, command context and other transient information. Volatile data can disappear when a system shuts down or changes. Acquisition itself can alter system state, so the method and limitations must be documented. Memory analysis is version- and profile-sensitive; tool output requires validation and contextual interpretation.  
**Worked application:** Use a pre-acquired instructor memory image with Volatility 3; record plugin, version, image hash and output interpretation.  
**Guided practice:** Compare process-list and network-connection outputs; identify what each can and cannot show.  
**Independent practice:** Write a reproducible analysis note from a supplied output file.  
**Check:** Why can memory acquisition be more time-sensitive than disk imaging?  
**Self-check answer:** Memory is volatile and its contents can change or disappear when the system state changes or power is removed.  
**Study references:** [Volatility 3 documentation](https://volatility3.readthedocs.io/); [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final).

## Day 13: Malware analysis concepts for defenders

**Learning outcomes:** Distinguish static and dynamic analysis; explain safe sandboxing; interpret a benign training report.  
**Core study:** Static analysis examines a sample without executing it; dynamic analysis observes behaviour in a controlled environment. Both have limitations: packing, environment checks, missing dependencies and sandbox differences can affect results. This course uses benign samples, instructor-generated artefacts or pre-approved reports. Students must not download or execute live malware on personal devices or public systems.  
**Worked application:** Review a synthetic sandbox report and identify observed file, process and network behaviours; separate observation from classification.  
**Guided practice:** Map an observed behaviour to a defensive detection hypothesis and a validation step.  
**Independent practice:** Write a short malware-analysis summary using only the supplied safe report.  
**Check:** Why is a sandbox report not automatically a complete description of a sample's behaviour?  
**Self-check answer:** Execution environment, triggers, dependencies and observation window can limit what is seen; results require context and corroboration.  
**Study references:** [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final); [CyberChef](https://gchq.github.io/CyberChef/).

## Day 14: Mobile-device evidence and consent

**Learning outcomes:** Identify mobile evidence categories; explain device/account/cloud distinctions; apply consent and privacy limits.  
**Core study:** Mobile evidence may include local databases, application artefacts, backups, system logs and device metadata. Encryption, secure hardware, app sandboxing and operating-system versions affect access. A device backup may not include all cloud-synchronised content. The presence of a message or account on a device does not by itself establish who authored it. Use only synthetic mobile backups and documented authority.  
**Worked application:** Examine a training backup with fictional contacts and application records; document what is included and what is absent.  
**Guided practice:** Build a source map distinguishing device, application provider and cloud-account records.  
**Independent practice:** Draft a consent and scope checklist for a fictional voluntary examination.  
**Check:** Does possession of a phone establish authority to examine all cloud accounts associated with it?  
**Self-check answer:** No. Device access and cloud-account authority are distinct and require separate legal/consent analysis.  
**Study references:** [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf); [SWGDE documents](https://www.swgde.org/documents/).

## Day 15: Cloud and identity investigations

**Learning outcomes:** Identify relevant cloud audit records; explain shared responsibility; correlate identity events with resource access.  
**Core study:** Cloud investigations often rely on provider audit logs, identity events, access-control changes, object access, API activity and endpoint evidence. Retention, region, tenant configuration and service plan affect availability. Shared responsibility means the provider and customer control different layers. Do not assume a missing log exists or that a provider can disclose it without a lawful process.  
**Worked application:** Analyse synthetic cloud audit events showing a role change and object read; distinguish account authentication from proof of a human operator.  
**Guided practice:** Correlate identity, endpoint and object-access records; identify missing evidence needed to test a hypothesis.  
**Independent practice:** Write a cloud evidence request plan for a fictional authorised tenant.  
**Check:** Why must an analyst distinguish an account identifier from the person who operated it?  
**Self-check answer:** Accounts may be shared, compromised, automated or accessed through delegated services; attribution requires independent corroboration.  
**Study references:** [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final); [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf).

## Day 16: Incident response and evidence preservation

**Learning outcomes:** Integrate forensic preservation into incident response; explain containment trade-offs; document response decisions.  
**Core study:** Incident response seeks to limit harm and restore safe operations; forensic work seeks to preserve and interpret evidence. These goals can conflict. Immediate containment may alter system state, while delay may allow ongoing harm. Decisions should be made by authorised incident leadership, documented with rationale, and proportionate to risk. Evidence preservation must not take priority over preventing serious ongoing harm.  
**Worked application:** A fictional endpoint is suspected to be compromised. Compare isolating it from the network with leaving it connected; document evidence, operational and safety trade-offs.  
**Guided practice:** Draft an incident decision log with time, decision-maker, rationale, action and evidence impact.  
**Independent practice:** Prepare a response sequence for a simulated incident with explicit authority and escalation.  
**Check:** Is evidence preservation always more important than immediate containment?  
**Self-check answer:** No. Preventing ongoing harm and protecting systems/people may take priority; decisions should be authorised and documented.  
**Study references:** [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final); [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final).

## Day 17: Hypothesis testing, corroboration and exculpatory evidence

**Learning outcomes:** Compare competing explanations; seek disconfirming evidence; distinguish correlation from causation.  
**Core study:** Sound forensic analysis tests more than one hypothesis. Analysts should actively seek evidence that could disconfirm a preferred explanation and include material exculpatory or contradictory evidence. Correlation between two records does not establish causation. Confidence should reflect source quality, completeness, reproducibility and alternative explanations. Avoid unsupported claims of intent or identity.  
**Worked application:** A synthetic timeline shows a login followed by a file download. Compare hypotheses: human action, scheduled process, shared account or compromised session. Identify evidence needed to distinguish them.  
**Guided practice:** Build a hypothesis matrix with supporting evidence, contradicting evidence and unresolved questions.  
**Independent practice:** Write a balanced conclusion with confidence and limitations.  
**Check:** Why should an investigator document evidence that contradicts the leading hypothesis?  
**Self-check answer:** It prevents confirmation bias, supports fair evaluation and makes the conclusion more defensible and reproducible.  
**Study references:** [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf); [SWGDE documents](https://www.swgde.org/documents/).

## Day 18: Forensic reporting and reproducibility

**Learning outcomes:** Produce a structured report; document tools and methods; distinguish facts, interpretations and limitations.  
**Core study:** A report should state authority and scope, evidence identifiers, acquisition methods, hashes, tool names/versions, procedures, observations, analysis, findings, limitations and appendices. Another qualified analyst should be able to understand and, where possible, reproduce the work. Avoid overstating certainty or using jargon without explanation.  
**Worked application:** Convert a supplied analysis notebook into a concise report, retaining source references and the exact commands/workflow.  
**Guided practice:** Peer-review a fictional report for unsupported claims, missing methods and unclear timestamps.  
**Independent practice:** Write a two-page report from a synthetic disk or network exercise.  
**Check:** What makes a forensic procedure reproducible?  
**Self-check answer:** Clear documentation of evidence, tools/versions, acquisition, steps, parameters, transformations and outputs allows another analyst to repeat and evaluate the work.  
**Study references:** [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf); [SWGDE documents](https://www.swgde.org/documents/).

## Day 19: Integrated synthetic case practicum

**Learning outcomes:** Combine endpoint, network and identity artefacts; maintain an evidence register; prepare a balanced timeline.  
**Core study:** Integrated investigations require disciplined correlation across sources. The case dataset is synthetic and contains known gaps and decoys. Students must not treat every artefact as equally reliable. Maintain source provenance, record transformations and state uncertainty. The goal is a defensible answer to the defined question, not a dramatic narrative.  
**Worked application:** Given a synthetic endpoint image, PCAP and cloud audit export, construct a timeline and test two competing hypotheses.  
**Guided practice:** Complete an evidence register, hash manifest, source-to-question matrix and preliminary findings table.  
**Independent practice:** Submit the report, working notes, timeline and a list of unresolved questions.  
**Check:** What should a learner do when the dataset does not support a confident conclusion?  
**Self-check answer:** State that the evidence is insufficient, explain the limitations and identify what additional authorised evidence could resolve the uncertainty.  
**Study references:** [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final); [Wireshark](https://www.wireshark.org/); [Autopsy](https://www.autopsy.com/).

## Day 20: Capstone defence and professional reflection

**Learning outcomes:** Defend methods and findings; respond to peer challenge; revise a report; identify professional development needs.  
**Core study:** A defensible conclusion is limited by the evidence and method. Analysts should explain what was done, why it was appropriate, what was not done, what remains unknown and which alternative explanations remain plausible. Professional communication requires impartiality, confidentiality and respect for the rights of affected people.  
**Worked application:** Present a synthetic case finding in five minutes, then answer questions about authority, chain of custody, tool limitations and alternative explanations.  
**Guided practice:** Use a rubric to assess technical correctness, integrity, reproducibility, balance and clarity.  
**Independent practice:** Revise the final report and submit a reflection identifying one technical strength, one limitation and one next learning goal.  
**Check:** What is more defensible: an appropriately qualified conclusion or a confident claim unsupported by the data?  
**Self-check answer:** An appropriately qualified conclusion is more defensible because it matches the strength and limits of the evidence.  
**Study references:** [NIST IR 8354](https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf); [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final).

## Assessment rubric — current synthetic structured-log practical

- Scope, authority assumptions, evidence register and chain-of-custody reasoning: 15%
- Hashing, source preservation and reproducible parser use: 15%
- Timeline construction and documented clock normalisation: 15%
- Cross-source correlation and technical interpretation: 15%
- Competing hypotheses, uncertainty and alternative explanations: 15%
- Balanced forensic report, limitations and proposed next evidence: 15%
- Oral defence and professional reflection: 10%

This rubric assesses the currently supplied synthetic structured-log case only. It does not imply that disk imaging, memory acquisition, mobile extraction, cloud acquisition or packet-capture laboratories are already available. Those specialist practicals require separate validated datasets, tool/version instructions, expected outputs, reset procedures and practitioner review before they may be assessed.

A pass requires ethical conduct, valid authority assumptions, accurate technical work and honest reporting. Unauthorised acquisition, fabrication, omission of material contradictory evidence or misrepresentation of certainty is a serious failure. A polished report cannot compensate for invalid or unauthorised acquisition.

## Lab governance

- Use synthetic datasets or instructor-approved datasets with documented provenance and licence.
- Keep lab systems isolated and disposable; provide snapshots and reset procedures.
- Preserve originals read-only; analyse verified working copies.
- Record tool version, acquisition method, commands, time zone and hashes.
- Do not request student personal devices, private messages or third-party data.
- Do not execute live malware or test systems on public networks.
- Require instructor approval for any dataset beyond the approved synthetic corpus.
