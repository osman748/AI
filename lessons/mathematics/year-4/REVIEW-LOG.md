# Year 4 Mathematics teaching expansion — two-pass internal review record

**Artifact:** `lessons/mathematics/year-4/TEACHING-EXPANSION.md`  
**Review type:** Two sequential AI-assisted mathematics and instructional-design passes.  
**Status:** Internal review only; qualified mathematics faculty review is still required.

## Pass 1 — Mathematical correctness and prerequisite progression

Checks performed:
- Group axioms, subgroups, cyclic groups, permutation groups, cosets, Lagrange's theorem, homomorphisms, kernels, images and group actions.
- Rings, ideals, integral domains, fields, modular arithmetic and polynomial structures.
- Vector spaces, bases, dimension, linear maps, rank-nullity, eigenvalues, invariant subspaces, diagonalisation, canonical forms and inner-product spaces.
- Floating-point representation, conditioning, stability, root-finding, interpolation, numerical linear algebra and numerical integration.
- Separation of exact algebraic statements, numerical observations and empirical computational checks.
- Consistency of the stated Year 3 analysis/linear algebra/proof prerequisites with the Year 4 mathematical scope.

Corrections and safeguards:
1. The capstone requires a mathematical proof and a reproducible computational investigation; numerical output is explicitly not treated as proof.
2. Lessons require disclosure of field, domain, assumptions, algorithm, precision, tolerance and error analysis where applicable.
3. The numerical sections distinguish residual error, forward error, conditioning and stability rather than treating them as interchangeable.
4. The programme map and importer now point the Year 4 Mathematics course to this dedicated sequence rather than leaving the file as an unconnected draft.

Remaining checks:
- A mathematics lecturer must verify all theorem statements, proof steps, counterexamples, algebraic conventions and answer keys.
- A numerical-analysis lecturer must independently verify algorithm assumptions, convergence claims, worked calculations and computational reproducibility.
- Confirm notation and prerequisites against the institution's approved mathematics sequence.

## Pass 2 — Teaching design, assessment, sources and accessibility

Checks performed:
- Exactly 20 sequential lessons.
- Each lesson includes learning outcomes, core study, worked example, guided practice, independent work, a check, a self-check answer and day-level references.
- Lesson body length and course-level boundary separation.
- Capstone alignment with proof, algebraic reasoning, numerical analysis, reproducibility and oral defence.
- MIT OpenCourseWare references identified as free-to-read materials, with item-level licensing and exact lecture coverage to be verified before redistribution.

Release conditions:
1. Faculty must independently mark proof and computational assignments and verify the keyed formative answers.
2. Test exercises with free, supported tools and avoid requiring paid software or high-performance hardware.
3. Include accessible alternatives for code-based tasks and explain the use of exact arithmetic where floating-point computation is unnecessary.
4. Verify all references, editions, coverage and licences at the item level.

## Review outcome

**Internal AI-assisted editorial outcome:** suitable to proceed to qualified Year 4 Mathematics faculty review as a draft. This is not external peer review, accreditation, professional certification or a formal programme approval.

**Required reviewers:** abstract algebra; linear algebra; numerical analysis; mathematics education/accessibility.

**Release gate:** do not display a faculty-approved or independently peer-reviewed label until named qualified reviewers have signed off on proofs, calculations, assessment keys, prerequisites, accessibility and programme alignment.


## 14 December 2026 — depth and two-pass re-review

### Pass 1 — mathematical correctness and assumptions
- Rechecked the added group-theory examples: identity and inverse uniqueness, subgroup classification in Z12, right-to-left permutation composition, the A3 normal subgroup of S3, and the kernel/image calculation for the map k↦2k mod 6.
- Rechecked ring and field examples, including the zero-divisor in Z6, modular inverses, the finite-integral-domain argument, and the dependence of polynomial irreducibility on the coefficient field.
- Rechecked the linear-algebra derivations: orbit-stabiliser example, rank-nullity, eigenvectors and diagonalisation, Jordan-block powers, Gram–Schmidt, cancellation in the quadratic formula, Newton iteration, interpolation error, conjugate-gradient assumptions and forward-Euler stability interval.
- Checked that the stated theorems retain their hypotheses, including normality for quotient groups, finiteness for the finite-domain argument, positive definiteness for conjugate gradient, and regularity for interpolation error bounds.

### Pass 2 — progression, teachability and numerical practice
- Added topic-specific second examples, proof reasoning and common misconceptions to Days 1–19; retained the integrated algebra and numerical mathematics capstone in Day 20.
- Checked the progression from abstract algebra and group actions through rings, fields, polynomial structures, vector spaces, linear maps, spectral theory, numerical stability and numerical methods.
- Checked that numerical claims distinguish conditioning, algorithmic stability, residuals and forward error, and that exact algebraic statements are not conflated with floating-point output.
- Preserved daily learning outcomes, worked examples, guided and independent practice, answer-backed checks, references and evidence requirements.

**Remaining release gates:** This is an AI-assisted internal review, not external peer review or faculty approval. A qualified algebraist and numerical analyst should independently verify theorem statements, proof exercises, matrix calculations, convergence conditions, software/tool versions and assessment keys. The course remains an instructional draft, not an accredited qualification.


## 14 December 2026 — production lesson-boundary correction
A production database check showed that the Year 4 Day 20 lesson body ended at the `## Integrated capstone` boundary and was shorter than the 2,300-character target, even though the combined Markdown section appeared longer. Added a second worked example that links exact linear algebra to numerical verification, including positive definiteness, Cholesky factorisation and residual checking. Running the production importer's exact section-extraction logic now yields 20 lesson bodies, with Day 20 exceeding 2,300 characters. The next Render import must be checked against the production database before the Year 4 Mathematics depth update is considered live.
