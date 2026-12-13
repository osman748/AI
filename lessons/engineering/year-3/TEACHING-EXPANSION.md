# Engineering — Year 3: Modelling, Mechanics of Materials, Materials Selection and CAD
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 3  
**Status:** Nova-authored teaching draft aligned to the Year 3 Engineering pathway. It is not an accredited engineering qualification or a substitute for institutionally approved design standards.  
**Expected workload:** 90–120 minutes per day, including derivations, design exercises and documented practical work.  
**Prerequisites:** Calculus, vectors, introductory statics, basic mechanics, algebra, introductory materials science and technical drawing.

## Engineering method and safety

Every design calculation must identify requirements, units, assumptions, load cases, boundary conditions, material data provenance and a factor-of-safety rationale. A calculation or simulation is not a professional certification. Do not fabricate or load-test structural components, pressure vessels, lifting devices, electrical systems or safety-critical equipment without qualified supervision, appropriate equipment and applicable standards. CAD models are not automatically manufacturable or safe. Use simulation and paper design where physical facilities are unavailable.

**Evidence:** four design portfolios (Days 1–5, 6–10, 11–15, 16–20), a technical drawing pack, a materials-selection report and an integrated design review.

---

# Unit 1 — Engineering mathematics and modelling

## Day 01: Engineering models, dimensions and units

**Learning outcomes:** distinguish a physical system from its mathematical model; use SI units and dimensional homogeneity; identify assumptions and model validity.

**Core study:** A model maps a real system to variables, parameters, equations and constraints. Dimensional analysis detects impossible equations but does not prove a model is physically complete. Keep dimensions separate from numerical units: force has dimension MLT⁻², while newton is its SI unit. Record whether a quantity is measured, specified, estimated or assumed.

**Worked example:** For a uniform bar in axial tension, average normal stress is \(\sigma=F/A\). Force has dimension MLT⁻² and area L², so stress has dimension ML⁻¹T⁻², equivalent to pressure. If F=10 kN and A=200 mm², then \(\sigma=10,000/(200\times10^{-6})=50\,\mathrm{MPa}\).

**Guided practice:** Check the dimensions of \(s=ut+\tfrac12at^2\) and explain why adding a length to a velocity would be invalid.

**Independent work:** Create a unit register for a simple beam model. Identify each symbol, dimension, SI unit, source and uncertainty.

**Check:** Does dimensional consistency prove an equation is correct?

**Self-check answer:** No. It is necessary for a valid physical equation but many incorrect equations can still be dimensionally consistent.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; MIT OpenCourseWare 2.086 Numerical Computation for Mechanical Engineers: https://ocw.mit.edu/courses/2-086-numerical-computation-for-mechanical-engineers-fall-2012/. Free-to-read course materials; verify item-level licence and assigned lecture.

**Evidence:** A dimensionally checked model statement and unit register.

## Day 02: Linear systems, matrices and engineering constraints

**Learning outcomes:** express coupled engineering equations in matrix form; solve a small linear system; interpret singularity and conditioning.

**Core study:** Many equilibrium, circuit and discretised engineering problems reduce to \(A\mathbf{x}=\mathbf{b}\). A unique solution requires the coefficient matrix to be nonsingular. A poorly conditioned system can amplify measurement and rounding errors. Always check the residual \(\mathbf r=A\mathbf x-\mathbf b\) after a numerical solution.

**Worked example:** Solve \(2x+y=5\) and \(x-y=1\). Adding the equations gives 3x=6, so x=2 and y=1. Substitution verifies both equations. The residual is zero in exact arithmetic.

**Guided practice:** Write a two-support reaction problem as simultaneous equations and identify unknowns before solving.

**Independent work:** Solve a 3×3 system numerically, report the residual and compare with a hand calculation or independent solver.

**Check:** Does a very small residual always guarantee an accurate solution?

**Self-check answer:** No. Ill-conditioning can make the solution sensitive even when the residual is small.

**Study references:** MIT OpenCourseWare 2.086 Numerical Computation for Mechanical Engineers: https://ocw.mit.edu/courses/2-086-numerical-computation-for-mechanical-engineers-fall-2012/; MIT OpenCourseWare 18.06 Linear Algebra: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/. Free-to-read materials; check item-level reuse terms.

**Evidence:** Matrix formulation, solution method, residual and conditioning discussion.

## Day 03: Numerical modelling, interpolation and error

**Learning outcomes:** distinguish truncation, round-off and measurement error; use interpolation responsibly; compare numerical output with an analytic check.

**Core study:** Numerical methods approximate a mathematical operation using finite arithmetic. Error analysis should identify the source, expected order and sensitivity. Linear interpolation between two known points is an approximation that assumes a locally linear relationship; it should not be extrapolated far beyond the data range without justification.

**Worked example:** A measured displacement is 2.0 mm at 10 N and 3.2 mm at 20 N. Linear interpolation at 15 N gives 2.6 mm. This is an estimate under a linearity assumption, not an additional measurement.

**Guided practice:** Plot three data points and compare linear interpolation with a quadratic fit. Discuss overfitting risk.

**Independent work:** Implement bisection to solve \(x^3-x-1=0\) on [1,2]. Record the bracket after each iteration and a stopping criterion.

**Check:** Does interpolation create new measured evidence?

**Self-check answer:** No. It estimates between observations under a stated model.

**Study references:** MIT OpenCourseWare 2.086 Numerical Computation for Mechanical Engineers: https://ocw.mit.edu/courses/2-086-numerical-computation-for-mechanical-engineers-fall-2012/; MIT OpenCourseWare 18.335J Introduction to Numerical Methods: https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/. Free-to-read materials; verify item-level licence.

**Evidence:** Reproducible calculation or notebook with error and interpolation limits.

## Day 04: Engineering statics and free-body diagrams

**Learning outcomes:** isolate a body; draw a complete free-body diagram; apply force and moment equilibrium in two dimensions.

**Core study:** For a body in static equilibrium, \(\sum F_x=0\), \(\sum F_y=0\) and \(\sum M_O=0\). A correct free-body diagram shows external forces, couples, support reactions and a clear coordinate system. Internal forces appear only after a cut or section is introduced. Choose a moment centre to eliminate unknown reactions where possible.

**Worked example:** A simply supported 4 m beam carries a 2 kN point load at its midpoint. By symmetry and vertical equilibrium, each support reaction is 1 kN upward. Taking moments about the left support verifies the right reaction: \(R_B(4)-2(2)=0\), so \(R_B=1\,\mathrm{kN}\).

**Guided practice:** Draw a free-body diagram for a sign bracket with a horizontal load and wall reactions. State which support idealisation you are using.

**Independent work:** Analyse a simply supported beam with a point load away from midspan. Solve reactions using both force and moment equations.

**Check:** Can a force be omitted from a free-body diagram because it is inconvenient?

**Self-check answer:** No. Every external force acting on the isolated body must be represented.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; MIT OpenCourseWare 2.007 Design and Manufacturing I: https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/. Free-to-read materials; verify item-level licence.

**Evidence:** Fully labelled free-body diagram and equilibrium solution.

## Day 05: Trusses, frames and internal force paths

**Learning outcomes:** analyse a simple pin-jointed truss; apply method of joints or sections; distinguish a two-force member from a general frame member.

**Core study:** An ideal truss has straight members connected by frictionless pins, with loads applied at joints. Under those assumptions each member carries axial tension or compression. The method of joints applies equilibrium at each node; the method of sections cuts through selected members to solve targeted forces. Real connections and members may also experience bending and eccentricity.

**Worked example:** A symmetric triangular truss supports a vertical joint load at its apex. Resolve the two equal inclined member forces into vertical components; their horizontal components cancel. If each member is at angle theta above horizontal, each axial compression magnitude is \(P/(2\sin\theta)\).

**Guided practice:** Identify zero-force members in a small unloaded-joint diagram and explain the equilibrium condition used.

**Independent work:** Solve a three-member truss by joints, then verify one member force using a section cut.

**Check:** Are ideal truss member forces always purely axial in a real fabricated structure?

**Self-check answer:** No. Eccentric connections, member self-weight and joint stiffness can introduce bending.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/pages/lecture-notes; Hibbeler, *Engineering Mechanics: Statics* (paid/library textbook; confirm current edition). Free-to-read course notes plus paid/library text.

**Evidence:** Joint and section calculations with idealisation limits.

---

# Unit 2 — Statics and mechanics of materials

## Day 06: Stress, strain and linear elasticity

**Learning outcomes:** calculate average normal stress and engineering strain; interpret a stress-strain curve; state the limits of Hooke's law.

**Core study:** Engineering normal stress is force divided by original cross-sectional area; engineering strain is extension divided by original length. In the linear elastic region, \(\sigma=E\epsilon\), where E is Young's modulus. This relation is not valid through plastic deformation, damage or all loading conditions. Temperature, rate and material direction can affect response.

**Worked example:** A 1 m steel bar extends 0.5 mm under axial load. Engineering strain is 0.0005. If the elastic modulus is 200 GPa, the corresponding ideal elastic stress is 100 MPa.

**Guided practice:** Compare two materials with different elastic moduli under the same stress and predict their elastic strains.

**Independent work:** Calculate elongation of a prismatic bar using \(\delta=FL/(AE)\). State why the result is only valid under the uniform axial, linear-elastic assumptions.

**Check:** Is strain measured in pascals?

**Self-check answer:** No. Strain is a dimensionless ratio; stress has units of pressure.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; MIT OCW lecture notes on stress and deformation: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/pages/lecture-notes. Free-to-read; verify item-level licence.

**Evidence:** Stress-strain interpretation and an elongation calculation with assumptions.

## Day 07: Axial loading, torsion and combined stress

**Learning outcomes:** calculate axial deformation; use the elastic torsion relation for a circular shaft; distinguish normal and shear stress.

**Core study:** For a uniform elastic bar, \(\delta=FL/(AE)\). For a circular shaft in elastic torsion, maximum shear stress is \(\tau_{max}=Tc/J\) and angle of twist is \(\phi=TL/(JG)\), under the assumptions of circular geometry, linear elasticity and Saint-Venant torsion. Combined loading requires an appropriate stress state and failure criterion.

**Worked example:** A solid circular shaft has torque T=100 N m and radius c=0.02 m. Its polar second moment is \(J=\pi c^4/2\). The maximum elastic shear stress is \(Tc/J\); retain SI units throughout and check that the result is in pascals.

**Guided practice:** Compare solid and hollow shafts with the same outer radius and material; discuss how material near the outer radius contributes to torsional stiffness.

**Independent work:** Determine axial elongation and torsional twist for a shaft under specified load, then identify which assumptions need verification.

**Check:** Can the circular-shaft torsion formula be applied unchanged to any noncircular section?

**Self-check answer:** No. Noncircular sections warp and require different analysis.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; Hibbeler, *Mechanics of Materials* (paid/library access; verify edition and assigned sections).

**Evidence:** Axial and torsional calculations with geometry and assumptions stated.

## Day 08: Shear force, bending moment and beam stress

**Learning outcomes:** construct shear-force and bending-moment diagrams; calculate flexural stress for a prismatic beam; identify neutral axis and section modulus.

**Core study:** Beam equilibrium links distributed load, shear force and bending moment. Under the Euler–Bernoulli assumptions, bending stress is \(\sigma_x=-My/I\), with maximum magnitude at the extreme fibre. The neutral axis is where longitudinal bending stress is zero for the simple homogeneous elastic case. Shear deformation may matter for short/deep beams.

**Worked example:** A simply supported beam with a central point load P has maximum moment \(M_{max}=PL/4\). For P=2 kN and L=2 m, \(M_{max}=1\,\mathrm{kN\,m}\). The maximum bending stress then depends on section geometry through I and the extreme-fibre distance c.

**Guided practice:** Draw the shear and moment diagrams for a cantilever with a tip load and check boundary values.

**Independent work:** Compare two beam cross-sections with equal area but different second moments of area. Explain which is stiffer in bending and why.

**Check:** Does a larger second moment of area reduce bending stress for the same moment and extreme-fibre distance?

**Self-check answer:** Yes, according to \(\sigma=Mc/I\), within the elastic beam model.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I lecture notes: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/pages/lecture-notes; Hibbeler, *Mechanics of Materials* (paid/library access).

**Evidence:** Shear/moment diagrams and a section-property comparison.

## Day 09: Deflection, buckling and failure modes

**Learning outcomes:** distinguish strength from stiffness; estimate elastic beam deflection for a standard case; explain Euler buckling and its limitations.

**Core study:** Strength concerns resistance to failure; stiffness concerns deformation. For an ideal pin-ended slender column, Euler's critical load is \(P_{cr}=\pi^2EI/(KL)^2\), with effective-length factor K. It assumes a straight, slender, elastic column with ideal end conditions and small initial imperfections. Real columns may fail below the ideal value due to imperfections, residual stress or inelasticity.

**Worked example:** If a column's effective length doubles while E and I stay fixed, Euler's critical load falls to one quarter because it varies with inverse length squared.

**Guided practice:** Compare pin-ended and fixed-ended ideal column boundary conditions and discuss the effective-length factor.

**Independent work:** Calculate an ideal buckling load for a specified slender column and then list the checks required before any real design decision.

**Check:** Is Euler's formula a safe design load?

**Self-check answer:** No. It is an ideal elastic critical load, not an allowable load; design codes, imperfections and safety factors are required.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; MIT OpenCourseWare 2.007 Design and Manufacturing I: https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/. Free-to-read; verify item-level licence.

**Evidence:** A buckling calculation explicitly labelled as an ideal estimate, not a certified design.

## Day 10: Failure theories, fatigue and fracture awareness

**Learning outcomes:** distinguish yielding, ultimate failure, fatigue and fracture; apply a basic ductile-yield criterion; explain why cyclic loading requires separate assessment.

**Core study:** Ductile materials may be assessed using criteria such as von Mises equivalent stress under multiaxial loading. Brittle fracture depends on flaws, stress intensity and fracture toughness. Fatigue can occur under repeated stress below static yield strength. Corrosion, surface finish, welds, temperature and load spectrum affect real performance.

**Worked example:** For plane stress with \(\sigma_x=80\,\mathrm{MPa}\), \(\sigma_y=0\), and \(\tau_{xy}=30\,\mathrm{MPa}\), the von Mises equivalent stress is \(\sigma_v=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau_{xy}^2}\). Substitute and compare with a verified material yield strength only after confirming alloy, temper and condition.

**Guided practice:** Compare a one-time static load with a repeated fluctuating load and list additional data needed for fatigue assessment.

**Independent work:** Prepare a failure-mode table for a bracket: yielding, buckling, fatigue, fracture and corrosion. For each, identify a prevention or inspection measure.

**Check:** Can a component that survives one static proof load still fail in service?

**Self-check answer:** Yes. Fatigue, corrosion, wear and changing load conditions can cause later failure.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; NIST materials and measurement resources: https://www.nist.gov/. Free-to-read institutional materials; use a current design code for any real design.

**Evidence:** Failure-mode analysis and a clearly scoped stress calculation.

---

# Unit 3 — Engineering materials and selection

## Day 11: Material classes, structure and properties

**Learning outcomes:** compare metals, polymers, ceramics and composites; connect microstructure with properties; distinguish stiffness, strength, toughness and hardness.

**Core study:** Material properties arise from composition, bonding, microstructure and processing history. Young's modulus measures elastic stiffness, yield strength marks the onset of significant plastic deformation, toughness relates to energy absorption before fracture, and hardness measures resistance to local indentation. A single property cannot define overall suitability.

**Worked example:** Aluminium alloys often have lower density than steels, so equal-volume components may be lighter; however, the final design depends on stiffness, strength, corrosion, joining, fatigue and cost, not density alone.

**Guided practice:** Compare a metal, polymer, ceramic and fibre composite for a low-load enclosure. State why one may be unsuitable despite a favourable single property.

**Independent work:** Build a material-property matrix with at least five properties and evidence source for three candidate materials.

**Check:** Is hardness the same as toughness?

**Self-check answer:** No. Hardness concerns indentation resistance; toughness concerns energy absorption before fracture.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; MatWeb materials database: https://www.matweb.com/. MatWeb access may require registration and has terms governing data reuse; verify individual datasheets.

**Evidence:** A sourced property matrix with units, condition and uncertainty.

## Day 12: Material selection, Ashby-style indices and constraints

**Learning outcomes:** translate design requirements into constraints and objectives; compare candidate materials using property indices; explain trade-offs and uncertainty.

**Core study:** A material-selection problem starts with function, constraints, objective and free variables. For a strength-limited tie rod of fixed load and length, minimising mass while meeting tensile strength leads to a material index involving strength divided by density. For a stiffness-limited design, the index changes. Indices are derived from the design model and must not be memorised without their assumptions.

**Worked example:** For a tie rod of length L carrying tensile load F, required area is at least \(A=F/\sigma_{allow}\). Mass is \(m=\rho AL=\rho FL/\sigma_{allow}\). At fixed F and L, lower \(\rho/\sigma_{allow}\) gives lower mass, provided other constraints are met.

**Guided practice:** Rank three hypothetical materials using strength-to-density ratio, then add corrosion and manufacturing constraints to show how the ranking may change.

**Independent work:** Prepare a weighted decision matrix for a bicycle component, documenting weights, data provenance and sensitivity to changed assumptions.

**Check:** Is the material with the highest strength always the best choice?

**Self-check answer:** No. Density, stiffness, toughness, cost, manufacturability, environment and lifecycle constraints also matter.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; MatWeb: https://www.matweb.com/. Datasheets may have access and reuse restrictions; do not redistribute database content without permission.

**Evidence:** A transparent selection report with constraints, objective, index and sensitivity test.

## Day 13: Processing, heat treatment and phase diagrams

**Learning outcomes:** interpret a basic binary phase diagram; explain how processing changes microstructure; connect heat treatment with mechanical properties.

**Core study:** Phase diagrams show equilibrium phase relationships as functions of temperature and composition. Heat treatment can change phase distribution, grain size and residual stress. Processing history matters: two samples with the same nominal alloy composition may have different properties due to temper, cooling rate or work hardening.

**Worked example:** For an alloy in a two-phase region, a horizontal tie line identifies phase compositions at equilibrium. The lever rule estimates phase fractions from the relative segment lengths; it does not directly give mechanical properties.

**Guided practice:** Read a simplified eutectic diagram and identify liquidus, solidus and phase regions.

**Independent work:** Compare annealing, quenching and tempering conceptually. State which property trade-offs each process is intended to influence and what data are needed for a specific alloy.

**Check:** Does a phase diagram alone tell you the strength of a finished component?

**Self-check answer:** No. Processing, microstructure, defects, geometry and test condition also matter.

**Study references:** MIT OpenCourseWare 3.091 Introduction to Solid-State Chemistry: https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/; DoITPoMS University of Cambridge teaching resources: https://www.doitpoms.ac.uk/. Free-to-read learning resources; verify reuse terms.

**Evidence:** Annotated phase diagram and processing/property comparison.

## Day 14: Corrosion, degradation and lifecycle thinking

**Learning outcomes:** distinguish common corrosion mechanisms; identify environmental and galvanic risks; compare lifecycle impacts without reducing sustainability to one metric.

**Core study:** Corrosion depends on material, environment, geometry and electrochemical conditions. Dissimilar metals in electrical contact with an electrolyte can form a galvanic couple. Crevices, coatings, residual stress and poor drainage can accelerate degradation. Lifecycle assessment considers raw materials, manufacturing, use, maintenance and end-of-life.

**Worked example:** When aluminium and copper are electrically connected in a wet environment, galvanic corrosion risk depends on their electrochemical potentials and the relative exposed areas. Electrical isolation, compatible fasteners, coatings and moisture control may reduce risk, but the correct measure depends on the environment.

**Guided practice:** Inspect a hypothetical outdoor bracket design and identify water traps, dissimilar-metal interfaces and coating damage risks.

**Independent work:** Compare two candidate materials over a defined service life, including mass, maintenance, repairability, recyclability and uncertainty in assumptions.

**Check:** Does a corrosion-resistant material eliminate all degradation risk?

**Self-check answer:** No. Local chemistry, stress, temperature, wear and design details can still cause failure.

**Study references:** NIST materials and measurement resources: https://www.nist.gov/; MatWeb material datasheets: https://www.matweb.com/. Data access and reuse conditions vary; confirm grade and environmental test conditions.

**Evidence:** A degradation-risk register and lifecycle comparison.

## Day 15: Materials data, testing and uncertainty

**Learning outcomes:** distinguish datasheet values from measured batch properties; interpret a stress-strain test; report uncertainty and provenance.

**Core study:** A datasheet value is not a guarantee for every product form or batch. Test method, specimen geometry, orientation, temperature, strain rate and standard edition affect results. Report sample size, calibration, uncertainty and whether values are typical, minimum guaranteed or measured.

**Worked example:** If five tensile specimens produce yield strengths 248, 252, 251, 249 and 250 MPa, the sample mean is 250 MPa. The small spread does not justify assuming all production parts have exactly 250 MPa yield strength; sampling and process variation remain.

**Guided practice:** Calculate mean, range and sample standard deviation for a small materials dataset; explain what each statistic does and does not tell you.

**Independent work:** Prepare a one-page materials-data evidence sheet recording supplier/grade, temper, standard, test condition, property range, source date and reuse status.

**Check:** Can a typical datasheet value be used as a guaranteed design minimum without checking?

**Self-check answer:** No. The material specification and applicable design standard must establish the allowable or guaranteed value.

**Study references:** MatWeb: https://www.matweb.com/; NIST: https://www.nist.gov/. MatWeb may require registration and has data licensing terms; NIST resources vary by dataset and publication.

**Evidence:** Reproducible statistical summary and traceable datasheet record.

---

# Unit 4 — Technical drawing, CAD and design verification

## Day 16: Engineering drawings, projections and datums

**Learning outcomes:** interpret orthographic views; select a datum reference frame; distinguish dimensions from tolerances; communicate design intent.

**Core study:** An engineering drawing must communicate geometry, units, material, finish, datums, tolerances and revision status. Orthographic views describe a three-dimensional part without perspective distortion. Datums establish a reference frame for inspection and manufacture. Avoid over-dimensioning and ambiguous chained dimensions.

**Worked example:** A rectangular plate has two holes positioned from a primary edge and a perpendicular secondary edge. Dimensioning each hole from the datum edges makes the inspection reference explicit; chaining the hole-to-hole distance can accumulate tolerance variation.

**Guided practice:** Convert a simple stepped block into front, top and side orthographic views. Mark hidden edges and centre lines.

**Independent work:** Produce a dimensioned drawing for a non-safety-critical mounting plate, including material, units, datums and a realistic tolerance scheme.

**Check:** Is a nominal dimension the same as an allowed tolerance range?

**Self-check answer:** No. The nominal is the target dimension; tolerance defines permitted variation.

**Study references:** MIT OpenCourseWare 2.007 Design and Manufacturing I: https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/; FreeCAD PartDesign documentation: https://wiki.freecad.org/PartDesign_Workbench. Free-to-read materials; verify current version and reuse notices.

**Evidence:** Orthographic drawing with datums, dimensions and revision.

## Day 17: Parametric CAD and feature-based modelling

**Learning outcomes:** build a parametric solid from constrained sketches; use a feature tree; explain design intent and dependency risks.

**Core study:** Parametric CAD stores relationships and constraints rather than only a static shape. A fully constrained sketch has no unintended degrees of freedom. Feature-based modelling creates geometry through ordered operations such as pads, pockets, fillets and patterns. A fragile feature tree can fail when upstream geometry changes.

**Worked example:** Create a 60×40 mm plate sketch, constrain its dimensions, pad it to 5 mm thickness, then create two hole circles constrained symmetrically about a centreline and pocket them through the plate. Save a native file and export a neutral format only after checking the model.

**Guided practice:** Modify plate width from 40 mm to 50 mm and observe whether hole positions preserve the intended symmetry.

**Independent work:** Model a simple bracket with a base, upright and two holes. Provide the feature tree, fully constrained sketches and an exported STEP file.

**Check:** Does a visually correct sketch have to be fully constrained?

**Self-check answer:** No. It may still contain unintended degrees of freedom and change unpredictably.

**Study references:** FreeCAD PartDesign Workbench: https://wiki.freecad.org/PartDesign_Workbench; FreeCAD PartDesign tutorial: https://wiki.freecad.org/PartDesign_tutorial/en. FreeCAD is open-source software; documentation reuse and software licensing should be checked separately.

**Evidence:** Native CAD file, feature-tree screenshots and a short design-intent explanation.

## Day 18: Assemblies, tolerances and design for manufacture

**Learning outcomes:** interpret clearance and interference fits; explain tolerance stack-up; select a manufacturing process based on geometry, material, volume and capability.

**Core study:** Manufacturing tolerances are constrained by process capability, inspection method and functional requirements. A clearance fit requires the hole's minimum size to exceed the shaft's maximum size; an interference fit has the opposite relationship. Tolerance stack-up accumulates variation across a dimension chain. Design for manufacture considers tool access, setup, material waste, assembly and inspection.

**Worked example:** A hole is specified as 10.10±0.05 mm and a shaft as 10.00±0.03 mm. The minimum hole is 10.05 mm and maximum shaft is 10.03 mm, leaving a minimum clearance of 0.02 mm. The maximum clearance is 0.18 mm.

**Guided practice:** Compare additive manufacturing, CNC machining and sheet-metal fabrication for a low-volume bracket. Identify one advantage and one constraint for each.

**Independent work:** Create a tolerance stack for a three-part assembly and identify which dimension most strongly controls final clearance.

**Check:** Does a nominally equal hole and shaft guarantee a sliding fit?

**Self-check answer:** No. Tolerances determine whether the actual parts have clearance or interference.

**Study references:** MIT OpenCourseWare 2.007 Design and Manufacturing I: https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/; FreeCAD documentation: https://wiki.freecad.org/. Free-to-read resources; manufacturing process capability must be checked locally.

**Evidence:** Tolerance analysis and a process-selection memo.

## Day 19: Finite-element analysis and verification discipline

**Learning outcomes:** explain the finite-element method at a conceptual level; define loads, constraints and mesh; perform a mesh-sensitivity check; distinguish verification from validation.

**Core study:** Finite-element analysis discretises a domain into elements and approximates a field solution. Results depend on geometry, material model, boundary conditions, contacts, mesh quality and solver settings. Verification asks whether the model is solved correctly; validation asks whether the model represents the physical system adequately. A colourful stress plot is not evidence by itself.

**Worked example:** A cantilever beam under a tip load has a known Euler–Bernoulli deflection estimate \(\delta=FL^3/(3EI)\). Compare a simple finite-element model with this analytic result. Refine the mesh and check whether the quantity of interest converges.

**Guided practice:** Identify over-constraint and under-constraint in a simple bracket model. Explain how each can distort results.

**Independent work:** Prepare a verification note for a simple beam or plate model, including element type, mesh size, boundary conditions, material properties, convergence evidence and comparison with an analytical estimate.

**Check:** Does mesh refinement fix incorrect boundary conditions?

**Self-check answer:** No. It may produce a more precise solution to the wrong model.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; MIT OpenCourseWare 2.086 Numerical Computation for Mechanical Engineers: https://ocw.mit.edu/courses/2-086-numerical-computation-for-mechanical-engineers-fall-2012/. Free-to-read course materials; verify item-level licence.

**Evidence:** A model-verification report with analytic comparison and mesh-sensitivity evidence.

## Day 20: Integrated engineering design review capstone

**Learning outcomes:** translate stakeholder needs into measurable requirements; select a material and process; justify structural calculations; present a traceable CAD and verification package.

**Core study:** A defensible engineering design is a chain of evidence from requirement to concept, analysis, material, drawing, manufacture and verification. A design review should identify unresolved risks, not hide them. State what has been calculated, simulated, measured or merely assumed.

**Capstone brief**

Design a non-safety-critical, low-load mounting bracket for a specified instrument enclosure. Work only to the supplied educational load case; do not manufacture or deploy the design as a real support without qualified review. Define mounting constraints, load direction, envelope, mass target, material candidates, manufacturing route and inspection plan.

**Required stages**
1. Write measurable requirements and distinguish must-have constraints from preferences.
2. Draw a free-body diagram and calculate support reactions.
3. Estimate nominal stress and deflection using a clearly stated ideal model.
4. Compare at least three candidate materials using sourced data and a decision matrix.
5. Build a parametric CAD model and dimensioned drawing.
6. Identify critical tolerances and a plausible manufacturing process.
7. Verify one analytical result with an independent calculation or simple FEA; include a mesh or sensitivity check if FEA is used.
8. Prepare a risk register, limitations statement and five-minute design review.

**Worked example:** For a simplified cantilever bracket of length L with a tip load F, the root bending moment is FL. For a rectangular section of width b and thickness h bending about the strong axis, \(I=bh^3/12\) and the ideal maximum bending stress is \(\sigma_{max}=Mc/I\), with c=h/2. This first estimate ignores stress concentrations, joints, fatigue and local buckling; it is not a certified design.

**Guided practice:** Review a sample bracket drawing and identify missing requirements, datums, material specification and verification evidence.

**Independent work:** Produce a complete design review pack for a different non-safety-critical component and defend one major trade-off.

**Check:** What makes a design review technically defensible?

**Self-check answer:** Traceable requirements, explicit assumptions, verified calculations, appropriate evidence, documented risks and honest limits on what has not been tested.

**Study references:** MIT OpenCourseWare 2.001 Mechanics & Materials I: https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/; MIT OpenCourseWare 2.007 Design and Manufacturing I: https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/; FreeCAD documentation: https://wiki.freecad.org/PartDesign_Workbench. Free-to-read resources; check item-level licence and local manufacturing capability.

**Evidence:** Requirements, calculation sheet, materials matrix, native CAD file, drawing, verification report, risk register and oral defence.

## Assessment rubric

| Criterion | Weight | Full-credit evidence |
|---|---:|---|
| Requirements and model assumptions | 15% | Measurable requirements, system boundary and explicit assumptions |
| Engineering calculations | 20% | Correct equilibrium, stress, deflection and units |
| Materials selection | 15% | Sourced data, transparent constraints and trade-off analysis |
| CAD and drawing quality | 15% | Parametric model, datums, dimensions and tolerances |
| Verification and uncertainty | 20% | Independent checks, sensitivity, limits and data provenance |
| Safety, communication and integrity | 15% | Risk register, clear review and no unsupported certification claim |

**Suggested mastery threshold:** 70%, with no zero in safety, engineering calculations or verification. Provide targeted remediation and reassessment; a submitted CAD file alone is not proof of design competence.

## References and access notes

1. MIT OpenCourseWare, [2.001 Mechanics & Materials I, Fall 2006](https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/). Free-to-read course materials covering statics, stress, deformation and materials mechanics. Verify each item's licence before reuse.
2. MIT OpenCourseWare, [2.086 Numerical Computation for Mechanical Engineers, Fall 2012](https://ocw.mit.edu/courses/2-086-numerical-computation-for-mechanical-engineers-fall-2012). Free-to-read materials on numerical modelling and computation; check item-level reuse notices.
3. MIT OpenCourseWare, [2.007 Design and Manufacturing I, Spring 2009](https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/). Free-to-read course materials for design and manufacturing context.
4. FreeCAD, [PartDesign Workbench documentation](https://wiki.freecad.org/PartDesign_Workbench) and [PartDesign tutorial](https://wiki.freecad.org/PartDesign_tutorial/en). FreeCAD is open-source software; check software and documentation licences separately.
5. MatWeb, [Online Materials Information Resource](https://www.matweb.com/). Searchable material-property database. Some access requires registration; datasheet reuse and redistribution are subject to MatWeb's terms. Confirm alloy, temper, product form, test method and condition before using values.
6. University of Cambridge, [DoITPoMS teaching and learning package](https://www.doitpoms.ac.uk/). Free-to-read materials-science learning resources; check item-level licence and attribution terms.

**Resource integrity:** The landing pages identify relevant institutions and tools, not a claim that every lecture covers every lesson. Instructors must assign exact lecture/section references and record access date and licence. A database property is not a design allowable unless its grade, condition and specification are appropriate.

## Faculty release checklist

- [ ] A qualified engineering lecturer checks all statics, stress, torsion, bending and buckling calculations.
- [ ] A materials reviewer verifies property data, grades, processing conditions and selection indices.
- [ ] A CAD/drawing reviewer checks constraints, datums, tolerances and neutral-file exchange.
- [ ] A second reviewer independently checks capstone calculations and the FEA verification example.
- [ ] Local safety rules and applicable engineering standards are identified before any practical manufacture or test.
- [ ] Accessibility review checks equations, diagrams, CAD alternatives and screen-reader descriptions.
- [ ] Resource links, exact assigned sections, data access conditions and licences are verified.
- [ ] No design is labelled certified, safe for deployment or professionally approved without competent formal review.
