# Nova curated resource-link review — 14 December 2026

**Scope:** `platform/app/src/resourceCatalog.js` and the course-level resource selection in `platform/app/src/CourseResources.jsx`.
**Review type:** Internal link and catalogue hygiene check. This is not a licence audit, publisher endorsement or subject-specialist certification.

## Pass 1 — catalogue integrity

- 76 resource records were checked.
- All 76 IDs are unique.
- All 76 resource URLs use HTTPS.
- No duplicate resource IDs were detected.
- 74 resources are mapped into course-specific resource selections; the remaining language references (Spanish and German dictionaries) remain discoverable in the full Resource Library.
- The course-resource map covers the nine published disciplines. Course pages show a bounded set of discipline- and stage-aligned resources, while the full Resource Library remains searchable.

## Pass 2 — live destination checks

The 76 official provider destinations were checked with page retrieval. 74 initial requests returned extractable provider pages. Two initial results were inconclusive rather than confirmed dead links:

- Ensembl returned empty extracted content at its root page. Its official Help & Documentation page was separately retrievable, although it redirected to an archived Ensembl release. The primary Ensembl home URL is retained; this result is recorded as an extraction limitation, not as proof that the site is unavailable.
- Europeana's root page blocked automated retrieval. Its official English landing page at `https://www.europeana.eu/en` was retrievable, so the catalogue entry was updated to use that page.

No confirmed 404 destination was found in this check. Automated reachability is time-sensitive and does not guarantee that every page, dataset, book or software download will remain available.

## Access, price and licensing controls

Nova's catalogue distinguishes free access, open licensing, mixed access, institutional access and paid software. A page being reachable does not make its content openly licensed. Learners must check the exact item-level licence, edition, version, territorial restrictions and provider terms before downloading, redistribution or reuse. JSTOR, MATLAB, Simulink, some dictionary services and other mixed-access providers must not be represented as universally free.

## Limitations and follow-up

The review checks URL reachability and catalogue consistency only. It does not verify the scholarly quality of every item, every chapter-to-lesson match, or every licence condition. Subject lecturers should periodically confirm exact editions, standards, software versions and chapter-level relevance. Ensembl's root-page extraction limitation remains on the monitoring list.
