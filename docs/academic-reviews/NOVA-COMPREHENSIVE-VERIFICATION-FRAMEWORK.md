# Nova Comprehensive Verification Framework

**Status:** Implemented as an automated review workflow plus mandatory independent-review gates. This is an internal quality process, not institutional accreditation.

## 1. Purpose and governing rule

Nova must be reviewed as a university-style learning platform, not merely as a catalogue. Review covers the full academic architecture, every faculty and year, teaching materials, assessments, practical work, learning resources, platform behaviour, accessibility, safety, privacy and rights.

No automated or AI result may be recorded as independent professional approval. A reviewer must be identifiable, their relevant competence must be checked, and their written decision must refer to the exact revision examined.

## 2. Automated review

GitHub Actions workflow: `.github/workflows/nova-comprehensive-verification.yml`.

It executes the existing curriculum audits across the seven-year programme, expanded faculty material, assignments and assessments, language/forensics checks, the supplied synthetic Case 01 parser baseline, frontend production build and browser E2E suite. It uploads a machine-readable status artifact.

Existing platform and curriculum workflows remain in place. The comprehensive workflow is an additional consolidated gate; it does not replace their deeper backend, policy, database, deployment or curriculum-specific checks.

### Tooling and standards used

- **SUNY OSCQR:** open course-design rubric for course objectives, learner interaction, assessment, materials and accessibility. Use as a structured self/peer-review framework, not a certification claim.
- **Quality Matters AI Review Assistant:** optional AI-assisted course-design critique. Its own guidance says it does not replace a human reviewer or official peer review.
- **Council of Europe CEFR Companion Volume (2020):** reference descriptors for language outcomes where appropriate. CEFR alignment does not itself certify a language course or validate Arabic/Mandarin content.
- **NIST Computer Forensic Tool Testing (CFTT):** reference methodology and published testing resources for relevant forensic tool functions. Do not claim Nova's synthetic parser is NIST-tested.
- **Playwright and axe-core:** suitable for automated interface accessibility checks. Automated scans catch only a subset of accessibility barriers; keyboard, screen-reader, zoom, RTL and assistive-technology checks remain manual.
- **GitHub Actions:** reproducible execution, commit-linked logs and review artifacts.

## 3. Mandatory independent review gates

| Gate | Required reviewer competence | Minimum evidence |
|---|---|---|
| French | Qualified French language educator; beginner pedagogy and language accuracy | Grammar, vocabulary, pronunciation/audio, skill balance, assessment and CEFR claim review |
| Modern Standard Arabic | Qualified Arabic educator with MSA competence | Orthography, morphology, syntax, transliteration, RTL/bidi, dialect boundaries and audio |
| Standard Mandarin | Qualified Mandarin educator | Pinyin, tones/sandhi, characters, grammar, pronunciation/audio, assessment and standards claims |
| Digital forensics | Practising digital-forensics examiner or incident-response practitioner with evidence-handling experience | Evidence handling, parser limitations, timestamp assumptions, chain of custody, reproducibility and practical-lab validity |
| Privacy/legal/safeguarding | Ghana-qualified legal/privacy practitioner and relevant safeguarding expertise; assess other operating jurisdictions before expansion | Data protection, consent, retention, recordings, copyright/licensing, student safety, terms and marketing claims |
| Accessibility | Practitioner using assistive technology, including keyboard and screen reader; include mobile/RTL review | Reproducible manual test results, issues, severity and retest evidence |
| Audio and learning-resource rights | Rights holder/authoritative provider confirmation and competent language reviewer | Licence/permission, attribution, consent, transcript accuracy and pronunciation validation |

A single person may cover more than one gate only where their qualifications and experience genuinely cover each area. A general software engineer is not a substitute for a language educator or practising forensic examiner.

## 4. Review protocol

1. Freeze the exact commit or release candidate.
2. Provide reviewer with the sign-off pack, relevant course files, automated test results and source/licensing register.
3. Reviewer declares qualifications, role, conflicts of interest and scope.
4. Reviewer records files/sessions examined, sampling method, findings and severity.
5. Nova corrects findings on a new commit.
6. Reviewer retests the corrections and records one decision: Approved, Approved with conditions, or Not approved.
7. Attach signed or verifiable written approval to the review record.
8. Re-run all CI against the final candidate. Approval applies only to the reviewed revision; material changes require impact assessment and, where relevant, re-review.

## 5. Release policy

The expansion stays unpublished until the applicable expert reviews are approved, all blocking conditions are closed, manual accessibility review is complete, resource/audio rights are evidenced, production backup/restore readiness is separately verified, and the owner explicitly authorizes release.

A green workflow is necessary but not sufficient. The workflow artifact deliberately records independent reviews as PENDING and publication_authorized as false.

## 6. Primary references

- OSCQR: https://oscqr.suny.edu/
- OSCQR licence and framework: https://oscqr.suny.edu/about/
- Quality Matters AI Review Assistant: https://qualitymatters.org/reviews-certifications/QM-Review-Assistant
- Council of Europe CEFR Companion Volume: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions
- NIST CFTT: https://cftt.nist.gov/
- NIST Digital Forensics: https://www.nist.gov/programs-projects/digital-forensics
- Playwright accessibility testing: https://playwright.dev/docs/accessibility-testing

## 7. Known boundaries

- Automated content audits check structure and selected rules; they cannot certify every disciplinary statement as correct.
- The supplied Case 01 lab remains synthetic structured-log correlation. Case 02/03 remain tabletop exercises.
- No unprovided disk image, memory image, mobile acquisition, malware sample, cloud-object log or PCAP may be described as a validated hands-on lab.
- CEFR is a language proficiency framework, not a universal certification scheme for every language-specific course.
- No accreditation, professional certification or degree-awarding status is implied.
