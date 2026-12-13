# Year 3 Engineering teaching expansion — internal review record

**Artifact reviewed:** `lessons/engineering/year-3/TEACHING-EXPANSION.md`  
**Review type:** Two sequential AI-assisted engineering-consistency and instructional-design passes.  
**Review status:** Internal review only. Qualified engineering-faculty review, local safety review and applicable standards checks remain required.

## Pass 1 — Engineering equations, calculations and assumptions

Checks performed:
- Dimensional consistency and SI conversions in the stress example.
- Matrix-system solution and residual interpretation.
- Linear interpolation assumptions and numerical-method framing.
- Two-dimensional equilibrium and simply supported beam reactions.
- Ideal truss force resolution and two-force-member assumptions.
- Stress/strain, Hooke's law and axial elongation relations.
- Circular-shaft torsion relations and polar second moment.
- Shear/moment diagrams, flexural stress and section-property interpretation.
- Euler buckling formula, effective length and imperfection caveats.
- Plane-stress von Mises expression and separation of static, fatigue and fracture modes.
- Material selection index derivation for a strength-limited tie rod.
- Phase-diagram tie-line/lever-rule interpretation and degradation/corrosion mechanisms.
- Datasheet/statistical interpretation and test-condition provenance.
- Drawing datums, parametric constraints, tolerance-stack arithmetic, FEA verification and cantilever deflection.

Corrections and decisions:
1. Daily headings were normalised to the API importer format and each lesson received a keyed formative check plus a day-specific reference path.
2. The tolerance example explicitly calculates worst-case minimum and maximum clearance.
3. The FEA lesson distinguishes verification from validation and requires comparison with an analytical estimate and mesh sensitivity.
4. Structural formulas are explicitly framed as ideal models, not certified design loads or allowable stresses.

Remaining engineering review requirements:
- A qualified mechanics lecturer must independently solve all exercises and verify the assumptions for each formula.
- A materials specialist must confirm the suitability and traceability of every material property used in an assigned dataset.
- A CAD/drawing reviewer must check the drawing conventions, datum scheme, tolerance examples and neutral-file workflow.
- The course does not replace current design codes, product standards or professional engineering sign-off.

## Pass 2 — Teaching progression, practical safety and source integrity

Checks performed:
- Progression from modelling and numerical methods to statics, mechanics of materials, material selection, CAD and verification.
- Presence of measurable outcomes, worked examples, guided and independent work, answer-backed checks, evidence and day-level sources.
- Alignment of the capstone with course outcomes and the assessment rubric.
- Explicit distinction between analytical calculation, simulation, measurement and datasheet evidence.
- Inclusion of design constraints, uncertainty, data provenance and lifecycle considerations.
- Safety language for structural, pressure, lifting, electrical and safety-critical work.
- Resource suitability and access/licence caveats for MIT OCW, FreeCAD, MatWeb and DoITPoMS.

Corrections and safeguards:
1. Added a release gate prohibiting real-world manufacture or deployment of safety-critical designs without qualified review and applicable standards.
2. Identified MatWeb as a database whose registration and data reuse terms must be checked; a datasheet is not automatically an allowable design value.
3. Separated FreeCAD software licensing from documentation reuse terms.
4. Required explicit assumptions, units, load cases, boundary conditions and risk registers.
5. Added a capstone verification requirement and no unsupported certification or safety claims.

## Review outcome

**Internal AI-assisted editorial outcome:** suitable to advance to qualified engineering-faculty review as a teaching draft. This is not an external peer-review finding, laboratory approval or professional design certification.

**Required reviewers:** (1) a statics/mechanics-of-materials lecturer; (2) a materials-selection reviewer; (3) a CAD/manufacturing reviewer; (4) a qualified engineering design reviewer for the capstone; and (5) an accessibility reviewer for equations, drawings and CAD alternatives.

**Release gate:** do not present this as faculty-approved engineering instruction or a validated design standard until the named reviewers have checked the calculations, materials data, drawings, local safety requirements, resource licences and assessment solutions.
