# Mathematical Sciences Foundations: A 20-Day Guided Programme

**Open resources:** [Nova's curated open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


This programme develops the quantitative reasoning used across computing, natural sciences, engineering, economics and social research. It is a first-year foundation pathway, not a substitute for the learner's later specialist mathematics sequence. Every day includes instruction, a worked calculation, guided and independent work, a knowledge check, evidence and topic-specific references. Use a calculator only after writing down the mathematical model and expected direction of the result.

## Day 1: Mathematical language, sets and statements

**Learning outcomes.** Distinguish a mathematical object from a statement about it; use set notation; translate plain-language conditions into symbols; identify assumptions and counterexamples.

**Instruction.** Mathematics compresses precise relationships into a shared language. A set is a collection of distinct objects. Membership is written x ∈ A; non-membership is x ∉ A. The subset relation A ⊆ B means every element of A is also in B. The empty set ∅ has no elements. A proposition is a statement that is either true or false under a stated interpretation. A variable is a placeholder whose permitted values form a domain. A definition fixes meaning; a theorem is a claim supported by proof. Do not treat an example as proof of a universal statement: examples can reveal patterns, but one counterexample can refute a universal claim.

**Worked example.** Let U = {1,2,3,4,5,6}, A = {2,4,6} and B = {1,2,3}. Then A ∩ B = {2}, A ∪ B = {1,2,3,4,6}, and A \ B = {4,6}. Since 2 ∈ A and 2 ∈ B, the intersection is non-empty. A is not a subset of B because 4 ∈ A but 4 ∉ B.

**Guided practice.** Translate “every enrolled learner has an account” into a quantified statement over the set of learners. Then write its negation carefully: a single enrolled learner without an account is enough to make the universal claim false.

**Independent practice.** Define the domain and sets for a campus library containing books, borrowers and overdue loans. Write three propositions, identify their truth conditions and provide one counterexample to an intentionally false universal claim.

**Knowledge check.** Explain why the empty set is a subset of every set. State the difference between A ∈ B and A ⊆ B. Give a counterexample to “all prime numbers are odd.”

**Mastery evidence.** Submit a one-page notation sheet, the library model, three quantified statements and their negations, and a short explanation of one counterexample. Marks reward correct domains and precise symbols, not notation alone.

**References**
1. OpenStax, *Contemporary Mathematics*, sections on sets and logic: https://openstax.org/details/books/contemporary-mathematics (free-to-read textbook; check the edition's licence before reuse)
2. MIT OpenCourseWare, *Mathematics for Computer Science*, logic and sets: https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/ (free course materials; individual item reuse terms vary).

**Further practice:** Translate a word statement into a quantified proposition, then write its negation without changing the logical scope. Compare a universal statement with an existential counterexample and explain why definitions must be fixed before a proof begins.

**Evidence:** Submit the proposition, its negation, a truth-condition table and a short proof or counterexample.

**Instructor extension:** Ask learners to prove the statement in two different ways and compare the dependency of each argument on the definitions. Require a peer to identify any hidden quantifier or unsupported inference. The final write-up should state why the result applies to every object in the domain rather than only to the examples considered.

**Review note:** Record the exact domain and quantifiers in the final proof. If a counterexample is used, explain why it satisfies every hypothesis and violates the proposed conclusion.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 2: Algebraic expressions, equations and inequalities

**Learning outcomes.** Simplify expressions using equality-preserving operations; solve linear equations and inequalities; distinguish an expression from an equation; verify solutions by substitution.

**Instruction.** An expression combines numbers, variables and operations but does not assert equality. An equation states that two expressions have the same value. Solving means finding all domain values that make the equation true. The balance principle permits adding or subtracting the same quantity on both sides and multiplying or dividing both sides by the same non-zero quantity. Inequalities behave similarly, except multiplication or division by a negative number reverses the inequality sign. Record domain restrictions before cancelling factors or dividing.

**Worked example.** Solve 3(2x − 1) = 5x + 7. Expand to obtain 6x − 3 = 5x + 7. Subtract 5x from both sides: x − 3 = 7. Add 3: x = 10. Check: left side = 3(20 − 1) = 57; right side = 50 + 7 = 57. For −2x + 4 > 10, subtract 4 to get −2x > 6; divide by −2 and reverse the sign: x < −3.

**Guided practice.** Solve 4(x − 2) = 2x + 6. At each step name the operation applied to both sides. Substitute the result into the original equation rather than a transformed line.

**Independent practice.** Model a mobile-data plan with a fixed fee plus a per-gigabyte charge. Derive the inequality for when Plan A is cheaper than Plan B, state units and interpret the solution interval. Include one case where the plans cost the same.

**Knowledge check.** Why is division by zero prohibited? Why does an inequality reverse when divided by a negative number? How can substitution expose an algebraic error?

**Mastery evidence.** Submit a worked solution set containing one linear equation, one inequality, one word problem and a verification table. Include a sentence identifying the domain of each variable.

**References**
1. OpenStax, *College Algebra 2e*, sections on linear equations and inequalities: https://openstax.org/details/books/college-algebra-2e (free-to-read; verify licence on the book page)
2. OpenStax, *Elementary Algebra 2e*, equations and inequalities: https://openstax.org/details/books/elementary-algebra-2e (free-to-read; check attribution and adaptation requirements before reuse).

**Further practice:** Solve an equation and inequality involving fractions, then verify the result in the original domain. Identify values excluded by a denominator and explain why algebraic manipulation can introduce extraneous solutions.

**Evidence:** Submit the domain restrictions, algebraic solution and verification in the original equation.

**Instructor extension:** Ask learners to solve the same equation by expansion and factorisation, then check whether both methods preserve the original domain. Include one deliberately introduced extraneous root and require a clear explanation of how it arose.

**Review note:** Keep domain restrictions with the final solution and verify any transformed equation in the original statement.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 3: Functions, domain, range and composition

**Learning outcomes.** Define a function as a mapping; determine domain and range; evaluate and compose functions; explain why a relation may fail the function rule.

**Instruction.** A function assigns exactly one output to each permitted input. The domain is the set of allowed inputs; the range is the set of outputs actually produced. A formula alone does not define the full function unless its domain is stated. For f(x) = 1/(x − 2), x = 2 is excluded. For f(x) = √(x − 1) over the real numbers, x must be at least 1. Composition f(g(x)) means evaluate g first and feed its output into f. Function notation is a rule, not multiplication: f(x) is not generally f times x.

**Worked example.** Let f(x) = 2x + 3 and g(x) = x². Then f(g(x)) = 2x² + 3, while g(f(x)) = (2x + 3)² = 4x² + 12x + 9. At x = 1 the outputs are 5 and 25, so composition order matters.

**Guided practice.** For h(x) = √(9 − x), find the real domain by requiring 9 − x ≥ 0. Evaluate h(5), then explain why h(10) is not real-valued under this definition.

**Independent practice.** Model the temperature conversion C(F) = (5/9)(F − 32). State the physical input domain, calculate values for freezing and boiling points, and explain why an algebraically permitted input might not be meaningful in a particular application.

**Knowledge check.** Give a relation that is not a function. State the domain of 1/(x + 4). Explain the difference between f(g(x)) and g(f(x)).

**Mastery evidence.** Submit three function definitions with explicit domains, a mapping diagram, two compositions and one context-based model with units and limitations.

**References**
1. OpenStax, *Precalculus 2e*, functions and function notation: https://openstax.org/details/books/precalculus-2e (free-to-read; confirm the current book licence)
2. MIT OpenCourseWare, *Single Variable Calculus*, functions and graphs: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ (free course materials; item-level reuse conditions apply).

**Further practice:** Compose two functions and determine the domain on which the composition is defined. Compare an inverse function with a reciprocal and use a graph to test one-to-one behaviour.

**Evidence:** Submit the composition, domain analysis, inverse test and graph annotation.

**Instructor extension:** Compare a function and its inverse using a reflection across y=x. Ask learners to state the domain and range restrictions and explain why a non-injective function may need a restricted domain before an inverse exists.

**Review note:** State the domain and range of both functions and explain why the inverse is defined on the appropriate restricted set.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 4: Linear models, slope and systems

**Learning outcomes.** Interpret slope and intercept; fit a linear model from two points; solve two-variable linear systems; assess whether a linear model is appropriate.

**Instruction.** A linear model y = mx + b has constant rate of change m and initial value b. Slope is change in output divided by change in input, so units matter. A system of two linear equations represents two constraints. Its solution is an ordered pair satisfying both. Intersecting lines have one solution; parallel distinct lines have none; coincident lines have infinitely many. A model is not automatically valid outside the observed range.

**Worked example.** A taxi fare is 8 currency units plus 3 per kilometre. The model is C(d) = 8 + 3d. At 5 km the fare is 23. A second company charges 5 + 4d. Equating costs gives 8 + 3d = 5 + 4d, hence d = 3 km; both cost 17 at that distance.

**Guided practice.** Solve 2x + y = 11 and x − y = 1 by adding the equations. Check the ordered pair in both originals and interpret each variable.

**Independent practice.** Collect or construct a small data set with a measurable rate (for example, distance versus time at approximately constant speed). Plot the points, estimate a line, compute residuals and explain where constant-rate assumptions fail.

**Knowledge check.** What are the units of slope? What does a negative intercept mean in context? Why is extrapolation risky?

**Mastery evidence.** Submit a graph with labelled axes and units, two fitted linear models, a solved system and a residual explanation.

**References**
1. OpenStax, *College Algebra 2e*, linear functions and systems: https://openstax.org/details/books/college-algebra-2e (free-to-read; licence terms are edition-specific)
2. MIT OpenCourseWare, *Linear Algebra*, systems of equations: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ (free course materials; check individual item terms).

**Further practice:** Solve a two-variable system graphically and algebraically, then interpret the intersection in a real context. Explain how parallel, coincident and intersecting lines correspond to the number of solutions.

**Evidence:** Submit both solution methods and an interpretation of the intersection or absence of intersection.

**Instructor extension:** Ask learners to compare algebraic and graphical solutions under a small change in one coefficient. Discuss sensitivity of the intersection and explain how measurement or rounding error affects the contextual interpretation.

**Review note:** Include units and interpret the intersection in the original context rather than reporting coordinates without meaning.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 5: Quadratic and polynomial models

**Learning outcomes.** Recognise polynomial structure; factor simple quadratics; connect roots, intercepts and graph shape; use a quadratic model with stated assumptions.

**Instruction.** A polynomial is a finite sum of powers of a variable with non-negative integer exponents and constant coefficients. A quadratic has degree two and can be written ax² + bx + c, with a ≠ 0. Its graph is a parabola. Roots are inputs for which the output is zero; the y-intercept is c. Factoring exposes roots when factors are available. Completing the square reveals the vertex and is useful when factoring is difficult. A negative leading coefficient opens the parabola downward.

**Worked example.** Solve x² − 5x + 6 = 0. Find two numbers whose product is 6 and sum is −5: −2 and −3. Thus (x − 2)(x − 3) = 0, so x = 2 or x = 3. The graph crosses the x-axis at those roots and has y-intercept 6.

**Guided practice.** For y = −2x² + 8x + 3, identify the leading coefficient and intercept. Find the vertex using x = −b/(2a), then calculate its y-coordinate.

**Independent practice.** Model the height of an object under ideal vertical motion with a quadratic function. Identify the physically meaningful time interval, calculate the maximum height and explain which assumptions (constant gravitational acceleration, negligible drag) limit the model.

**Knowledge check.** Why can a quadratic have zero, one or two real roots? What does the sign of a tell you? Why might a negative time root be mathematically valid but physically irrelevant?

**Mastery evidence.** Submit a factorisation, a vertex calculation, a labelled graph and a contextual model with its valid interval.

**References**
1. OpenStax, *College Algebra 2e*, quadratic functions and equations: https://openstax.org/details/books/college-algebra-2e (free-to-read; verify licence before reproducing)
2. OpenStax, *Precalculus 2e*, polynomial and rational functions: https://openstax.org/details/books/precalculus-2e (free-to-read; check edition and licence details).

**Further practice:** Factor a polynomial, identify its roots and compare the algebraic multiplicity with the graph's behaviour near each root. Use a sign chart to determine intervals where the polynomial is positive or negative.

**Evidence:** Submit the factorisation, roots, multiplicities and sign chart.

**Instructor extension:** Require learners to use a sign chart and multiplicity to explain whether the graph crosses or touches the axis at each root. Include a polynomial with a repeated factor and compare the graph with its factorisation.

**Review note:** Use multiplicity and sign changes to explain the graph at each root, and check the factorisation by expansion.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 6: Exponential and logarithmic functions

**Learning outcomes.** Distinguish linear from exponential change; use exponent laws; interpret logarithms as inverse operations; solve simple growth and decay models.

**Instruction.** Exponential models have the form A(t) = A₀bᵗ or A(t) = A₀eᵏᵗ. Equal time intervals multiply the quantity by a constant factor; this differs from adding a fixed amount as in linear growth. A logarithm answers the question “to what power must the base be raised?” Thus log_b(x) = y exactly when bʸ = x, with b positive and not equal to one and x positive. Logarithm laws follow from exponent laws, but they do not permit splitting addition: log(x + y) is not log x + log y.

**Worked example.** A savings balance grows by 5% per year from 1,000. After 3 years, A = 1000(1.05)³ ≈ 1,157.63. To solve 1000(1.05)ᵗ = 1200, divide by 1000 and take natural logarithms: t = ln(1.2)/ln(1.05) ≈ 3.74 years.

**Guided practice.** Compare an account gaining 50 units each year with one growing 5% each year from 1,000. Calculate both after four years and explain which model has a constant difference and which has a constant ratio.

**Independent practice.** Model bacterial growth or radioactive decay with a supplied growth/decay rate. State the units of k, calculate a doubling or half-life, and discuss why the model cannot continue indefinitely for a finite resource.

**Knowledge check.** What does a logarithm measure? Why must the logarithm argument be positive? Which model represents a constant percentage rate?

**Mastery evidence.** Submit a graph comparing linear and exponential models, one solved logarithmic equation, a doubling/half-life calculation and a limitations paragraph.

**References**
1. OpenStax, *Precalculus 2e*, exponential and logarithmic functions: https://openstax.org/details/books/precalculus-2e (free-to-read; check current licence)
2. OpenStax, *College Algebra 2e*, exponential and logarithmic equations: https://openstax.org/details/books/college-algebra-2e (free-to-read; verify chapter and licence before reuse).

**Further practice:** Solve an exponential growth or decay problem and compare linear, exponential and logarithmic scales. Explain how a change in base affects the graph but not the underlying relationship.

**Evidence:** Submit the growth/decay model, parameter estimates and graph comparison.

**Instructor extension:** Ask learners to linearise an exponential relationship with logarithms and explain when that transformation is useful. Compare the transformed model's residuals with the original-scale residuals and discuss interpretation of the fitted slope.

**Review note:** Preserve the base of the logarithm and explain the scale used in the transformed model.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 7: Trigonometry and periodic phenomena

**Learning outcomes.** Relate angles to the unit circle; use sine, cosine and tangent; convert degrees and radians; interpret periodic models.

**Instruction.** Radians measure angle by arc length divided by radius. A full turn is 2π radians or 360 degrees. On the unit circle, cosine is the x-coordinate and sine the y-coordinate. Tangent is sin θ / cos θ where cosine is non-zero. Sine and cosine repeat every 2π radians. In y = A sin(Bx + C) + D, amplitude is |A|, period is 2π/|B|, phase shift is −C/B and vertical shift is D. The variables must be interpreted in the model's units.

**Worked example.** A point moves around a circle of radius 5 at angular speed 2 radians per second. Its vertical coordinate can be modelled by y(t) = 5 sin(2t). Its amplitude is 5 and period is 2π/2 = π seconds. At t = π/4, y = 5 sin(π/2) = 5.

**Guided practice.** Convert 150 degrees to radians: 150 × π/180 = 5π/6. Use the unit circle to state sine and cosine signs in the second quadrant.

**Independent practice.** Fit a sinusoidal model to daylight hours or a measured oscillation. Estimate amplitude, period and midline from the data, then explain measurement uncertainty and why a periodic model may only approximate the phenomenon.

**Knowledge check.** Why are radians natural in calculus? What changes when B doubles? Where is tangent undefined?

**Mastery evidence.** Submit a unit-circle diagram, degree/radian conversions, a periodic model with parameter meanings and a graph with correctly labelled units.

**References**
1. OpenStax, *Precalculus 2e*, trigonometric functions and identities: https://openstax.org/details/books/precalculus-2e (free-to-read; verify edition licence)
2. MIT OpenCourseWare, *Single Variable Calculus*, trigonometric functions: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ (free course materials; item-specific reuse terms apply).

**Further practice:** Model a periodic phenomenon using sine or cosine, identifying amplitude, period, phase shift and vertical offset. Compare the model with data and explain where a constant-period assumption may fail.

**Evidence:** Submit the periodic model, fitted parameters and residual note.

**Instructor extension:** Have learners fit a periodic model to a small dataset and compare the fitted period with a physical estimate. Discuss sampling frequency, phase uncertainty and the risk of mistaking a trend for a periodic cycle.

**Review note:** State the period and sampling assumptions and identify any uncertainty in the fitted phase.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 8: Sequences, series and mathematical induction

**Learning outcomes.** Identify arithmetic and geometric sequences; derive nth-term rules; calculate finite sums; understand induction as a proof method.

**Instruction.** A sequence is an ordered list indexed by integers. An arithmetic sequence adds a constant difference d; a geometric sequence multiplies by a constant ratio r. A series is the sum of sequence terms. For an arithmetic sequence, aₙ = a₁ + (n − 1)d and Sₙ = n(a₁ + aₙ)/2. For a geometric sequence with r ≠ 1, Sₙ = a₁(1 − rⁿ)/(1 − r). Mathematical induction proves a statement for all positive integers by establishing a base case and showing that truth at n implies truth at n + 1.

**Worked example.** The sequence 3, 7, 11, 15 has d = 4, so aₙ = 3 + 4(n − 1) = 4n − 1. The first 10 terms sum to 10(3 + 39)/2 = 210.

**Guided practice.** For 2, 6, 18, 54, identify the ratio and calculate the sixth term. Explain why adding 4 each time would model a different sequence.

**Independent practice.** Prove by induction that 1 + 2 + … + n = n(n + 1)/2. Write the base case, induction hypothesis, and algebraic step without skipping the substitution of n + 1.

**Knowledge check.** Distinguish a sequence from a series. Why is a base case necessary? What happens to a geometric sequence when |r| < 1?

**Mastery evidence.** Submit one arithmetic and one geometric model, a finite sum calculation and a complete induction proof with each logical step labelled.

**References**
1. OpenStax, *Precalculus 2e*, sequences and series: https://openstax.org/details/books/precalculus-2e (free-to-read; check licence)
2. MIT OpenCourseWare, *Mathematics for Computer Science*, induction and sums: https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/ (free materials; verify individual item reuse conditions).

**Further practice:** Use induction to prove a finite-sum identity and identify the base case, inductive hypothesis and inductive step. Compare a sequence's explicit and recursive definitions.

**Evidence:** Submit the induction proof with all three logical stages clearly labelled.

**Instructor extension:** Ask learners to write the inductive step as a chain of equalities with the hypothesis explicitly substituted. Then ask them to identify why checking many initial cases is useful for discovery but cannot replace induction.

**Review note:** Label the base case, inductive hypothesis and inductive step so the proof is logically complete.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 9: Limits and continuity

**Learning outcomes.** Explain a limit as a value approached; evaluate simple limits algebraically and graphically; distinguish a function value from a limit; identify continuity conditions.

**Instruction.** The limit of f(x) as x approaches a describes the value f(x) approaches near a, not necessarily the value at a. A two-sided limit exists only when left- and right-hand limits agree. Continuity at a requires f(a) to be defined, the limit to exist and the two values to be equal. A removable discontinuity can occur when a factor cancels algebraically but the original function remains undefined at the cancelled point. Limits are foundational for defining derivatives and integrals.

**Worked example.** For f(x) = (x² − 4)/(x − 2), direct substitution at x = 2 gives 0/0, which is indeterminate. Factor: (x − 2)(x + 2)/(x − 2) = x + 2 for x ≠ 2. Therefore the limit as x approaches 2 is 4, even though f(2) is undefined.

**Guided practice.** Evaluate the limit of (x² − 9)/(x − 3) as x approaches 3. State separately whether the original function is defined at 3.

**Independent practice.** Sketch a piecewise function with a jump discontinuity and another with a removable discontinuity. Compare left-hand and right-hand limits and explain which conditions for continuity fail.

**Knowledge check.** Why is 0/0 not an answer? Can a limit exist when f(a) is undefined? What three conditions define continuity?

**Mastery evidence.** Submit two algebraic limit solutions, two labelled discontinuity sketches and a concise explanation of the distinction between approach and value.

**References**
1. OpenStax, *Calculus Volume 1*, limits and continuity: https://openstax.org/details/books/calculus-volume-1 (free-to-read; verify the book's licence)
2. MIT OpenCourseWare, *Single Variable Calculus*, limits and continuity: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ (free course materials; item-level reuse terms apply).

**Further practice:** Evaluate a one-sided limit from a graph and algebraic expression, then identify continuity at the point. Explain why the function value, limit and one-sided limits are distinct.

**Evidence:** Submit the one-sided limits, function value and continuity conclusion.

**Instructor extension:** Compare a removable discontinuity with a jump discontinuity using both a graph and algebraic limit. Require learners to state the left-hand limit, right-hand limit and function value separately.

**Review note:** Report both one-sided limits and the function value before classifying continuity.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 10: Derivatives and rates of change

**Learning outcomes.** Interpret a derivative as an instantaneous rate; apply power, constant, sum and basic product rules; use units to interpret results.

**Instruction.** The derivative f′(x) is the limit of the average rate of change over a shrinking interval, when that limit exists. Geometrically it is the tangent slope; physically it can represent velocity, marginal cost or instantaneous growth. The power rule states d(xⁿ)/dx = nxⁿ⁻¹ for suitable real-domain functions. Constants differentiate to zero, and sums differentiate term by term. Differentiability implies continuity, but continuity alone does not guarantee differentiability; a sharp corner is a common counterexample.

**Worked example.** If s(t) = 4t³ − 2t² + 7, then v(t) = s′(t) = 12t² − 4t. At t = 2, v = 48 − 8 = 40 distance units per time unit. The derivative's units are the original output units divided by the input units.

**Guided practice.** Differentiate 5x⁴ − 3x² + 8x − 9. Check every exponent and coefficient, then evaluate at x = 1.

**Independent practice.** Record the position of a moving object at equal time intervals, estimate average velocities and compare them with a derivative from a fitted model. Explain why measurement noise affects the estimate.

**Knowledge check.** What is the difference between average and instantaneous rate? Why does a constant have derivative zero? Can a continuous function fail to be differentiable?

**Mastery evidence.** Submit four derivatives, two rate interpretations with units, and a graph showing a secant slope approaching a tangent slope.

**References**
1. OpenStax, *Calculus Volume 1*, derivatives and differentiation rules: https://openstax.org/details/books/calculus-volume-1 (free-to-read; verify licence)
2. MIT OpenCourseWare, *Single Variable Calculus*, derivative rules and applications: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ (free course materials; item-specific reuse terms apply).

**Further practice:** Estimate an instantaneous rate from a secant slope with shrinking intervals. Compare the derivative at a point with the average rate over a finite interval and state the units.

**Evidence:** Submit the secant table, derivative estimate and units.

**Instructor extension:** Ask learners to interpret the derivative as a local linear model and estimate the error when the interval is enlarged. Connect the derivative's units to the rate being measured in the real context.

**Review note:** State the units of the derivative and the interval over which the local approximation is intended to apply.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 11: Derivative applications and optimisation

**Learning outcomes.** Find and classify critical points; use derivatives to analyse increasing/decreasing behaviour; formulate constrained optimisation problems; check endpoints.

**Instruction.** A critical number occurs where f′(x) is zero or undefined while f is defined. A local maximum or minimum may occur at a critical number, but not every critical number is an extremum. The first derivative test examines sign changes; the second derivative test uses concavity when f′(c) = 0 and f″(c) is non-zero. For a closed interval, absolute extrema must also be compared at endpoints. In optimisation, define the objective and constraints before differentiating.

**Worked example.** A rectangle has perimeter 20, so 2x + 2y = 20 and y = 10 − x. Area A(x) = x(10 − x) = 10x − x² for 0 ≤ x ≤ 10. A′(x) = 10 − 2x, so the critical point is x = 5. Since A″(x) = −2, it is a maximum; the square 5 by 5 has area 25.

**Guided practice.** Find and classify the critical points of f(x) = x³ − 3x. Use f′ and f″, and state where the function increases and decreases.

**Independent practice.** Design an open-top box from a rectangular sheet by cutting equal squares from corners. Express volume in one variable, state its physical domain and use calculus or numerical checking to find a feasible maximum. Explain why a stationary point outside the domain is invalid.

**Knowledge check.** Why must endpoints be checked? Does f′(c) = 0 prove a maximum? What does a negative second derivative indicate at a stationary point?

**Mastery evidence.** Submit the rectangle optimisation, a sign chart, the box model and a paragraph connecting the mathematics to the physical constraints.

**References**
1. OpenStax, *Calculus Volume 1*, applied optimisation problems: https://openstax.org/details/books/calculus-volume-1 (free-to-read; licence terms apply)
2. MIT OpenCourseWare, *Single Variable Calculus*, extrema and optimisation: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ (free materials; verify individual reuse terms).

**Further practice:** Optimise a quantity under a realistic constraint and interpret the derivative's sign around the stationary point. Compare the mathematical optimum with practical limits and assumptions.

**Evidence:** Submit the objective function, constraint, stationary point and practical limitation note.

**Instructor extension:** Ask learners to test the candidate optimum at endpoints and compare it with nearby values. Discuss how a model's assumptions about continuous choice or unconstrained resources can make a mathematical optimum impractical.

**Review note:** Check endpoints and practical constraints before interpreting a stationary point as an optimum.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 12: Antiderivatives and indefinite integrals

**Learning outcomes.** Interpret integration as reversing differentiation; apply basic antiderivative rules; include the constant of integration; use initial conditions.

**Instruction.** An antiderivative F of f satisfies F′ = f. The indefinite integral represents a family of antiderivatives, so the constant C is required. The power rule for integration is ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C when n ≠ −1. The special case ∫1/x dx = ln|x| + C. Always differentiate your result to check it. An integration constant is not an arbitrary decoration: it captures the family of functions with the same derivative.

**Worked example.** Integrate 6x² − 4x + 3: the result is 2x³ − 2x² + 3x + C. If F(0) = 5, then C = 5 and F(x) = 2x³ − 2x² + 3x + 5.

**Guided practice.** Find an antiderivative of 8x³ + 2x − 7 and verify it by differentiation. Then use F(1) = 4 to determine C.

**Independent practice.** A tank's inflow rate is r(t) = 3t² + 2 litres per minute. Find the volume change function and use a measured initial volume to determine the constant. State the interval over which the rate model is credible.

**Knowledge check.** Why is +C necessary? Why is the power rule special at exponent −1? How can differentiation verify an integral?

**Mastery evidence.** Submit five antiderivatives, one initial-value problem and a rate-to-total model with units and a verification derivative.

**References**
1. OpenStax, *Calculus Volume 1*, antiderivatives: https://openstax.org/details/books/calculus-volume-1 (free-to-read; verify licence)
2. MIT OpenCourseWare, *Single Variable Calculus*, integration basics: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ (free course materials; reuse conditions vary).

**Further practice:** Integrate a polynomial and verify the antiderivative by differentiation. Explain why the constant of integration is required and how an initial condition determines it.

**Evidence:** Submit the antiderivative check and initial-condition calculation.

**Instructor extension:** Compare two antiderivatives that differ by a constant and explain why differentiation cannot recover that constant. Use an initial condition to identify the unique member of the family.

**Review note:** Verify the antiderivative by differentiation and use the initial condition to determine the constant.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 13: Definite integrals and the Fundamental Theorem

**Learning outcomes.** Interpret a definite integral as signed accumulation; estimate area with Riemann sums; apply the Fundamental Theorem of Calculus; distinguish signed area from geometric area.

**Instruction.** A definite integral accumulates a function over an interval. Riemann sums approximate it by adding function values multiplied by subinterval widths. As the partition is refined, the sums approach the integral when the function is suitably integrable. The Fundamental Theorem links differentiation and integration: if F′ = f, then ∫ from a to b of f(x) dx = F(b) − F(a). Area below the horizontal axis contributes negatively; total geometric area may require splitting at roots and taking absolute values.

**Worked example.** Evaluate ∫ from 0 to 2 of 3x² dx. An antiderivative is x³, so the result is 2³ − 0³ = 8. This represents net accumulated change over the interval.

**Guided practice.** Estimate the area under y = x on [0,4] with four left-endpoint rectangles. Calculate the exact integral and compare the approximation error.

**Independent practice.** Use a measured flow-rate or power-consumption series to estimate total volume or energy. State the sampling interval, units, numerical method and sources of error.

**Knowledge check.** What does signed area mean? Why does refining a Riemann partition improve an approximation? State the Fundamental Theorem in your own words.

**Mastery evidence.** Submit a Riemann-sum table, exact integral evaluation, graph and an accumulated-quantity application with a discussion of measurement limitations.

**References**
1. OpenStax, *Calculus Volume 1*, definite integrals and the Fundamental Theorem: https://openstax.org/details/books/calculus-volume-1 (free-to-read; verify licence)
2. MIT OpenCourseWare, *Single Variable Calculus*, definite integrals and accumulation: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ (free materials; check individual item terms).

**Further practice:** Calculate area between two curves and interpret a definite integral as accumulated change. Check the order of integration limits and explain how reversing them changes the sign.

**Evidence:** Submit the integral setup, area calculation and sign interpretation.

**Instructor extension:** Ask learners to compare numerical area with an exact integral and explain the sign when the curve lies below the axis. Include a unit interpretation so area is not treated as a number without context.

**Review note:** State the integration limits, orientation and physical units of the accumulated quantity.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 14: Vectors and matrices

**Learning outcomes.** Represent vectors and matrices; calculate vector operations and dot products; interpret matrix multiplication; connect vectors to geometry and data.

**Instruction.** A vector represents a quantity with components and a coordinate interpretation. In two dimensions, v = (v₁,v₂). Addition is componentwise; scalar multiplication scales each component. The dot product u·v = u₁v₁ + u₂v₂ measures alignment and is related to the angle by u·v = ||u||||v||cos θ. A matrix is a rectangular array representing data or a linear transformation. Matrix multiplication is defined only when inner dimensions agree and is generally not commutative.

**Worked example.** Let u = (2,1) and v = (3,−2). Then u·v = 6 − 2 = 4. Their squared lengths are 5 and 13, so cos θ = 4/√65. The positive dot product indicates an acute angle.

**Guided practice.** Multiply the matrix [[1,2],[3,4]] by vector (2,1). Interpret the resulting components as a transformation of the input vector.

**Independent practice.** Represent a two-dimensional movement as a vector and apply a scaling or rotation matrix. Compare the original and transformed length and direction; state whether the transformation preserves distance.

**Knowledge check.** When is a dot product zero? Why can matrix multiplication be undefined? Why is AB generally not equal to BA?

**Mastery evidence.** Submit vector calculations, a matrix-vector multiplication, a coordinate diagram and a short explanation of one transformation's geometric effect.

**References**
1. OpenStax, *Precalculus 2e*, vectors and matrices: https://openstax.org/details/books/precalculus-2e (free-to-read; check licence)
2. MIT OpenCourseWare, *Linear Algebra*, vectors and matrices: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ (free materials; item-level reuse terms apply).

**Further practice:** Represent a geometric displacement as a vector and perform a matrix transformation. Compare the original and transformed coordinates and explain the effect of matrix order.

**Evidence:** Submit the vector and matrix calculation with a coordinate diagram.

**Instructor extension:** Ask learners to apply two matrices in different orders and compare the transformed vector. Explain why matrix multiplication is generally non-commutative and how the order represents a sequence of operations.

**Review note:** Record the order of matrix operations and verify the result on a test vector.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 15: Linear systems, elimination and matrix methods

**Learning outcomes.** Solve linear systems by elimination; interpret pivots and rank; identify inconsistent and underdetermined systems; explain numerical sensitivity.

**Instruction.** A linear system is a set of equations that must hold simultaneously. Elementary row operations preserve the solution set: swap rows, multiply a row by a non-zero constant, or add a multiple of one row to another. Gaussian elimination converts a system to row-echelon form; back substitution then finds solutions. A pivot identifies a leading variable. A row such as 0 = 5 signals inconsistency. A free variable indicates infinitely many solutions when the system is consistent and underdetermined.

**Worked example.** Solve x + y = 5 and 2x − y = 4. Add equations to eliminate y: 3x = 9, so x = 3; then y = 2. Check both equations. The intersection point is (3,2).

**Guided practice.** Solve a three-variable system using elimination. Record each row operation so another learner can reproduce the calculation and identify arithmetic errors.

**Independent practice.** Model a small production mix with two or three products and resource constraints. Determine whether a unique feasible production plan exists, and explain what a free variable means operationally.

**Knowledge check.** What does a zero row mean? What does a pivot represent? How can rounding affect a nearly dependent system?

**Mastery evidence.** Submit an augmented matrix, row-operation sequence, solution classification and a contextual interpretation. Include a verification in the original equations.

**References**
1. MIT OpenCourseWare, *Linear Algebra*, Gaussian elimination and rank: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ (free course materials; item-level reuse terms apply)
2. OpenStax, *College Algebra 2e*, systems of linear equations: https://openstax.org/details/books/college-algebra-2e (free-to-read; check licence).

**Further practice:** Solve a three-variable linear system by elimination and verify the solution by substitution. Identify when a pivot is zero and why row swaps preserve the solution set.

**Evidence:** Submit row-reduction steps, pivot structure and substitution check.

**Instructor extension:** Ask learners to classify a system by pivot structure and describe the solution set geometrically. Include an inconsistent system and a system with free variables to distinguish no, one and infinitely many solutions.

**Review note:** Include the pivot structure and free variables so the solution set can be independently checked.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 16: Probability, events and conditional reasoning

**Learning outcomes.** Define a sample space and event; calculate probabilities; use complements and unions; distinguish independent from mutually exclusive events; apply conditional probability.

**Instruction.** Probability quantifies uncertainty under a model. A sample space contains possible outcomes; an event is a subset of that space. For equally likely outcomes, P(A) = |A|/|S|. The complement rule is P(Aᶜ) = 1 − P(A). The addition rule is P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Conditional probability P(A|B) = P(A ∩ B)/P(B), provided P(B) > 0. Independence means P(A ∩ B) = P(A)P(B); mutual exclusivity is different and generally incompatible with independence when both events have positive probability.

**Worked example.** A fair six-sided die is rolled. Let A be “even” and B be “greater than 3”. P(A)=3/6, P(B)=3/6 and P(A∩B)=2/6. Therefore P(A∪B)=3/6+3/6−2/6=4/6.

**Guided practice.** Draw a two-way table for 100 fictional students, classifying programme enrolment and lab attendance. Calculate the probability of attendance conditional on enrolment and compare it with the unconditional rate.

**Independent practice.** Design a probability model for a quality-control process. State assumptions, calculate false-positive and false-negative rates, and explain why the base rate affects the interpretation of a positive result.

**Knowledge check.** Why is the intersection subtracted in the union rule? How do independence and mutual exclusivity differ? When is conditional probability undefined?

**Mastery evidence.** Submit a sample space, event diagram, two conditional-probability calculations and a paragraph about one modelling assumption.

**References**
1. OpenStax, *Introductory Statistics 2e*, probability topics: https://openstax.org/details/books/introductory-statistics-2e (free-to-read; verify licence)
2. NIST/SEMATECH, *e-Handbook of Statistical Methods*, probability distributions and concepts: https://www.itl.nist.gov/div898/handbook/ (free online handbook; cite the relevant section and check reuse terms).

**Further practice:** Calculate conditional probability from a two-way table and compare independence with mutual exclusivity. Explain why confusing these concepts produces incorrect probability statements.

**Evidence:** Submit the probability tree or table and the independence comparison.

**Instructor extension:** Ask learners to create a real-world example where events are mutually exclusive but not independent. Require a probability tree and a written explanation of the conditional denominator.

**Review note:** State the sample space and conditional denominator in every probability calculation.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 17: Random variables, distributions and expectation

**Learning outcomes.** Define discrete random variables; calculate expectation and variance; interpret common distributions; distinguish expected value from a guaranteed outcome.

**Instruction.** A random variable assigns a numerical value to each outcome of a random process. A probability mass function gives P(X=x) for a discrete variable. The expected value E[X] is the probability-weighted average, not necessarily an outcome that can occur. Variance measures squared spread around the mean; standard deviation returns spread to the variable's units. The binomial model applies when there is a fixed number of independent trials, each with the same success probability and two outcome categories.

**Worked example.** A fair die has expected value E[X]=(1+2+3+4+5+6)/6=3.5. No single roll can be 3.5, but the mean of many independent rolls approaches 3.5 under the model.

**Guided practice.** For a Bernoulli variable with success probability 0.2, calculate the expectation and variance. Explain the meaning of each in the context of one trial.

**Independent practice.** Model the number of defective items in a batch of 20 when each item has an independent defect probability of 0.03. Calculate the expected defect count and explain the independence assumption.

**Knowledge check.** Can an expected value be impossible as a single observation? What does variance measure? When is a binomial model inappropriate?

**Mastery evidence.** Submit a probability table, expectation and variance calculations, a binomial model and a limitations note addressing dependence or changing probabilities.

**References**
1. OpenStax, *Introductory Statistics 2e*, discrete random variables and distributions: https://openstax.org/details/books/introductory-statistics-2e (free-to-read; check licence)
2. NIST/SEMATECH, *e-Handbook*, probability distributions: https://www.itl.nist.gov/div898/handbook/eda/section3/eda366.htm (free online; verify the section and reuse conditions).

**Further practice:** Calculate expectation and variance for a discrete random variable and interpret them in context. Compare the distribution's shape with its mean and explain why a mean need not be a typical outcome.

**Evidence:** Submit the distribution table, expectation, variance and contextual interpretation.

**Instructor extension:** Ask learners to compare two distributions with the same mean but different spread and skewness. Explain why a single expected value may hide risk or asymmetry in outcomes.

**Review note:** Include both centre and spread and explain why the distribution's shape matters.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 18: Descriptive statistics and data visualisation

**Learning outcomes.** Calculate centre and spread; choose a suitable graph; identify skew and outliers; explain why summary statistics can hide structure.

**Instruction.** The mean is sensitive to extreme values; the median is the middle ordered observation and is more robust to outliers. The mode is the most frequent value. Range, interquartile range, variance and standard deviation describe different aspects of spread. A histogram shows distribution shape for quantitative data; a bar chart compares categories; a scatterplot shows association between two quantitative variables. Axis scale, bin width and missing data handling can materially alter a visual interpretation.

**Worked example.** For scores 4, 5, 5, 6, 30, the mean is 10 and median is 5. The extreme score pulls the mean upward, so reporting only the mean would misrepresent a typical observation.

**Guided practice.** Calculate the median, quartiles and interquartile range for a small ordered data set. Draw a box plot and identify any potential outlier using the 1.5×IQR rule, while noting that this rule flags unusual values rather than proving error.

**Independent practice.** Analyse a small public data set. State the unit of analysis, variable types, missingness, summary measures and graph choices. Compare at least two groups without claiming causation from descriptive differences.

**Knowledge check.** When is the median preferable to the mean? Which plot is appropriate for two numerical variables? Why does correlation not establish causation?

**Mastery evidence.** Submit a reproducible table, two graphs, summary statistics and a paragraph interpreting uncertainty, outliers and limitations.

**References**
1. OpenStax, *Introductory Statistics 2e*, descriptive statistics and data displays: https://openstax.org/details/books/introductory-statistics-2e (free-to-read; licence terms apply)
2. NIST/SEMATECH, *e-Handbook*, exploratory data analysis: https://www.itl.nist.gov/div898/handbook/eda/eda.htm (free online handbook; cite exact sections).

**Further practice:** Compare mean, median and mode for a skewed dataset and explain the effect of an outlier. Choose a graph suited to the measurement scale and avoid misleading axes.

**Evidence:** Submit the summary statistics and chart with an explanation of the outlier effect.

**Instructor extension:** Ask learners to choose a chart that preserves the variable's measurement scale and to explain how truncating an axis could distort interpretation. Include a comparison between the mean and median.

**Review note:** Label axes, units and sample size and explain any outlier treatment.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 19: Sampling, estimation and confidence intervals

**Learning outcomes.** Distinguish population and sample; explain sampling variability; interpret a confidence interval correctly; identify bias and non-response.

**Instruction.** A population is the full group a study aims to describe; a sample is the observed subset. Random sampling can support generalisation when the sampling frame and response process are appropriate. A confidence interval is generated by a procedure that, under its assumptions, captures the fixed population parameter at a stated long-run rate. A 95% confidence level does not mean there is a 95% probability that this particular interval contains the parameter after it has been calculated. Bias from selection, measurement or non-response is not automatically repaired by a larger sample.

**Worked example.** Suppose a sample mean is 50 and a justified standard error is 2. A rough 95% interval using 1.96 standard errors is 50 ± 3.92, or (46.08, 53.92). This interpretation relies on the sampling model and its assumptions; it is not a guarantee about an individual observation.

**Guided practice.** Compare two samples with the same mean but different standard errors. Explain why the interval widths differ and what larger sample size typically does under a suitable sampling design.

**Independent practice.** Design a survey of student study hours. Define the target population, sampling frame, sampling method, likely non-response bias, measurement wording and a plan for reporting an interval estimate.

**Knowledge check.** What is a parameter? What does 95% confidence describe? Why can a huge convenience sample still be biased?

**Mastery evidence.** Submit a sampling plan, interval calculation, plain-language interpretation and a bias audit identifying at least three threats to validity.

**References**
1. OpenStax, *Introductory Statistics 2e*, sampling distributions and confidence intervals: https://openstax.org/details/books/introductory-statistics-2e (free-to-read; verify licence)
2. NIST/SEMATECH, *e-Handbook*, statistical inference: https://www.itl.nist.gov/div898/handbook/ (free online handbook; identify the precise inference section used).

**Further practice:** Construct a confidence interval from a sample summary and explain how sample size affects precision. Distinguish a confidence interval for a population mean from a prediction interval for an individual observation.

**Evidence:** Submit the confidence interval, assumptions and interpretation in context.

**Instructor extension:** Ask learners to explain the repeated-sampling meaning of the confidence procedure and how non-response could invalidate the interval. Compare a confidence interval with a prediction interval for a new observation.

**Review note:** State the target population, sampling method and assumptions behind the interval.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
## Day 20: Quantitative modelling capstone

**Learning outcomes.** Formulate a quantitative question; select and justify a model; combine algebra, functions, calculus and statistics; test assumptions; communicate conclusions with uncertainty.

**Instruction.** A model is a purposeful simplification, not a replica of reality. A defensible analysis states the question, unit of analysis, variables, assumptions, model structure, parameter meanings, method, validation and limits. Choose a model for the mechanism and data, not because it produces a convenient answer. Separate training or fitting data from evaluation data when prediction is involved. Check units and plausible ranges. Distinguish association, prediction and causal claims.

**Worked example.** A campus solar project records hourly energy output. A first model uses a sinusoid to represent daily variation; a second adds cloud cover as a covariate. Compare observed and predicted output using residual plots and a held-out day. If errors grow during cloudy periods, the simple periodic model omits an important driver. Do not claim that adding a predictor proves causation.

**Guided practice.** Define a measurable question about water use, transport, study time or energy. List the outcome and explanatory variables, propose a model, and identify the data needed to estimate it. Ask what observation would falsify the model.

**Independent capstone.** Submit a reproducible report with: question and scope; data provenance and permissions; mathematical definitions; model derivation; worked calculation; graph and diagnostic; uncertainty or sensitivity analysis; validation; limitations; and a decision that follows from the evidence. Include raw or synthetic data, calculation notebook or spreadsheet, and a clear README. Do not expose personal data.

**Knowledge check.** What would count as a failed model? Why should assumptions be tested? What is the difference between a prediction and a causal conclusion?

**Mastery evidence.** The capstone is assessed on mathematical correctness 25%, model choice and assumptions 20%, data handling and reproducibility 20%, validation and uncertainty 20%, and communication 15%. A result without reproducible evidence is incomplete.

**References**
1. MIT OpenCourseWare, *Mathematics for Computer Science*, proof and modelling foundations: https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/ (free materials; item-level reuse terms apply)
2. OpenStax, *Introductory Statistics 2e*, inference and regression: https://openstax.org/details/books/introductory-statistics-2e (free-to-read; verify licence and edition).

**Further practice:** Build a quantitative model from a question, assumptions, equations and data. Compare predicted and observed values, calculate residuals and state which conclusion is supported rather than merely suggested.

**Evidence:** Submit the model, residual table, assumptions and limitation statement.

**Instructor extension:** Require a model audit: list assumptions, identify which are supported by data, compare residual patterns and state a result that would falsify the model. The capstone should distinguish calculation from interpretation.

**Review note:** Keep the model assumptions, residuals and validation evidence with the final conclusion.

**Reproducibility check:** Retain the definitions, units, calculation steps and assumptions so a second learner can independently verify the result.
