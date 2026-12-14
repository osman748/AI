# Mathematics — Year 5: Complex Analysis, Transforms and Partial Differential Equations
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 5.  
**Status:** Nova-authored mathematical teaching draft; faculty verification of proofs, derivations and numerical examples is required.  
**Expected workload:** 90–120 minutes per day, including proof writing, derivations and computational exercises.  
**Prerequisites:** Year 4 abstract algebra, linear algebra, real analysis, differential equations and numerical methods.

## Mathematical standards

State domains, function spaces, regularity, contour orientation, transform conventions, boundary and initial conditions, and convergence assumptions. Distinguish local from global results, classical from weak solutions, and analytical proofs from numerical evidence. Every numerical result must include mesh/time-step details, tolerances, error norms and reproducible code.

## Daily teaching sequence

## Day 01: Complex numbers, analytic functions and limits

**Learning outcomes:** Work with complex limits and continuity; distinguish complex differentiability from real differentiability.

**Core study:** A complex function f(z)=u(x,y)+iv(x,y) is differentiable in the complex sense when the limit of its difference quotient exists independently of direction. Under suitable regularity, the Cauchy–Riemann equations u_x=v_y and u_y=−v_x are necessary and sufficient for analyticity. Complex differentiability is a stronger condition than differentiability as a map R²→R².

**Worked example:** For f(z)=z², expand (x+iy)² and verify the Cauchy–Riemann equations.

**Guided practice:** Test analyticity of supplied polynomial and conjugate functions.

**Independent work:** Explain why f(z)=conjugate(z) is continuous everywhere but not complex differentiable.

**Check:** Why is complex differentiability more restrictive than ordinary real differentiability?

**Self-check answer:** The complex difference quotient must have the same limit from every direction in the complex plane, imposing the Cauchy–Riemann structure.

**Study references:** MIT OCW 18.04 Complex Variables with Applications: https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/; OpenStax Calculus Volume 3: https://openstax.org/details/books/calculus-volume-3. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Complex differentiation is a limit in the complex plane, not a pair of unrelated partial derivatives. The Cauchy–Riemann equations are local conditions; analyticity requires differentiability on an open neighbourhood. Use the difference quotient to explain why directional agreement is essential, and distinguish a pointwise derivative from a holomorphic function. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For f(z)=z², write z+h, expand (z+h)²−z², divide by h and take h→0. Contrast with f(z)=|z|² at the origin, where the quotient depends on the direction of h. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use a symbolic algebra system only to check expansion; then reproduce the limit by hand. Plot domain restrictions and compare complex-plane directional approaches. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Do not infer analyticity from continuity or from one directional derivative. State whether a result is pointwise, local or valid on a domain. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 02: Cauchy–Riemann equations and harmonic functions

**Learning outcomes:** Apply the Cauchy–Riemann equations; construct harmonic conjugates; relate analytic functions to Laplace's equation.

**Core study:** If f=u+iv is analytic, its real and imaginary parts are harmonic under suitable smoothness: u_xx+u_yy=0 and v_xx+v_yy=0. A harmonic conjugate exists locally on simply connected domains under appropriate conditions. The equations constrain possible field potentials and support two-dimensional potential theory.

**Worked example:** For u=x²−y², solve for a harmonic conjugate v=2xy+C and recover f(z)=z² up to an imaginary constant.

**Guided practice:** Find a harmonic conjugate for a supplied harmonic polynomial.

**Independent work:** Model a two-dimensional potential field and state the domain assumptions required for a global conjugate.

**Check:** Why is a simply connected domain important when seeking a global harmonic conjugate?

**Self-check answer:** It removes topological obstructions from holes that can prevent a locally defined conjugate from being globally single-valued.

**Study references:** MIT OCW 18.04: https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/; OpenStax Calculus Volume 3: https://openstax.org/details/books/calculus-volume-3. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Derive the Cauchy–Riemann equations from the real and imaginary parts of the difference quotient, then examine the additional continuity conditions required for a sufficient test. Harmonicity follows from equality of mixed partial derivatives when the relevant second derivatives are continuous. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For u=x²−y² and v=2xy, calculate u_x, u_y, v_x and v_y; verify the equations and show Δu=0. Construct a harmonic conjugate locally and discuss its additive constant. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Create a grid of test points and evaluate residuals u_x−v_y and u_y+v_x numerically; compare numerical evidence with an analytic proof. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
The equations alone are not an unconditional global test; regularity and domain assumptions matter, and harmonic conjugates can be global only under suitable topological conditions. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 03: Contour integration and Cauchy's theorem

**Learning outcomes:** Parameterise contours; evaluate elementary complex line integrals; state conditions for Cauchy's theorem.

**Core study:** A contour integral integrates f(z)dz along an oriented path. If f is analytic on a simply connected domain containing a closed contour and its interior, Cauchy's theorem gives zero integral around the contour. Orientation, singularities and domain topology matter; analyticity only on the path is not sufficient.

**Worked example:** Parameterise the unit circle z=e^{it}; compute ∮ z dz and interpret the zero result.

**Guided practice:** Evaluate a polynomial contour integral by parameterisation and by an antiderivative where valid.

**Independent work:** Compare two paths between endpoints in an analytic domain and explain path independence.

**Check:** What condition prevents applying Cauchy's theorem across a singularity inside the contour?

**Self-check answer:** The theorem requires analyticity throughout the relevant domain, including the interior bounded by the contour.

**Study references:** MIT OCW 18.04: https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://dlmf.nist.gov/ — NIST Digital Library of Mathematical Functions — complex analysis and special-function identities. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
State the hypotheses of Cauchy's theorem and explain the role of holomorphicity on and inside a contour. Compare simply connected and multiply connected domains, and use deformation only when the intervening region contains no singularity. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Evaluate the integral of 1/(z−a) around a positively oriented circle enclosing a once; parameterise z=a+Re^{it} and show the integral equals 2πi. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use a complex plotting tool to visualise contour orientation and singularity location. Repeat with a contour that excludes a and explain why the result changes. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Check orientation, winding number, singularities inside the contour and whether the integrand is analytic on the required region. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 04: Cauchy's integral formula and derivatives

**Learning outcomes:** Use Cauchy's integral formula to evaluate contour integrals and derivatives; explain analytic rigidity.

**Core study:** For f analytic on and inside a positively oriented simple closed contour C, f(a)=(1/(2πi))∮ f(z)/(z−a) dz. Derivative formulas follow by differentiating the kernel. The formula implies strong regularity properties of analytic functions. Check whether the point lies inside the contour and whether analyticity assumptions hold.

**Worked example:** If C encloses a and f is analytic, ∮ f(z)/(z−a)² dz=2πi f′(a).

**Guided practice:** Evaluate a contour integral by identifying the enclosed point and required derivative.

**Independent work:** Explain how Cauchy's formula constrains the values of an analytic function inside a contour.

**Check:** Why does the location of a relative to the contour matter in Cauchy's integral formula?

**Self-check answer:** The formula applies to points enclosed by the contour; outside points require a different argument and do not satisfy the same evaluation.

**Study references:** MIT OCW 18.04: https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://dlmf.nist.gov/ — NIST DLMF — analytic identities and special-function references. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Use Cauchy's integral formula to derive values and derivatives of a holomorphic function from boundary data. Explain why the formula implies strong regularity and how higher derivatives introduce factorial and power terms. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For f(z)=1/(z−b) and a contour enclosing b, apply the derivative formula at an interior point a and compare with direct differentiation. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Solve a small set of contour-integral problems with different pole orders; verify each result by direct algebra when possible. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Do not confuse the point at which the function is evaluated with the singularity enclosed by the contour. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 05: Taylor and Laurent series; singularity classification

**Learning outcomes:** Expand analytic functions in power series; use Laurent series near isolated singularities; classify poles and essential singularities.

**Core study:** Taylor series represent analytic functions near ordinary points. Laurent series allow finitely many negative powers around isolated singularities. The principal part determines whether a singularity is removable, a pole or essential. The annulus of convergence is determined by nearest singularities; formal algebra alone does not establish convergence.

**Worked example:** Expand 1/(z−1) about z=0 for |z|<1 and identify the radius of convergence.

**Guided practice:** Classify singularities of rational and exponential functions using their local expansions.

**Independent work:** Explain why the Laurent series of e^(1/z) has an essential singularity at zero.

**Check:** What distinguishes a pole of order m from an essential singularity?

**Self-check answer:** A pole has a finite principal part with highest negative power z^(−m); an essential singularity has infinitely many negative-power terms.

**Study references:** MIT OCW 18.04; NIST Digital Library of Mathematical Functions: https://dlmf.nist.gov/. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://mathworld.wolfram.com/LaurentSeries.html — Wolfram MathWorld — Laurent series definitions and worked identities; verify derivations independently. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Compare Taylor series in analytic neighbourhoods with Laurent series on annuli. Classify removable singularities, poles and essential singularities using principal parts, boundedness and residue behaviour. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Expand 1/[z(z−1)] in two different annuli; show why the valid series changes when the region crosses a singularity. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use symbolic expansion to check coefficients, then justify the radius/annulus of convergence from singularity distances. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A formal power series is not valid everywhere; state the region of convergence and distinguish a pole's order from an essential singularity. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 06: Residue theorem and contour-based evaluation

**Learning outcomes:** Calculate residues at simple and higher-order poles; apply the residue theorem with contour conditions.

**Core study:** For isolated singularities inside a positively oriented contour, ∮f(z)dz=2πi times the sum of residues. Residues can be computed by limits, derivatives or series. Contour choice must justify decay on auxiliary arcs and avoid singularities on the path. Real improper integrals require convergence and indentation arguments.

**Worked example:** For f(z)=1/(z²+1), residues at z=i and z=−i are ±1/(2i); an upper-half-plane contour selects only the enclosed pole.

**Guided practice:** Calculate residues for a rational function with distinct and repeated poles.

**Independent work:** Use a semicircular contour for a convergent real integral and state why the arc contribution vanishes.

**Check:** Why must the contour's enclosed singularities be identified before applying the residue theorem?

**Self-check answer:** The integral depends on the residues of singularities inside the contour; omitted or boundary singularities invalidate the sum.

**Study references:** MIT OCW 18.04: https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/; NIST DLMF: https://dlmf.nist.gov/. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Derive the residue theorem as a sum of local singular contributions weighted by contour winding number. Connect residues to coefficients of (z−a)^{-1}, not merely to a memorised shortcut. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a pole of order two, use the derivative formula for the residue and compare with a Laurent expansion. Explain why a simple-pole limit formula does not apply unchanged. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Evaluate a real integral by selecting a contour only after checking decay on the arc and the placement of poles. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Check pole order, orientation, contour closure, branch cuts and vanishing-arc assumptions before applying the theorem. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 07: Conformal mappings and geometric interpretation

**Learning outcomes:** Explain angle preservation; map simple domains using Möbius and exponential functions; identify critical points and boundaries.

**Core study:** An analytic function with non-zero derivative is locally conformal: it preserves oriented angles at regular points. Möbius transformations map generalized circles to generalized circles; exponential maps strips to sectors or punctured regions depending on domain. Global injectivity is not automatic. Track boundaries and branch choices explicitly.

**Worked example:** The map w=(z−i)/(z+i) sends the upper half-plane to the unit disk; verify using the sign of Im z.

**Guided practice:** Map a half-plane or strip and trace its boundary under the transformation.

**Independent work:** Explain why a conformal map can fail to be globally one-to-one on a chosen domain.

**Check:** Why must the derivative be non-zero for local conformality?

**Self-check answer:** A zero derivative can collapse directions and fail to preserve angles locally.

**Study references:** MIT OCW 18.04: https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://mathworld.wolfram.com/ConformalMapping.html — Wolfram MathWorld — conformal mapping terminology and examples. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Relate conformal maps to local angle preservation where the derivative is nonzero. Analyse how Möbius transformations map lines and circles and how boundary conditions can be transformed. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Map the upper half-plane to the unit disk using a Möbius transformation; identify the image of selected boundary points and verify the inverse map. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use a plotting tool to map a grid and inspect local distortion near points where the derivative is small or zero. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Angle preservation is local and fails at critical points where f′=0; global injectivity is a separate property. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 08: Fourier series, orthogonality and convergence

**Learning outcomes:** Expand periodic functions in Fourier series; use orthogonality; distinguish pointwise, uniform and mean-square convergence.

**Core study:** Fourier series represent functions through orthogonal trigonometric modes. Coefficients depend on period and normalisation. Piecewise smooth functions converge to midpoint values at jump discontinuities under standard Dirichlet conditions; Gibbs oscillations persist near jumps. Mean-square convergence is not the same as pointwise convergence.

**Worked example:** For a 2π-periodic odd function, cosine coefficients and the constant term vanish; only sine terms remain.

**Guided practice:** Compute Fourier coefficients for a piecewise linear periodic function.

**Independent work:** Compare partial sums near a jump and explain Gibbs overshoot without claiming it disappears as modes increase.

**Check:** Why does a Fourier series converge to the midpoint at a jump under standard conditions?

**Self-check answer:** The symmetric limiting contributions from either side average the one-sided limits in the Fourier convergence theorem.

**Study references:** MIT OCW 18.03SC Differential Equations: https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/; NIST DLMF. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://ocw.mit.edu/search/?q=Fourier%20analysis — MIT OpenCourseWare — Fourier analysis lecture materials and problem sets. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Use orthogonality to derive Fourier coefficients and interpret partial sums as projections in an inner-product space. Distinguish pointwise, uniform and mean-square convergence. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Compute coefficients for a piecewise constant periodic function and predict the jump behaviour and Gibbs overshoot. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compare partial sums at several truncation levels and estimate mean-square error using Parseval's identity. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A Fourier series may converge to the midpoint at a jump; do not claim uniform convergence for discontinuous periodic functions. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 09: Fourier transforms, convolution and spectral interpretation

**Learning outcomes:** Use Fourier transforms and inverse transforms; explain convolution and frequency-domain filtering; state transform conventions.

**Core study:** Fourier transforms map signals between time/space and frequency domains. Conventions differ by factors of 2π and sign, so state them. Convolution in one domain becomes multiplication in the other. Spectral interpretation depends on windowing, sampling, finite observation and noise. Distributions such as the Dirac delta require generalised-function reasoning.

**Worked example:** A Gaussian transforms to a Gaussian under a consistent convention; its width relationship illustrates time-frequency concentration.

**Guided practice:** Transform a simple exponential or Gaussian using a stated convention.

**Independent work:** Analyse a finite sampled signal and identify leakage, aliasing and resolution limits.

**Check:** Why does multiplying a signal by a finite observation window affect its measured spectrum?

**Self-check answer:** Windowing convolves the true spectrum with the window spectrum, spreading energy and changing leakage patterns.

**Study references:** MIT OCW 18.03SC: https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/; NIST DLMF: https://dlmf.nist.gov/. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Derive the Fourier transform convention used, then connect convolution in time/space to multiplication in the transform domain. Explain how integrability and distributional extensions affect the theorem's scope. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Transform a Gaussian under a stated convention and verify the convolution theorem on two simple functions. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use numerical sampling to compare a signal and its spectrum; inspect windowing, aliasing and finite-record effects. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Always state transform normalisation, units, sampling assumptions and whether a result is classical or distributional. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 10: Laplace transforms and linear systems

**Learning outcomes:** Apply Laplace transforms to initial-value problems; interpret poles, transfer functions and stability for simple systems.

**Core study:** The Laplace transform converts derivatives into algebraic expressions while encoding initial conditions. Transfer functions describe linear time-invariant systems under zero initial conditions. Poles influence natural response and stability; region of convergence matters for bilateral transforms. Inverse transforms require correct partial fractions and causal interpretation.

**Worked example:** For y′+2y=1 with y(0)=0, transform to (s+2)Y(s)=1/s and invert to y(t)=½(1−e^(−2t)).

**Guided practice:** Solve a second-order initial-value problem using partial fractions.

**Independent work:** Interpret a transfer function's poles and explain how they relate to transient response.

**Check:** Why do initial conditions appear in the unilateral Laplace transform of a derivative?

**Self-check answer:** Integration by parts produces terms involving the initial value, allowing the transform to encode the initial-value problem.

**Study references:** MIT OCW 18.03SC: https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/; NIST DLMF: https://dlmf.nist.gov/. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Use the Laplace transform to convert linear differential equations into algebraic equations while retaining initial-condition terms. Relate poles to natural modes and stability for causal LTI systems. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Solve a first-order initial-value problem by transforming each term, applying initial data and performing partial fractions. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compare time-domain and transform-domain solutions; check initial value and long-time behaviour independently. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Check region of convergence and causality; algebraic pole locations alone do not describe every possible signal. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 11: PDE classification and well-posed problems

**Learning outcomes:** Classify second-order linear PDEs; explain boundary and initial conditions; apply Hadamard's well-posedness criteria.

**Core study:** For a second-order PDE in two variables, the discriminant classifies elliptic, parabolic or hyperbolic type under standard forms. Elliptic equations describe equilibrium constraints, parabolic equations diffusion and hyperbolic equations wave propagation. A well-posed problem requires existence, uniqueness and continuous dependence on data. Boundary conditions are part of the mathematical problem, not optional details.

**Worked example:** Classify u_xx+u_yy=0 as elliptic, u_t−κu_xx=0 as parabolic and u_tt−c²u_xx=0 as hyperbolic.

**Guided practice:** Classify supplied PDEs and identify the required data types.

**Independent work:** Explain how a physically meaningful equation can still define an ill-posed mathematical problem if data are insufficient.

**Check:** Why are boundary conditions essential to a PDE model?

**Self-check answer:** They select a solution from a family of possible solutions and encode physical constraints at the domain boundary.

**Study references:** MIT OCW 18.303 Linear Partial Differential Equations: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://ocw.mit.edu/search/?q=partial%20differential%20equations — MIT OpenCourseWare — PDE theory and boundary-value methods. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Classify second-order PDEs by the discriminant of the principal part and relate elliptic, parabolic and hyperbolic types to boundary/initial data. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Classify representative equations and identify whether the problem requires boundary conditions, initial conditions or both. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Create a problem statement that specifies domain, coefficients, data and solution regularity before attempting a method. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Classification is local when coefficients vary; existence, uniqueness and stability require separate hypotheses. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 12: Separation of variables and Sturm–Liouville theory

**Learning outcomes:** Separate PDEs into eigenvalue problems; derive orthogonality; interpret eigenfunction expansions.

**Core study:** Separation of variables assumes a product form and reduces certain linear PDEs to ordinary differential equations. Boundary conditions determine eigenvalues and eigenfunctions. Sturm–Liouville problems produce orthogonal eigenfunctions under a weight function when regularity conditions hold. The expansion's completeness depends on the function space and operator assumptions.

**Worked example:** For the heat equation on 0<x<L with zero endpoint temperatures, sine modes sin(nπx/L) satisfy the boundary conditions.

**Guided practice:** Solve a one-dimensional eigenvalue problem with Dirichlet conditions.

**Independent work:** Explain why changing a boundary condition changes the eigenvalues and long-term modes.

**Check:** Why are eigenfunctions orthogonal in a regular self-adjoint Sturm–Liouville problem?

**Self-check answer:** Self-adjointness and the eigenvalue equations imply orthogonality for distinct eigenvalues under the associated weighted inner product.

**Study references:** MIT OCW 18.303: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://ocw.mit.edu/search/?q=Sturm-Liouville — MIT OpenCourseWare — eigenfunction methods and Sturm–Liouville material. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Separate variables only after testing whether the domain and boundary conditions support a product basis. Connect Sturm–Liouville eigenfunctions to orthogonality and completeness. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Solve a one-dimensional boundary-value problem and derive eigenvalues from homogeneous boundary conditions. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compute the first few eigenmodes and reconstruct a truncated solution; compare boundary residuals as modes increase. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Do not assume every boundary-value problem admits a simple separated solution; justify the eigenbasis and convergence. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 13: Heat equation, diffusion and maximum principles

**Learning outcomes:** Solve simple heat-equation problems; interpret diffusion length and smoothing; apply maximum-principle intuition.

**Core study:** The heat equation u_t=κu_xx models diffusion under homogeneous assumptions. Separation of variables gives decaying modes; higher spatial frequencies decay faster. The maximum principle constrains interior extrema for suitable parabolic problems. Real diffusion may be nonlinear, anisotropic or coupled to reactions and moving boundaries.

**Worked example:** A Fourier mode with wavenumber k decays as e^(−κk²t); doubling k quadruples the decay rate exponent.

**Guided practice:** Calculate modal decay for two spatial frequencies.

**Independent work:** Compare the heat equation with a reaction-diffusion equation and identify the new modelling term.

**Check:** Why do short-wavelength temperature variations decay faster in the simple heat equation?

**Self-check answer:** The decay rate is proportional to k², so higher spatial frequencies are damped more rapidly.

**Study references:** MIT OCW 18.303: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/; NIST DLMF: https://dlmf.nist.gov/. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Derive the heat equation from conservation of energy and Fourier's law, then interpret diffusivity and the smoothing of initial data. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a finite rod with fixed ends, expand initial temperature in sine modes and calculate the decay rate of the first mode. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Simulate a one-dimensional diffusion model with explicit and implicit schemes; compare stability, time-step constraints and conservation. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
The maximum principle constrains interior extrema under suitable conditions; numerical overshoot can signal discretisation error. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 14: Wave equation, characteristics and energy

**Learning outcomes:** Solve one-dimensional wave problems; use characteristics; interpret propagation speed and energy conservation.

**Core study:** The wave equation u_tt=c²u_xx describes ideal nondispersive propagation at speed c. D'Alembert's formula decomposes solutions into left- and right-moving waves. Boundary conditions create standing modes. Energy estimates express conservation in ideal systems; damping, dispersion and nonlinearities modify the behaviour.

**Worked example:** A string fixed at both ends has natural frequencies f_n=nc/(2L) under uniform tension and linear-density assumptions.

**Guided practice:** Solve a string-mode problem and identify nodes and antinodes.

**Independent work:** Compare ideal wave propagation with a dispersive medium and explain how a pulse changes shape.

**Check:** Why do fixed-end boundary conditions produce discrete normal modes?

**Self-check answer:** Only wavelengths compatible with zero displacement at both ends satisfy the boundary conditions, quantising the allowed modes.

**Study references:** MIT OCW 18.303: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://ocw.mit.edu/search/?q=wave%20equation — MIT OpenCourseWare — wave equations and mathematical methods. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Derive the wave equation from force balance and identify propagation speed, characteristics and energy conservation. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Use d'Alembert's solution on an infinite line and compare it with a finite-string eigenfunction solution. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Simulate wave propagation and inspect numerical dispersion and artificial damping under different mesh/time-step choices. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A numerical method can distort wave speed even when the solution appears smooth; assess phase error and stability. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 15: Laplace equation, potential theory and boundary-value methods

**Learning outcomes:** Solve simple Laplace boundary-value problems; use harmonic functions and uniqueness; connect to physical potentials.

**Core study:** Laplace's equation ∇²u=0 describes source-free equilibrium potentials in suitable regions. Harmonic functions satisfy mean-value properties and maximum principles. Boundary conditions determine solutions; uniqueness theorems depend on domain and boundary regularity. Complex analytic functions provide tools for two-dimensional harmonic potentials.

**Worked example:** For a rectangle with prescribed boundary temperatures, separation of variables builds a double series satisfying the boundary data.

**Guided practice:** Solve a simple rectangular Laplace problem using separation of variables.

**Independent work:** Explain how a uniqueness theorem supports numerical verification of a computed solution.

**Check:** Why is uniqueness useful when validating a numerical PDE solution?

**Self-check answer:** If the problem is well-posed and a candidate satisfies the PDE and boundary data, uniqueness means no other solution can differ under the theorem's assumptions.

**Study references:** MIT OCW 18.303: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/; OpenStax Calculus Volume 3: https://openstax.org/details/books/calculus-volume-3. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Connect Laplace's equation to steady-state diffusion and electrostatic potential. Use maximum principles, harmonic functions and boundary-value uniqueness. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Solve a rectangular-domain problem by separation of variables and explain how boundary data determine coefficients. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Plot equipotential contours and verify that gradients are orthogonal to level sets; compare with a finite-difference approximation. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Boundary conditions must be compatible at corners and interpreted on the actual domain; singular boundary data need special care. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 16: Green's functions, integral transforms and forced PDEs

**Learning outcomes:** Explain Green's functions; solve selected forced linear problems; distinguish fundamental solutions from boundary-adapted Green's functions.

**Core study:** A Green's function represents the response of a linear operator to a point source. The solution is assembled by integrating the Green's function against the forcing and adding homogeneous contributions. Boundary conditions determine the appropriate Green's function. Distributional sources require careful interpretation; singular kernels may need regularisation or weak formulations.

**Worked example:** For a linear ODE operator, a Green's function converts a forcing term into an integral representation of the solution.

**Guided practice:** Construct or use a Green's function for a simple boundary-value problem with supplied kernel.

**Independent work:** Compare a free-space fundamental solution with a boundary-adapted Green's function and explain why they differ.

**Check:** Why must a Green's function satisfy the same boundary conditions as the original problem?

**Self-check answer:** The boundary conditions are part of the operator problem; an incompatible kernel would not produce a solution satisfying the physical or mathematical constraints.

**Study references:** MIT OCW 18.303: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/; NIST DLMF: https://dlmf.nist.gov/. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Construct Green's functions as responses to point sources and use superposition to solve forced linear PDEs. Distinguish fundamental solutions from domain-specific Green's functions. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a one-dimensional boundary-value operator, derive a Green's function by matching homogeneous solutions and enforcing the derivative jump. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compare an integral representation with a direct numerical solution for a simple forcing function. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
The Green's function depends on the operator, domain and boundary conditions; it is not a universal kernel. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 17: Finite-difference and finite-element foundations

**Learning outcomes:** Discretise PDEs; derive basic finite differences; explain weak forms, meshes and convergence requirements.

**Core study:** Finite differences approximate derivatives on grids; finite elements approximate solutions in function spaces using basis functions and weak formulations. Consistency, stability and convergence are distinct. Mesh refinement does not guarantee accuracy if the method is unstable, boundary conditions are wrong or the solution lacks regularity. Error estimates depend on norms and assumptions.

**Worked example:** A centred second difference approximates u_xx with O(h²) truncation error for sufficiently smooth u.

**Guided practice:** Derive a one-dimensional finite-difference stencil and apply it to a boundary-value problem.

**Independent work:** Compare grid refinement and residual error; explain why a small residual alone does not guarantee small solution error.

**Check:** Why are consistency and stability both needed for convergence in many numerical schemes?

**Self-check answer:** A consistent scheme approximates the equation, while stability controls error growth; neither alone guarantees convergence.

**Study references:** FEniCS documentation: https://fenicsproject.org/; MIT OCW 18.303. Verify exact lecture coverage, edition and reuse licence.

- Additional study reference: https://ocw.mit.edu/search/?q=finite%20element%20methods — MIT OpenCourseWare — computational science and numerical PDE materials. Check the exact item and access terms before assigning it.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Derive finite-difference stencils from Taylor expansions and formulate a weak form before introducing finite elements. Explain consistency, stability and convergence as distinct properties. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Derive the central second-derivative stencil and estimate its truncation error; compare with a piecewise-linear finite-element weak form. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Implement a one-dimensional boundary-value problem on successively refined meshes and tabulate error versus mesh size. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Mesh refinement alone does not guarantee convergence; verify assembly, boundary conditions, quadrature and conditioning. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 18: Numerical stability, spectral methods and error analysis

**Learning outcomes:** Assess stability and convergence of numerical PDE methods; interpret CFL restrictions; compare spectral and local methods.

**Core study:** Explicit time-stepping schemes can require a Courant–Friedrichs–Lewy restriction linking time step, grid spacing and wave speed. Implicit schemes may improve stability but require solving systems. Spectral methods can converge rapidly for smooth solutions but may struggle with discontinuities and complex geometries. Report discretisation, round-off, solver tolerance and model errors separately.

**Worked example:** For a simple explicit one-dimensional wave scheme, a common stability condition is cΔt/Δx≤1 under the standard uniform-grid formulation.

**Guided practice:** Check a supplied time-step and mesh against the stated CFL condition.

**Independent work:** Compare finite-difference and spectral approximations for a smooth and a discontinuous function.

**Check:** Does an unconditionally stable implicit method guarantee an accurate solution?

**Self-check answer:** No. Stability prevents certain error growth but does not remove discretisation, solver, model or boundary-condition errors.

**Study references:** FEniCS: https://fenicsproject.org/; MIT OCW 18.303: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/; NIST DLMF: https://dlmf.nist.gov/. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.
**Extended lecture and derivation:**
Use von Neumann analysis for simple constant-coefficient schemes and distinguish absolute stability from accuracy. Explain spectral convergence for sufficiently smooth periodic functions. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Derive the amplification factor for an explicit heat-equation scheme and identify its time-step restriction. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Run a refinement study and estimate observed order from log(error) versus log(mesh spacing); document solver tolerances. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A stable method may still be inaccurate; report discretisation, round-off, conditioning and model errors separately. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 19: Inverse problems, regularisation and mathematical modelling

**Learning outcomes:** Distinguish forward and inverse problems; explain ill-posedness; compare regularisation approaches and assess identifiability.

**Core study:** A forward problem predicts observations from a model and parameters; an inverse problem infers hidden parameters, sources or structure from observations. Inverse problems may be ill-posed: solutions may not exist, may not be unique or may be unstable to small data changes. Regularisation adds structure or prior information, such as Tikhonov penalties, sparsity or smoothness. Parameter choice and model discrepancy must be disclosed; regularisation does not create information absent from the data.

**Worked example:** Estimate a smooth function from noisy linear measurements by minimising ||Ax−b||²+λ||Lx||². The parameter λ balances fit and regularity; too large oversmooths, too small amplifies noise.

**Guided practice:** Compare unregularised and regularised solutions for a small ill-conditioned matrix and inspect singular values.

**Independent work:** Prepare an inverse-problem note specifying data, unknowns, identifiability, regulariser, parameter-selection method and sensitivity.

**Check:** Does regularisation guarantee that an inferred solution is the true physical state?

**Self-check answer:** No. It stabilises an underdetermined or noisy inference using assumptions or prior structure; results remain conditional on data quality and modelling choices.

**Study references:** NIST Digital Library of Mathematical Functions: https://dlmf.nist.gov/; SIAM inverse problems resources: https://www.siam.org/; FEniCS documentation: https://fenicsproject.org/. Record the exact standard edition/version and clause, or the exact chapter, dataset, DOI or accession and access date used; verify permitted reuse.

**Evidence:** Submit a small numerical comparison, a sensitivity plot and a statement of what the data cannot identify.
**Extended lecture and derivation:**
Formulate inverse problems as estimation from incomplete/noisy observations and explain ill-posedness, identifiability and regularisation bias. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Compare least-squares and Tikhonov solutions for an ill-conditioned matrix; inspect how the regularisation parameter changes residual and solution norm. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use synthetic data with known ground truth; evaluate reconstruction error and sensitivity to noise rather than selecting a parameter by appearance. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Regularisation stabilises a problem by adding assumptions; it does not create information absent from the observations. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 20: Integrated complex analysis and PDE modelling investigation

**Learning outcomes:** Integrate complex analysis, transforms and PDE methods; produce a mathematically justified and reproducible solution.

**Core study:** A mathematical modelling report defines the domain, operator, boundary/initial conditions, function space and solution concept. Analytical methods reveal structure; numerical methods approximate cases where closed forms are unavailable. Validation compares independent methods or known limiting cases. A numerical plot is evidence of a computation, not a proof of existence, uniqueness or convergence.

**Worked example:** Solve a two-dimensional potential or diffusion problem analytically in a simple geometry, then compare a numerical discretisation against the exact solution.

**Guided practice:** Prepare a derivation and a numerical validation plan with mesh refinement and error norms.

**Independent work:** Submit a 2,000-word report with theorem/derivation, code, convergence evidence, assumptions and a five-minute defence.

**Check:** What makes a complex-analysis/PDE investigation mathematically defensible?

**Self-check answer:** It states the function space and domain, justifies theorems and boundary data, documents the numerical method and error, and distinguishes proof from computational evidence.

**Study references:** MIT OCW 18.04: https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/; MIT OCW 18.303: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/; FEniCS documentation: https://fenicsproject.org/; NIST DLMF: https://dlmf.nist.gov/. Verify exact lecture coverage, edition and reuse licence.

**Evidence:** Submit a proof, derivation or computational result with assumptions, notation and limitations.


**Extended lecture and derivation:**
Integrate a complex-analytic or PDE model from question formulation through analytic derivation, numerical solution and interpretation. Define what is verified mathematically and what is only supported computationally. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Compare a closed-form benchmark with a discretised solution and calculate convergence/error indicators before interpreting the model output. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Prepare a reproducible notebook with equations, boundary conditions, units, source data, code version and sensitivity analysis. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A convincing plot is not validation. State assumptions, benchmark evidence, error bounds or empirical checks, and remaining uncertainty. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Integrated capstone

Choose a complex-analysis or PDE problem with a clearly defined domain, operator, data and boundary conditions. Develop an analytical solution where possible, implement an independent numerical method, compare the results using stated norms, conduct a refinement or convergence study, and document assumptions, software, tolerances and failure modes. Include a 2,000-word report and oral defence.

## Assessment rubric

| Criterion | Weight | Evidence |
|---|---:|---|
| Complex analysis | 20% | Analyticity, contour methods, series and residues |
| Transform methods | 20% | Fourier/Laplace conventions and applications |
| PDE theory | 25% | Classification, boundary-value reasoning and analytical solutions |
| Numerical analysis | 20% | Stability, convergence, error and reproducibility |
| Mathematical communication | 15% | Proof structure, notation and defensible limitations |

## Faculty release checklist

- Complex-analysis faculty verify Cauchy theory, residues and conformal mapping examples.
- PDE faculty verify classification, boundary conditions, eigenfunction and Green's-function claims.
- Numerical-analysis faculty verify discretisation, stability, convergence and error statements.
- Check that all computational tasks use free tools and accessible alternatives.
- Review proof difficulty, prerequisites, source coverage and accessibility.

## References and access notes

MIT OpenCourseWare 18.04 and 18.303 provide advanced course materials; MIT 18.03SC supports differential-equation prerequisites. NIST DLMF provides reference material for special functions and transforms. FEniCS provides an open-source finite-element ecosystem, but learners should use versioned tutorials and verify computational assumptions. Free-to-read materials may have item-specific reuse conditions.
