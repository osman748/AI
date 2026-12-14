# Year 5 Mathematics teaching expansion — two-pass internal review record

**Artifact:** `lessons/mathematics/year-5/TEACHING-EXPANSION.md`  
**Review type:** Two sequential AI-assisted mathematics and instructional-design passes.  
**Status:** Internal review only; qualified complex-analysis, PDE and numerical-analysis faculty review remains required.

## Pass 1 — Mathematical correctness and theorem assumptions

Checks performed:
- Complex differentiability, Cauchy–Riemann equations, harmonic functions and contour integration.
- Cauchy's theorem and integral formula, Taylor/Laurent series, singularities, residues and conformal mappings.
- Fourier series/transforms, convolution, Laplace transforms and linear-system interpretation.
- PDE classification, well-posedness, separation of variables, Sturm–Liouville theory, heat/wave/Laplace equations and Green's functions.
- Finite differences, finite elements, spectral methods, CFL restrictions, stability and convergence.
- Distinction between local/global results, analytic/classical/weak solutions, pointwise/mean-square convergence and proof/computation.

Corrections and safeguards:
1. The course now has exactly 20 sequential days, including a separate inverse-problems lesson and capstone.
2. Contour theorems state analyticity and domain requirements; residue calculations require singularities to be inside the contour.
3. Fourier/Laplace conventions, boundary conditions and function-space assumptions are required to be explicit.
4. Numerical sections distinguish consistency, stability, convergence, solver error and model error; a small residual is not treated as a full error guarantee.
5. The capstone requires analytical justification and reproducible numerical validation.

Remaining checks:
- Complex-analysis faculty verify contour, series, residue and conformal-map derivations.
- PDE faculty verify classification, boundary-value and Green's-function claims.
- Numerical-analysis faculty verify discretisation, CFL, stability, convergence and error examples.
- Confirm notation, proof difficulty and prerequisites against the approved programme.

## Pass 2 — Teaching progression, sources and assessment

Checks performed:
- Exactly 20 sequential lessons with outcomes, core study, worked example, guided and independent practice, keyed self-check and day-level HTTPS references.
- Progression from complex analysis and transforms to analytical and numerical PDE methods.
- Capstone and rubric alignment with proof, numerical verification and reproducibility.
- MIT OCW, OpenStax, NIST DLMF, FEniCS and SIAM resource roles.
- Free computational alternatives and source licensing notes.

Release conditions:
1. Faculty must independently verify proofs, calculations, answer keys and numerical claims.
2. Computational tasks must state software versions, mesh/time-step, tolerances and error norms.
3. Ensure accessible alternatives and free-tool support.
4. Verify exact lecture coverage and item-level licences before redistribution.

## Review outcome

**Internal AI-assisted editorial outcome:** suitable to proceed to qualified Year 5 Mathematics faculty review as a draft. This is not external peer review, accreditation or professional certification.

**Required reviewers:** complex analysis; Fourier/Laplace methods; PDE theory; numerical analysis; mathematics education/accessibility.

**Release gate:** no faculty-approved label until named qualified reviewers sign off on proofs, assumptions, numerical methods, answer keys, resources and accessibility.

## Supplementary depth-parity review

A follow-up editorial pass expanded all 20 daily lessons to include an additional derivation or analytical treatment, an extended worked analysis, an applied or computational studio, error-analysis guidance and a further independent challenge. Direct file screening confirms 20 sequential lessons and a minimum daily section length above 3,900 characters. The automated expanded-course audit now enforces a 3,500-character minimum for every Year 5 faculty lesson so future edits cannot silently regress to short outlines.

This is an editorial depth check, not a proof of technical correctness or external peer review. A qualified lecturer must still verify all equations, derivations, engineering assumptions, software outputs, safety requirements and references before formal course adoption.
