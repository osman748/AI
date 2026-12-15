# Nova Expansion — External Review and Release Sign-off Pack

**Purpose:** Record independent subject-matter decisions before the language and digital-forensics pathways are published.  
**Current state:** Templates only. No external reviewer has signed these documents.

## Review record requirements

Every completed review must identify:
- reviewer name and professional role;
- relevant qualifications, language proficiency or forensic/legal practice;
- institution/employer where disclosure is permitted;
- review date and version/commit reviewed;
- conflict-of-interest statement;
- materials examined and sampling method;
- findings with exact file/session/section references;
- corrections required and evidence of closure;
- decision: **Approved**, **Approved with conditions**, or **Not approved**;
- signature or verifiable written approval.

An internal Nova review, automated CI result, web link or AI-generated analysis is not a substitute for independent professional sign-off.

## A. French educator review

**Required reviewer:** Qualified French language educator or appropriately experienced instructor.

Check:
1. Grammar, syntax, agreement, verb forms, articles, negation and question structures.
2. Vocabulary accuracy, frequency, register, politeness and idiomatic usage.
3. Pronunciation, phoneme distinctions, liaison and rhythm.
4. Listening and speaking task validity; confirm the course does not overstate oral competence without reviewed audio.
5. Reading and writing progression and appropriateness for beginner learners.
6. CEFR references and any A1-aligned outcome claims; no certification claim may be inferred.
7. Assessment rubric fairness, answer keys and remediation.

## B. Arabic educator review

**Required reviewer:** Qualified Arabic educator with competence in Modern Standard Arabic; regional dialect review requires a reviewer competent in the named dialect.

Check:
1. Letter inventory, positional forms, joining, hamza, alif variants and ta marbuta.
2. Short/long vowels, tanwin, shadda, sukun, vocalisation and orthographic consistency.
3. Transliteration scheme and phonetic explanations.
4. Grammar, agreement, morphology, syntax and register.
5. MSA versus spoken dialect boundaries and culturally appropriate examples.
6. RTL and mixed-direction examples, punctuation, numerals, keyboard input and screen-reader interpretation.
7. Audio quality, pronunciation model, transcript accuracy and rights/consent.

## C. Mandarin educator review

**Required reviewer:** Qualified Mandarin Chinese educator with competence in Standard Mandarin and simplified-character instruction.

Check:
1. Pinyin spelling, tone marks and syllable segmentation.
2. Tone categories, neutral tone, third-tone sandhi, 不 and 一 tone changes.
3. Vocabulary, grammar, word order, measure words and pragmatics.
4. Simplified character forms, stroke order and character-production expectations.
5. Distinction between Pinyin literacy and character literacy.
6. Any standards mapping against the exact current authoritative edition; do not approve unsupported HSK claims.
7. Audio pronunciation, transcript accuracy, regional accent disclosure and rights/consent.

## D. Digital-forensics practitioner review

**Required reviewer:** Practising digital-forensics examiner or incident-response professional with relevant evidence-handling experience.

Check:
1. Scope, authority assumptions, proportionality and privacy safeguards.
2. Evidence register, chain-of-custody model, hashes and original/working-copy handling.
3. Parser behaviour, supported Python versions, error handling and reproducibility.
4. Correct endpoint-only two-minute timestamp adjustment; source values preserved.
5. Whether the 16 synthetic events support the instructor guide's stated conclusions and limitations.
6. Whether student tasks encourage alternative hypotheses and avoid unsupported attribution.
7. Whether any tool-specific labs are actually reproducible, version-pinned, safe and resettable.
8. Whether the course accurately distinguishes the current structured-log lab from future disk, memory, mobile, cloud and PCAP labs.

## E. Legal, privacy and safeguarding review

**Required reviewer:** Qualified legal/privacy professional familiar with the jurisdictions in which Nova will operate, plus safeguarding input where appropriate.

Check:
1. Whether authority, consent and scope language is suitable and sufficiently jurisdiction-aware.
2. Data minimisation, retention, access controls and handling of personal or sensitive data.
3. Student recordings, microphone permissions, local storage, deletion and any future audio processing.
4. Copyright, licence, attribution and redistribution of textbooks, audio, datasets, software and standards.
5. Student safety, harassment/reporting and appropriate escalation paths.
6. Marketing language does not imply accreditation, official language certification or forensic professional certification.
7. Any additional terms, policies, notices or age-related safeguards required before release.

## F. Technical accessibility review

**Required reviewer:** Accessibility tester or qualified practitioner using assistive technologies and mobile devices.

Check:
1. Keyboard-only navigation and visible focus.
2. Screen-reader labels and reading order.
3. Arabic RTL, bidirectional punctuation and mixed Arabic/Latin strings.
4. Mandarin fonts, input methods and character announcement.
5. Responsive layout at narrow mobile widths and zoom.
6. Audio controls, transcripts, captions where applicable and microphone-denial fallback.
7. Low-bandwidth and offline text-first completion.

## Final release decision

A pathway may be published only when:
- its relevant educator/practitioner review is Approved or all conditions are closed with evidence;
- legal/privacy review is complete;
- accessibility blockers are closed;
- audio/resource rights are recorded;
- the final branch revision passes platform and curriculum CI;
- production backup and rollback readiness are confirmed;
- an authorised Nova administrator explicitly approves publication.

**Do not mark a pathway approved by default.** Leave reviewer identity, date, decision and signature fields blank until a real qualified reviewer completes them.
