# Mathematics — Year 3: Real Analysis, Metric Spaces and Calculus
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 3  
**Status:** Nova-authored teaching expansion aligned to the programme map; not an accredited syllabus or a substitute for a faculty-approved course specification.  
**Expected workload:** 90–120 minutes per day, including reading, written proof practice and independent exercises.  
**Prerequisites:** Single-variable calculus, elementary linear algebra, proof techniques, sets and functions, sequences, and basic real-number properties. Learners who cannot write a direct proof, contradiction or induction proof should complete a proof-writing bridge before Day 1.

## How to use this course

Keep a proof notebook. For every theorem, record (1) the exact hypotheses, (2) the conclusion, (3) the proof strategy, (4) where each hypothesis is used, and (5) one example showing why a hypothesis cannot simply be dropped. Numerical experiments can suggest a conjecture but do not prove a universal statement. Use a computer algebra system or a short script only to explore examples and check arithmetic; submit a mathematical argument.

**Assessment evidence:** four short proof portfolios (Days 1–5, 6–10, 11–15, 16–20), a cumulative problem set, and a final written proof with an oral explanation. A suggested rubric appears at the end.

---

# Unit 1 — Real analysis and rigorous limits

## Day 01: The real number system, bounds and completeness

**Learning outcomes:**
- Distinguish an upper bound, a supremum, a maximum, a lower bound and an infimum.
- State the least-upper-bound property and explain why it matters.
- Prove the supremum of a simple bounded set.

**Core study:**

For a nonempty set $A\subseteq\mathbb R$, a number $u$ is an upper bound when $x\leq u$ for every $x\in A$. The supremum is the *least* upper bound: it is an upper bound and no smaller number is an upper bound. It need not belong to $A$. A maximum, by contrast, must be an element of $A$. Completeness is the real-number property that every nonempty set bounded above has a supremum in $\mathbb R$. The rational numbers do not have this property: the rationals less than $\sqrt2$ have no rational supremum.

**Worked example:**

Let $A=\{x\in\mathbb R:0\leq x<3\}$. Every number at least 3 is an upper bound. If $0\leq u<3$, choose $x=(u+3)/2$; then $u<x<3$. If $u<0$, the element $0\in A$ already satisfies $u<0$. Thus no number below 3 is an upper bound, so $\sup A=3$, but A has no maximum.

**Guided practice:** Repeat the argument for $(0,1)$, $[0,1]$, and $\{1-1/n:n\in\mathbb N\}$. Identify which sets have maxima.

**Independent work:** Prove that if $A\subseteq B$ and both are nonempty and bounded above, then $\sup A\leq\sup B$. Give an example showing that equality can hold even when $A\ne B$.

**Check:** Is 3 a maximum of $[0,3)$?

**Self-check answer:** No; it is the supremum but is not in the set.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; Abbott, Understanding Analysis (paid/library access).

**Evidence:** Submit definitions in your own words and two complete supremum proofs. Do not rely on a graph as proof.


**Second worked example — supremum versus maximum:**

Let B=[0,3]. The same argument shows that 3 is an upper bound and that no number smaller than 3 is an upper bound. Unlike A=[0,3), however, B contains 3. Therefore sup B=3 and max B=3. The difference is membership: the supremum is determined by the order structure of the set, while a maximum must also be an element of the set. For C={1−1/n:n∈N}, every term is less than 1 and the terms approach 1. Thus sup C=1, but C has no maximum. This example connects the supremum property with convergence of sequences.

**Common misconception:** A set need not contain its supremum, and a supremum is not simply the largest number seen in a finite sample. To prove that s=sup A, show both that s is an upper bound and that for every ε>0 there is an element a∈A with s−ε<a≤s. The second condition establishes that no smaller number can be an upper bound.

**Further independent proof:** Prove that if A is nonempty and bounded above, then its supremum is unique. If s and t are both least upper bounds, use s≤t and t≤s to conclude s=t. State where the leastness property is used.

**Proof check:** State the quantifiers and domain before using completeness. A boundedness statement and an existence conclusion are different claims; identify exactly where the least-upper-bound property is applied.

## Day 02: The Archimedean property and density

**Learning outcomes:**
- Use the Archimedean property to choose a sufficiently large natural number.
- Prove that between any two distinct real numbers lies a rational number.
- Explain the distinction between density and completeness.

**Core study:**

The Archimedean property says that for every real $x$, some natural number $n$ satisfies $n>x$. A useful consequence is that for every $\varepsilon>0$, there is an integer n with $1/n<\varepsilon$. Density says that between any two distinct real numbers there is a rational number; it does not say that every bounded rational set has a rational supremum.

**Worked example:**

Let $a<b$. Choose n so that $n(b-a)>1$. There is an integer m with $na<m\leq na+1$ (choose the least integer strictly greater than na). Then $na<m<nb$, so $a<m/n<b$. The rational $m/n$ lies strictly between a and b.

**Guided practice:** Find a rational strictly between 2.31 and 2.32 without using a decimal approximation as the proof.

**Independent work:** Prove that every open interval contains infinitely many rationals. Hint: first find one rational, then use density repeatedly in a smaller interval.

**Check:** Does density imply completeness?

**Self-check answer:** No. The rationals are dense in the reals but are not complete.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; Abbott, Understanding Analysis (paid/library access).

**Evidence:** A proof using the Archimedean property, with the integer-selection step made explicit.


**Second worked example — infinitely many rationals in an interval:**

First use density to choose rationals q and r with a<q<r<b. This can be done by applying the density theorem twice, first to (a,b), then to (q,b). For every integer k≥2, define q_k=q+(r−q)/k. Each q_k is rational because q and r are rational, and q<q_k<r. Distinct values of k give distinct rationals, so (a,b) contains infinitely many rational numbers. The construction shows why one rational point is not the end of the argument: density can be applied repeatedly inside a smaller rational interval.

**Approximation interpretation:** The Archimedean property also guarantees rational mesh sizes smaller than any prescribed tolerance. If ε>0, choose n>1/ε; then 1/n<ε. This is the basic reason decimal and rational approximations can be made arbitrarily fine. It does not mean that a finite decimal expansion equals every real number; it means the approximation error can be controlled.

**Common misconception:** Density and completeness answer different questions. Density says there are points between distinct points. Completeness says bounded nonempty sets have least upper bounds in the space. Q is dense but incomplete; R is complete.

**Proof check:** Keep the order of quantifiers explicit when proving density or the Archimedean property. Construct the required integer or rational rather than relying on a diagram.

## Day 03: Epsilon language and the definition of a limit

**Learning outcomes:**
- State the $\varepsilon$-$\delta$ definition of a finite limit.
- Translate a verbal tolerance requirement into inequalities.
- Prove a basic linear limit directly.

**Core study:**

We say $\lim_{x\to a}f(x)=L$ if for every $\varepsilon>0$ there exists $\delta>0$ such that, whenever $0<|x-a|<\delta$, then $|f(x)-L|<\varepsilon$. The order of quantifiers matters: the challenger chooses epsilon first; the proof then supplies delta, which may depend on epsilon but not on x.

**Worked example:**

For $f(x)=5x-2$, show $\lim_{x\to2}f(x)=8$. Since $|f(x)-8|=5|x-2|$, choose $\delta=\varepsilon/5$. If $0<|x-2|<\delta$, then $|f(x)-8|<5\delta=\varepsilon$.

**Guided practice:** Write the quantifiers in words before attempting $\lim_{x\to -1}(3x+4)=1$.

**Independent work:** Prove $\lim_{x\to a}(mx+c)=ma+c$ for arbitrary real m,c,a. Explain separately the case m=0.

**Check:** May delta depend on x?

**Self-check answer:** No. It must work uniformly for every x satisfying the punctured-neighbourhood condition.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; Abbott, Understanding Analysis (paid/library access).

**Evidence:** One fully annotated epsilon-delta proof and a quantifier-order explanation.


**Second worked example — a nonlinear limit:**

Prove that lim as x approaches 1 of x² equals 1. Start with |x²−1|=|x−1||x+1|. The second factor depends on x, so first restrict |x−1|<1. Then 0<x<2 and |x+1|<3. Choose δ=min(1,ε/3). Whenever 0<|x−1|<δ, we obtain |x²−1|<3δ≤ε. The choice of δ controls both the neighbourhood needed to bound |x+1| and the error tolerance ε.

**Quantifier audit:** The definition has the order “for every ε>0, there exists δ>0, such that for every x…”. A proof must not choose δ after seeing x. The same δ must work for all points in the punctured neighbourhood. The point x=a is excluded because the limit describes nearby behaviour; f(a) may be different or undefined.

**Common misconception:** Writing “x is close to a, so f(x) is close to L” repeats the claim rather than proving it. A direct proof must identify a numerical relationship between |f(x)−L| and |x−a|, then choose δ from that relationship.

**Proof check:** Choose δ as a function of ε and show that every x in the stated punctured neighbourhood satisfies the required bound. A numerical plot is not a proof of a limit.

## Day 04: Limit laws and proof by estimates

**Learning outcomes:**
- Apply sum, product and scalar-multiple limit laws.
- Use the triangle inequality to combine error bounds.
- Explain why a denominator must remain away from zero in a quotient limit.

**Core study:**

The triangle inequality $|u+v|\leq|u|+|v|$ converts separate error estimates into a combined one. For products, first bound one factor near the limiting point; for quotients, ensure the denominator is nonzero and bounded away from zero in a sufficiently small neighbourhood. State these conditions rather than invoking a rule mechanically.

**Worked example:**

If $f(x)\to2$ and $g(x)\to-1$, then $f(x)+g(x)\to1$: for a target epsilon, choose neighbourhoods making each error less than epsilon/2 and take the smaller delta. The triangle inequality gives total error less than epsilon.

**Guided practice:** For $x\to1$, estimate $|x^2-1|=|x-1||x+1|$. Restrict first to $|x-1|<1$, so $|x+1|<3$.

**Independent work:** Prove $\lim_{x\to1}x^2=1$ directly. Then prove the sum law from the definition.

**Check:** Why is the quotient law not automatically valid if the denominator limit is zero?

**Self-check answer:** The denominator may approach zero, so no positive lower bound is available to control the quotient.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; Abbott, Understanding Analysis (paid/library access).

**Evidence:** A proof that explicitly identifies every bound and the final choice of delta.


**Second worked example — a quotient limit:**

Show that lim as x approaches 1 of x/(x+1)=1/2. The target difference is |x/(x+1)−1/2|=|x−1|/(2|x+1|). If |x−1|<1/2, then x>1/2 and |x+1|>3/2. Therefore the difference is less than |x−1|/3. Choose δ=min(1/2,3ε). Then 0<|x−1|<δ implies the required error is less than ε. The key step is establishing a positive lower bound for the denominator before dividing.

**Why the denominator condition matters:** If g(x) tends to a nonzero value L, then sufficiently near a the denominator remains bounded away from zero. If g(x) tends to zero, the quotient may diverge, oscillate or converge depending on the numerator; the quotient law cannot be applied automatically. For example, x/x tends to 1 for x≠0, while 1/x has no finite limit at zero.

**Common misconception:** A quotient rule for limits is conditional. Always state that the denominator limit is nonzero and identify the neighbourhood in which division is legitimate.

**Proof check:** State the neighbourhood in which each estimate holds and justify every inequality. Limit laws require their hypotheses, including nonzero denominators where relevant.

## Day 05: Continuity, sequential limits and discontinuities

**Learning outcomes:**
- Define continuity at a point.
- Use the sequential criterion for limits.
- Classify removable, jump and unbounded discontinuities in examples.

**Core study:**

A function is continuous at a if it is defined at a and its limit at a equals its value there. The sequential criterion says that $f(x)\to L$ as x approaches a precisely when every sequence $x_n\ne a$ with $x_n\to a$ satisfies $f(x_n)\to L$. A single sequence can disprove a proposed limit if its function values fail to approach the claimed value.

**Worked example:**

Define $f(x)=\sin x/x$ for x nonzero and $f(0)=1$. The standard squeeze argument using $\cos x\leq\sin x/x\leq1$ for sufficiently small positive x, with symmetry for negative x, establishes continuity at zero. The value at zero was chosen to match the limit.

**Guided practice:** For $f(x)=|x|/x$, compare sequences $x_n=1/n$ and $y_n=-1/n$.

**Independent work:** Give an example of a removable discontinuity and repair it by redefining one function value. Explain why a jump discontinuity cannot be repaired by changing only the value at the point.

**Check:** Can a function be continuous at a without being differentiable there?

**Self-check answer:** Yes; $f(x)=|x|$ is continuous but not differentiable at zero.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; Abbott, Understanding Analysis (paid/library access).

**Evidence:** A one-page classification of three discontinuities, each supported by a limit argument.

---

**Second worked example — continuity without differentiability:**

The function f(x)=|x| is continuous at zero because |f(x)−f(0)|=|x|, so choosing δ=ε makes |f(x)−f(0)|<ε whenever |x|<δ. However, the difference quotient at zero is |h|/h, which equals 1 for h>0 and −1 for h<0. The one-sided limits differ, so f is not differentiable at zero. Continuity controls the size of the function-value change; differentiability requires a single linear rate of change.

**Discontinuity classification:** A removable discontinuity occurs when the two-sided limit exists and is finite but the function value is missing or different. A jump discontinuity has unequal finite one-sided limits. An unbounded discontinuity occurs when function values grow without bound near the point. These classifications require limit arguments, not only inspection of a graph.

**Common misconception:** A graph can suggest continuity or a discontinuity, but the definition is decisive. For a proposed limit, test sequences approaching from both sides. One sequence whose function values fail to approach the claimed limit is enough to disprove it; matching behaviour on a few sequences is not by itself a proof.


**Extended proof workshop — continuity and sequential criteria:** Let f be continuous at a. If x_n tends to a, then f(x_n) tends to f(a): given ε>0, continuity supplies δ>0, and eventually |x_n−a|<δ, so |f(x_n)−f(a)|<ε. Conversely, if every sequence approaching a has images approaching L, but the ε–δ definition fails, there is an ε₀>0 and for each n a point x_n with 0<|x_n−a|<1/n and |f(x_n)−L|≥ε₀. This sequence contradicts the assumed sequential property. The proof explains why the sequential criterion is equivalent in metric spaces.

**Applied analysis:** Define g(x)=x² for x≤0 and g(x)=2x for x>0. At zero, the left-hand limit is 0 and the right-hand limit is 0, while g(0)=0; hence g is continuous. Its one-sided derivatives are 0 and 2, so it is not differentiable at zero. Prepare a table showing the function value, one-sided limits and one-sided derivatives. Explain which evidence establishes continuity and which establishes failure of differentiability.

**Independent proof task:** Prove that the composition of two functions continuous at the relevant points is continuous. State the domains and intermediate point carefully. Then construct a piecewise function whose one-sided limits agree but whose assigned point value differs, and classify the resulting discontinuity.

# Unit 2 — Metric spaces and continuity


**Proof check:** Use the sequential criterion only after stating the domain and sequence conditions. Distinguish removable, jump and essential discontinuities with explicit examples.

## Day 06: Metrics, open balls and examples

**Learning outcomes:**
- Verify the four metric axioms.
- Compute open balls in standard metric spaces.
- Explain how a metric defines the geometry of a space.

**Core study:**

A metric d on X is nonnegative, separates distinct points, is symmetric, and satisfies the triangle inequality. Different metrics can induce different notions of closeness on the same underlying set. In $\mathbb R^n$, common examples are the Euclidean metric, the taxicab metric and the maximum metric.

**Worked example:**

On $\mathbb R^2$, let $d_1((x_1,x_2),(y_1,y_2))=|x_1-y_1|+|x_2-y_2|$. Nonnegativity, identity and symmetry follow from absolute value. The triangle inequality follows by applying $|a+b|\leq|a|+|b|$ to each coordinate and adding. The open unit ball around the origin is the diamond $|x|+|y|<1$.

**Guided practice:** Sketch the open unit balls for Euclidean, taxicab and maximum metrics. Explain why their boundaries differ.

**Independent work:** Prove that $d_\infty(x,y)=\max_i|x_i-y_i|$ is a metric on $\mathbb R^n$.

**Check:** Is $|x-y|^2$ a metric on R?

**Self-check answer:** No; it generally violates the triangle inequality, e.g. x=0, y=1, z=2.

**Study references:** MIT OpenCourseWare, 18.901 Introduction to Topology (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** A metric-axiom proof and three labelled ball sketches.


**Second worked example — equivalence of standard metrics on R²:**

For x=(x₁,x₂) and y=(y₁,y₂), let d₂ be Euclidean distance, d₁ taxicab distance and d∞ maximum-coordinate distance. Since max(|a|,|b|)≤√(a²+b²)≤|a|+|b| and |a|+|b|≤2max(|a|,|b|), we obtain d∞≤d₂≤d₁≤2d∞. Thus the three metrics induce the same notion of convergence and the same open sets on R², although their unit balls have different shapes. In finite-dimensional Euclidean space, equivalent norms produce the same topology. This does not mean that the numerical distances are equal.

**Common misconception:** A metric must satisfy the triangle inequality. Squared Euclidean distance generally fails it: for points 0, 1 and 2 on the real line, d(0,2)=4 while d(0,1)+d(1,2)=2. A formula that looks like a distance is not a metric until all four axioms are verified.

**Proof check:** Verify the metric axioms and explain how a change of metric changes open balls and convergence. Similar-looking distance formulas need not induce the same topology.

## Day 07: Open and closed sets; interior, closure and boundary

**Learning outcomes:**
- Define open and closed sets using metric balls.
- Determine interior, closure and boundary in simple subsets of R.
- Distinguish a set from its closure.

**Core study:**

A set U is open if every point in U has a ball contained in U. A set F is closed if it contains all of its limit points; equivalently, its complement is open. The closure of A is the smallest closed set containing A. The boundary consists of points every neighbourhood of which meets both A and its complement.

**Worked example:**

For A=(0,1) in R, the interior is (0,1), the closure is [0,1], and the boundary is {0,1}. The set is open but not closed. The set [0,1] is closed but not open in the usual metric.

**Guided practice:** Find interior, closure and boundary of Q as a subset of R. Explain why Q has empty interior but closure R.

**Independent work:** Prove that arbitrary unions of open sets are open and finite intersections of open sets are open. Find why the finite-intersection condition matters.

**Check:** Is an infinite intersection of open sets necessarily open?

**Self-check answer:** No; $\cap_{n=1}^\infty(-1/n,1/n)=\{0\}$, not open in R.

**Study references:** MIT OpenCourseWare, 18.901 Introduction to Topology (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** Proofs of the two topological closure properties and a set-diagram explanation.


**Second worked example — closure of the rationals:**

In R with the usual metric, the interior of Q is empty because every open interval contains irrational numbers. The closure of Q is all of R because every open interval also contains rational numbers. Therefore the boundary of Q is R. By contrast, the closure of (0,1) is [0,1], and its boundary is {0,1}. The same set can have different interior, closure and boundary when the ambient space changes; always state the topology or metric space in which the calculation is performed.

**Proof practice — finite versus infinite intersections:** An arbitrary union of open sets is open: if x belongs to the union, it belongs to at least one open member, which contains a ball around x. A finite intersection of open sets is open by taking the minimum of finitely many positive radii. For an infinite intersection there may be no positive minimum radius. Indeed, the intersection of (−1/n,1/n) over all n is {0}, which is not open in R.

**Common misconception:** “Closed” does not mean “contains its boundary” in every informal drawing; it means the set contains all its limit points in the stated ambient space.

**Proof check:** Distinguish a set from its interior, closure and boundary. Provide a counterexample when a claimed inclusion or equality fails.

## Day 08: Convergence and Cauchy sequences in metric spaces

**Learning outcomes:**
- State convergence and the Cauchy criterion in a metric space.
- Prove that every convergent sequence is Cauchy.
- Explain why the converse requires completeness.

**Core study:**

A sequence $(x_n)$ converges to x when for every epsilon there is N such that n≥N implies d(x_n,x)<epsilon. It is Cauchy when for every epsilon there is N such that m,n≥N implies d(x_m,x_n)<epsilon. Every convergent sequence is Cauchy by the triangle inequality. A metric space is complete if every Cauchy sequence converges to a point of that space.

**Worked example:**

In Q with the usual distance, choose rational decimal truncations of $\sqrt2$. They form a Cauchy sequence of rationals because their differences become arbitrarily small, but they do not converge in Q. This demonstrates incompleteness.

**Guided practice:** Prove that a convergent sequence in any metric space is Cauchy, writing the epsilon/2 step.

**Independent work:** Construct a Cauchy sequence in (0,1) that has no limit in (0,1), and identify its limit in R.

**Check:** Does every Cauchy sequence converge in every metric space?

**Self-check answer:** No; only in complete metric spaces.

**Study references:** MIT OpenCourseWare, 18.901 Introduction to Topology (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** A general proof plus one explicit incomplete-space example.


**Second worked example — a Cauchy sequence in an incomplete space:**

Let q_n be the decimal truncation of √2 to n decimal places. Each q_n is rational, and |q_n−q_m| can be made smaller than 10^(−N) once n and m are sufficiently large. Thus (q_n) is Cauchy in Q. If it converged to a rational q, then continuity of squaring would give q²=2, which is impossible for rational q. The sequence is Cauchy but has no limit in Q. It converges in R, showing that completeness depends on the space in which convergence is required.

**Proof practice — convergent implies Cauchy:** If x_n→x, choose N so that d(x_n,x)<ε/2 for n≥N. For m,n≥N, the triangle inequality gives d(x_m,x_n)≤d(x_m,x)+d(x,x_n)<ε. The converse is exactly the completeness property and cannot be assumed in an arbitrary metric space.

**Common misconception:** A sequence can approach a point that is not in its domain. In (0,1), the sequence 1/n is Cauchy but its limit 0 is outside the interval.

**Proof check:** Show the Cauchy estimate for arbitrary m,n beyond N. Convergence and completeness are separate properties of a space.

## Day 09: Compactness and sequential compactness

**Learning outcomes:**
- State compactness through open covers.
- Use the Heine–Borel theorem in Euclidean space.
- Distinguish compactness from boundedness alone.

**Core study:**

A set is compact if every open cover has a finite subcover. In $\mathbb R^n$, the Heine–Borel theorem says a set is compact exactly when it is closed and bounded. In metric spaces, compactness is equivalent to sequential compactness. These equivalences are powerful but must not be transferred to arbitrary topological spaces without checking the hypotheses.

**Worked example:**

The interval [0,1] is compact by Heine–Borel. The open interval (0,1) is bounded but not compact because it is not closed. The family $U_n=(1/n,1)$ for n≥2 is an open cover of (0,1): every x>0 belongs to some U_n. No finite subcollection covers (0,1), because the largest selected index N leaves all points in (0,1/N] uncovered.

**Guided practice:** Decide whether [0,2], (0,2], and [0,∞) are compact in R. Justify each answer.

**Independent work:** Prove that a closed subset of a compact metric space is compact. State where closedness is used.

**Check:** Is every bounded subset of R compact?

**Self-check answer:** No; closedness is also required.

**Study references:** MIT OpenCourseWare, 18.901 Introduction to Topology (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** One proof using open covers and one Heine–Borel classification table.


**Second worked example — sequential compactness and extrema:**

The interval [0,1] is compact by Heine–Borel. Every sequence in [0,1] therefore has a convergent subsequence whose limit remains in [0,1]. If f:[0,1]→R is continuous, the extreme-value theorem guarantees that f attains a maximum and minimum. The theorem gives existence, not the location of the extrema. For f(x)=x(1−x), calculus identifies the maximum 1/4 at x=1/2 and the minima 0 at the endpoints.

The open interval (0,1) is not compact. The cover U_n=(1/n,1) for n≥2 has no finite subcover: a finite selection has a largest index N, and every selected interval is contained in (1/N,1), leaving points near zero uncovered. This open-cover argument is stronger than merely observing that the interval is not closed; it exhibits the failure in the defining property.

**Common misconception:** Boundedness alone does not imply compactness, and compactness is not simply a synonym for “finite”. In Rⁿ, the closed-and-bounded characterisation is a special theorem; do not transfer it to arbitrary metric or topological spaces without checking the relevant result.

**Proof check:** Identify the open-cover or sequential definition being used and justify the equivalence in the stated metric setting. Compactness is not merely closedness or boundedness in every space.

## Day 10: Uniform continuity and function spaces

**Learning outcomes:**
- Distinguish continuity from uniform continuity.
- Prove uniform continuity on a compact domain for a continuous real-valued function.
- Test a standard function on an unbounded domain.

**Core study:**

Continuity allows delta to depend on the point a; uniform continuity requires one delta to work for every pair of domain points. The Heine–Cantor theorem states that a continuous function on a compact metric space is uniformly continuous. On an unbounded domain this can fail: the rate of change may grow without bound.

**Worked example:**

For f(x)=x² on [0,2], $|x²-y²|=|x-y||x+y|\leq4|x-y|$. Given epsilon, choose delta=epsilon/4; this proves uniform continuity. On R, x² is not uniformly continuous: take x_n=n and y_n=n+1/n. Their distance tends to zero, while $|x_n²-y_n²|=2+1/n²$ does not.

**Guided practice:** Prove that f(x)=3x+1 is uniformly continuous on R.

**Independent work:** Prove that $\sqrt{x}$ is uniformly continuous on [0,∞) or provide a complete argument using $|\sqrt{x}-\sqrt{y}|\leq\sqrt{|x-y|}$.

**Check:** What is the key difference in quantifier order?

**Self-check answer:** Uniform continuity chooses delta independently of the base point.

**Study references:** MIT OpenCourseWare, 18.901 Introduction to Topology (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** One epsilon-delta proof and one sequence-based counterexample.

---

**Second worked example — a uniform continuity estimate:**

For x,y≥0, assume x≥y. Then |√x−√y|=(x−y)/(√x+√y). A direct denominator bound is awkward near zero, but squaring gives a useful inequality: |√x−√y|²≤|x−y|. Therefore |√x−√y|≤√|x−y|. Given ε>0, choose δ=ε²; whenever |x−y|<δ, the output difference is less than ε. The same δ works for every pair x,y≥0, so √x is uniformly continuous on [0,∞).

For f(x)=x² on R, choose x_n=n and y_n=n+1/n. Then |x_n−y_n|=1/n→0, but |f(x_n)−f(y_n)|=2+1/n² does not tend to zero. This contradicts the sequential characterisation of uniform continuity.

**Common misconception:** Continuity at each individual point allows the chosen δ to depend on that point. Uniform continuity requires one δ for the entire domain. Compactness plus continuity is a sufficient route to uniform continuity, but an unbounded domain can still support uniformly continuous functions such as f(x)=3x+1.


**Extended investigation — Cauchy sequences and completeness:** A sequence (x_n) is Cauchy when for every ε>0 there is N such that m,n≥N implies |x_m−x_n|<ε. Every convergent sequence is Cauchy by the triangle inequality. In a complete metric space the converse holds; this is a defining completeness property. In Q, choose rational decimal truncations of √2. Their successive tails become arbitrarily small, so the sequence is Cauchy in Q, but it has no rational limit. Its missing limit demonstrates incompleteness rather than a failure of the Cauchy condition.

**Worked proof structure:** For a convergent sequence x_n→L, choose N so that n≥N implies |x_n−L|<ε/2. For m,n≥N, |x_m−x_n|≤|x_m−L|+|x_n−L|<ε. Conversely, do not assume a Cauchy sequence converges until completeness of the space has been established.

**Independent work:** Construct rational truncations of √2 to three, four and five decimal places. Bound the distance between any two sufficiently late truncations, then explain why the real limit is √2 and why no rational limit exists. Distinguish convergence in a space from convergence in a larger containing space.

# Unit 3 — Sequences, series and convergence


**Proof check:** Choose δ independently of the point in the domain when proving uniform continuity. A pointwise continuity argument does not establish a uniform bound.

## Day 11: Monotone convergence and subsequences

**Learning outcomes:**
- Apply the monotone convergence theorem.
- Identify convergent subsequences.
- Use boundedness and monotonicity to establish convergence.

**Core study:**

Every monotone increasing sequence that is bounded above converges to its supremum. Every bounded sequence in R has a convergent subsequence (Bolzano–Weierstrass). These theorems are not interchangeable: boundedness alone does not force the full sequence to converge.

**Worked example:**

Let $a_1=1$ and $a_{n+1}=\sqrt{2+a_n}$. Show inductively that 1≤a_n≤2 and that the sequence is increasing. It therefore converges to L. Continuity of the square-root function gives L=\sqrt{2+L}, hence L=2 (the nonnegative solution).

**Guided practice:** Verify the induction step for the upper bound a_n≤2 and the monotonicity claim.

**Independent work:** Give a bounded nonconvergent sequence and identify two different convergent subsequences.

**Check:** Does every bounded sequence converge?

**Self-check answer:** No; (-1)^n is bounded but does not converge.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; OpenStax Calculus Volume 2 (free online textbook; see book-page licence): https://openstax.org/details/books/calculus-volume-2.

**Evidence:** An induction proof, monotonicity argument and limit calculation.


**Second worked example — monotone convergence with an explicit limit:**

Let a₁=1 and a_(n+1)=√(2+a_n). First show 1≤a_n≤2 by induction. If 1≤a_n≤2, then 1≤√(2+a_n)≤2. Next show the sequence increases: for 1≤a_n<2, the inequality √(2+a_n)>a_n is equivalent, after squaring positive quantities, to 2+a_n>a_n², or (2−a_n)(a_n+1)>0. Since the sequence is increasing and bounded above, it converges to L. Passing to the limit gives L=√(2+L); solving L²−L−2=0 and using L≥1 gives L=2.

**Subsequence distinction:** The sequence (−1)^n is bounded but does not converge. Its even subsequence converges to 1 and its odd subsequence converges to −1. Bolzano–Weierstrass guarantees at least one convergent subsequence for every bounded real sequence; it does not guarantee convergence of the full sequence.

**Common misconception:** Monotonicity alone is insufficient. An increasing sequence may diverge to +∞. The boundedness hypothesis is what ensures a finite real limit.

**Proof check:** Identify the monotonicity and boundedness assumptions before invoking convergence. A subsequence limit does not automatically determine every sequence term.

## Day 12: Series, comparison and absolute convergence

**Learning outcomes:**
- Distinguish a sequence from its series.
- Apply comparison and ratio tests with their hypotheses.
- Explain why absolute convergence implies convergence.

**Core study:**

The series $\sum a_n$ converges when its partial sums converge. The condition a_n→0 is necessary but not sufficient. Comparison tests require nonnegative terms (or an appropriate absolute-value comparison). The ratio test is inconclusive when its limit equals 1. Absolute convergence, $\sum|a_n|<\infty$, implies convergence, but conditional convergence is possible.

**Worked example:**

For $\sum_{n=1}^\infty1/n^2$, compare with the p-series criterion p=2>1; the series converges. The harmonic series $\sum1/n$ diverges even though its terms tend to zero.

**Guided practice:** Apply the ratio test to $\sum 3^n/n!$. Compute the limit of $|a_{n+1}/a_n|$.

**Independent work:** Test $\sum n/(n^3+1)$ by comparison with a suitable p-series. State the comparison inequalities for sufficiently large n.

**Check:** If the ratio-test limit is 1, have you proved convergence?

**Self-check answer:** No; the test is inconclusive.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; OpenStax Calculus Volume 2 (free online textbook; see book-page licence): https://openstax.org/details/books/calculus-volume-2.

**Evidence:** A convergence-test decision tree with hypotheses stated beside each test.


**Second worked example — comparison with a p-series:**

Consider Σ n/(n³+1). For n≥1, n³+1≥n³, so 0≤n/(n³+1)≤1/n². Since Σ1/n² converges, the comparison test proves that the given series converges. The comparison must be in the correct direction: a smaller nonnegative term sequence is controlled by a known convergent series. For divergence, compare from below with a known divergent series.

**Absolute versus conditional convergence:** The alternating harmonic series Σ(−1)^(n+1)/n converges by the alternating-series test because 1/n decreases to zero. Its absolute series Σ1/n diverges. Therefore it is conditionally convergent. Absolute convergence is stronger and is preserved under rearrangement in ways conditional convergence is not; do not assume that reordering a conditionally convergent series preserves its sum.

**Common misconception:** The condition a_n→0 is necessary but not sufficient for Σa_n to converge. The harmonic series is the standard counterexample. The ratio test is also inconclusive when its limiting ratio equals one.

**Proof check:** State the comparison series and verify its terms are non-negative where required. Conditional and absolute convergence have different rearrangement properties.

## Day 13: Power series and radius of convergence

**Learning outcomes:**
- Determine a power series' radius of convergence.
- Test endpoints separately.
- Explain termwise differentiation and integration within the open radius.

**Core study:**

A power series $\sum a_n(x-c)^n$ has a radius R such that it converges absolutely for |x-c|<R and diverges for |x-c|>R; endpoint behaviour must be checked independently. Within the interval of convergence, standard theorems permit termwise differentiation and integration.

**Worked example:**

For $\sum x^n/n$, n≥1, the ratio test gives radius R=1. At x=1 the harmonic series diverges; at x=-1 the alternating harmonic series converges conditionally. Thus the interval is [-1,1).

**Guided practice:** Find the radius of $\sum (x-2)^n/3^n$, then test both endpoints.

**Independent work:** Differentiate $\sum_{n=1}^\infty x^n/n$ within its radius of convergence and identify the resulting geometric series.

**Check:** Can the ratio test determine endpoint convergence when R is finite?

**Self-check answer:** Not from the radius alone; endpoints need separate tests.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; OpenStax Calculus Volume 2 (free online textbook; see book-page licence): https://openstax.org/details/books/calculus-volume-2.

**Evidence:** A complete radius-and-endpoint analysis.


**Second worked example — endpoint analysis:**

For Σ (x−2)^n/3^n, the ratio test gives radius R=3. The series converges absolutely when |x−2|<3 and diverges when |x−2|>3. At x=5, the series becomes Σ1, which diverges. At x=−1, it becomes Σ(−1)^n, whose terms do not tend to zero, so it also diverges. The interval of convergence is therefore (−1,5). The radius alone does not determine whether either endpoint is included.

**Why termwise operations are controlled:** Inside the open interval of convergence, a power series converges uniformly on every compact subinterval strictly inside the radius. This local uniform convergence supports termwise differentiation and integration under the relevant theorems. Endpoint behaviour can differ and must be analysed separately. Differentiating or integrating a formal series outside its convergence region is not justified by symbolic manipulation alone.

**Common misconception:** A power series may converge at one endpoint and diverge at the other. Always test each endpoint in the original series, not merely the ratio-test expression.

**Proof check:** Determine the radius from the correct limiting ratio or root test and examine endpoints separately. Convergence inside the radius says nothing by itself about boundary points.

## Day 14: Uniform convergence and interchange of limits

**Learning outcomes:**
- State the definition of uniform convergence.
- Use the Weierstrass M-test.
- Explain a consequence for continuity of a limit function.

**Core study:**

A sequence of functions f_n converges uniformly to f when one N works for every x in the domain. Pointwise convergence permits N to depend on x. The M-test proves uniform convergence when |f_n(x)|≤M_n for every x and the numerical series $\sum M_n$ converges. A uniform limit of continuous functions is continuous.

**Worked example:**

On [0,1], let f_n(x)=x^n. Pointwise, f_n(x) tends to 0 for x<1 and to 1 at x=1. The convergence is not uniform: for any n, the supremum of x^n over [0,1) is 1, so the error from the pointwise limit is not uniformly small.

**Guided practice:** Apply the M-test to $\sum x^n/2^n$ on [0,1].

**Independent work:** Explain why a uniform limit theorem matters when integrating or differentiating sequences of functions; identify the extra hypotheses required for differentiation.

**Check:** Does pointwise convergence preserve continuity?

**Self-check answer:** No; uniform convergence is a sufficient condition.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; OpenStax Calculus Volume 2 (free online textbook; see book-page licence): https://openstax.org/details/books/calculus-volume-2.

**Evidence:** A pointwise-versus-uniform comparison with a rigorous counterexample.


**Second worked example — the M-test:**

Consider Σ x^n/2^n on [0,1]. For every x in the interval, |x^n/2^n|≤1/2^n. Since Σ1/2^n converges, the Weierstrass M-test proves uniform convergence on [0,1]. Each partial sum is continuous, so the uniform limit is continuous. The series can also be summed as 1/(1−x/2) on this interval. The uniform bound controls the tail independently of x.

By contrast, f_n(x)=x^n on [0,1] converges pointwise to a function that is zero on [0,1) and one at x=1. The limit is discontinuous, whereas every f_n is continuous. This proves that pointwise limits need not preserve continuity and therefore illustrates why uniform convergence is a stronger hypothesis.

**Interchanging operations:** Uniform convergence can justify passage of a limit through an integral on a compact interval under standard hypotheses. Differentiation is more delicate: uniform convergence of f_n alone is not enough to conclude that derivatives converge to the derivative of the limit. A common theorem also requires convergence of derivatives at a point and suitable uniform convergence of the derivative sequence.

**Common misconception:** Do not interchange limits, integrals or derivatives merely because the expressions look similar. State the theorem and verify its exact hypotheses.

**Proof check:** State the domain on which convergence is uniform and justify any interchange of limit, integral or derivative. Pointwise convergence is insufficient.

## Day 15: Integrated sequence and series investigation

**Learning outcomes:**
- Select an appropriate convergence method.
- Compare analytic proof with numerical exploration.
- Communicate a complete convergence argument.

**Core study:**

A good convergence proof begins by identifying the object: a sequence, a numerical series or a function series. Then state the theorem and check every hypothesis. Numerical partial sums can reveal likely behaviour but cannot replace proof, especially when convergence is slow or cancellation is substantial.

**Worked example:**

Investigate $\sum_{n=1}^\infty(-1)^{n+1}/\sqrt n$. The terms decrease to zero, so the alternating-series test proves convergence. The absolute series $\sum1/\sqrt n$ diverges by the p-series test. The original series is therefore conditionally convergent.

**Guided practice:** Estimate the alternating-series remainder after N terms and explain how the first omitted term bounds its magnitude.

**Independent work:** Choose one series from a provided problem sheet, classify it as absolutely convergent, conditionally convergent or divergent, and include a proof plus a short computational check.

**Check:** What does the alternating-series remainder bound require?

**Self-check answer:** Decreasing nonnegative term magnitudes tending to zero.

**Study references:** MIT OpenCourseWare, 18.100B Real Analysis (free-to-read course materials; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; OpenStax Calculus Volume 2 (free online textbook; see book-page licence): https://openstax.org/details/books/calculus-volume-2.

**Evidence:** A two-page investigation with theorem selection, proof, numerical check and limitations.

---

**Second worked example — alternating-series error estimate:**

Let S=Σ(−1)^(n+1)/n. The alternating-series test establishes convergence because 1/n decreases to zero. The remainder after N terms satisfies |S−S_N|≤1/(N+1). To guarantee an absolute error below 0.001, it is sufficient to choose N so that 1/(N+1)<0.001, for example N=1000. This is a rigorous error bound, not an estimate inferred from two numerical partial sums.

Compare this with a conditionally convergent series whose terms do not decrease monotonically from the beginning. The alternating-series test may not apply until a finite initial segment is removed; that finite segment does not affect convergence, but the tail must satisfy the theorem's hypotheses. A numerical experiment should report both the partial sum and a mathematically justified remainder bound where available.

**Integrated proof strategy:** First test whether the terms tend to zero. If not, the series diverges immediately. If they do, inspect sign, monotonicity, comparison structure and ratio behaviour. Choose a test whose hypotheses can be proved. If a test is inconclusive, do not report it as a proof; choose another method or state that the investigation remains unresolved.

**Common misconception:** A small difference between two computed partial sums does not prove that the infinite tail is small. Use a theorem-based remainder estimate or a justified numerical error bound.


**Extended comparison — pointwise versus uniform convergence:** Let f_n(x)=x^n on [0,1]. For each fixed x<1, f_n(x) tends to 0, while f_n(1)=1; the pointwise limit is discontinuous at 1. Every f_n is continuous. If convergence were uniform, the uniform limit theorem would force the limit to be continuous, so convergence cannot be uniform. On [0,a] with 0≤a<1, however, sup |x^n|=a^n tends to zero, giving uniform convergence there.

**Quantifier discipline:** Pointwise convergence permits N to depend on both ε and x. Uniform convergence requires a single N for each ε that works for every x in the domain. Write these quantifiers explicitly before attempting a proof. The distinction determines whether limits may be interchanged with continuity, integration or other operations under the relevant hypotheses.

**Independent work:** Prove uniform convergence of f_n(x)=x^n on [0,a] for 0≤a<1 using the supremum norm. Then show why the same argument fails on [0,1]. State the exact supremum and its limit.

# Unit 4 — Differentiation, integration and synthesis


**Proof check:** Preserve the assumptions and error estimates for each sequence/series test. Explain why the chosen test applies and where it does not decide convergence.

## Day 16: Differentiability and the derivative as a limit

**Learning outcomes:**
- Derive a derivative from the difference quotient.
- Distinguish differentiability from continuity.
- Interpret the derivative as a local linear approximation.

**Core study:**

The derivative at a is $f'(a)=\lim_{h\to0}[f(a+h)-f(a)]/h$, if the limit exists. Differentiability implies continuity, but continuity does not imply differentiability. The derivative measures the best first-order linear approximation near a.

**Worked example:**

For f(x)=x², the difference quotient is $((a+h)^2-a^2)/h=2a+h$, which tends to 2a. Hence f'(a)=2a. At a=0, the tangent-line approximation is f(h)≈0+0h, but the quadratic remainder remains h².

**Guided practice:** Derive the derivative of f(x)=3x+2 from the definition, not by quoting the power rule.

**Independent work:** Prove that |x| is not differentiable at zero by comparing one-sided difference quotients.

**Check:** Does differentiability imply continuity?

**Self-check answer:** Yes; use f(a+h)-f(a)=h times the difference quotient.

**Study references:** MIT OpenCourseWare, 18.01SC Single Variable Calculus (free-to-read revision materials; verify item-level licence): https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** Two first-principles derivative proofs and one nondifferentiability argument.


**Second worked example — derivative from first principles:**

For f(x)=x³, the difference quotient at a is [(a+h)³−a³]/h. Expand the numerator: 3a²h+3ah²+h³. Divide by h to obtain 3a²+3ah+h². Taking h→0 gives f'(a)=3a². The derivation uses algebra and the limit definition; it does not assume the power rule that it is establishing for this example.

**Linear approximation:** If f is differentiable at a, then f(a+h)=f(a)+f'(a)h+o(h) as h→0. The remainder divided by h tends to zero. This is a local statement: it does not guarantee that the linear approximation remains accurate for large h. A numerical use should state the interval and estimate the remainder when a bound is needed.

**Common misconception:** A derivative existing at most points does not guarantee differentiability at every point. At a corner such as |x| at zero, the left and right difference quotients disagree. Differentiability implies continuity, but continuity alone is not sufficient.

**Proof check:** Return to the ε–δ definition when differentiability is not established by a standard theorem. A numerical slope is evidence for a conjecture, not a derivative proof.

## Day 17: Mean value theorem and Taylor approximation

**Learning outcomes:**
- Verify the hypotheses of Rolle's theorem and the mean value theorem.
- Use the theorem to bound function changes.
- Interpret Taylor's theorem and its remainder.

**Core study:**

The mean value theorem requires continuity on a closed interval and differentiability on its interior. It guarantees a point c where the average rate of change equals f'(c). Taylor's theorem approximates a sufficiently differentiable function by a polynomial and includes a remainder term; the remainder is essential when making an error claim.

**Worked example:**

For f(x)=x² on [1,3], the average rate of change is (9−1)/(3−1)=4. Since f'(x)=2x, c=2 satisfies f'(c)=4. This illustrates the theorem and its hypotheses.

**Guided practice:** Use the mean value theorem to prove $|\sin x-\sin y|\leq|x-y|$.

**Independent work:** Approximate e^0.1 by a second-degree Taylor polynomial and provide a justified upper bound on the remainder using a suitable derivative bound.

**Check:** Can the mean value theorem be used if f is discontinuous at an endpoint?

**Self-check answer:** No; continuity on the closed interval is required.

**Study references:** MIT OpenCourseWare, 18.01SC Single Variable Calculus (free-to-read revision materials; verify item-level licence): https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** A theorem-hypothesis checklist and one error-bounded approximation.


**Second worked example — Taylor remainder bound:**

Approximate e^0.1 by the degree-two Maclaurin polynomial P₂(x)=1+x+x²/2. At x=0.1, P₂=1.105. Taylor's theorem gives R₃=e^ξ x³/6 for some ξ between 0 and 0.1. Since e^ξ≤e^0.1<1.106, |R₃|≤1.106(0.1)³/6<0.000185. The polynomial value is therefore within this explicit bound of e^0.1. The bound is part of the approximation; reporting only 1.105 would not establish its accuracy.

**Hypothesis check:** The mean value theorem requires continuity on [a,b] and differentiability on (a,b). Rolle's theorem adds f(a)=f(b). Taylor's theorem requires the relevant derivatives to exist on an interval and a remainder theorem appropriate to the stated smoothness. If a function has a corner or discontinuity inside the interval, the standard theorem may not apply.

**Common misconception:** A Taylor polynomial is not automatically accurate because its degree is high. The error depends on the derivatives and the distance from the expansion point. State a remainder form and a bound whenever accuracy is claimed.

**Proof check:** State the interval and differentiability assumptions before applying the mean value theorem or Taylor's theorem. Include the remainder term and its bound.

## Day 18: Riemann integration and the fundamental theorem

**Learning outcomes:**
- Explain partitions, upper sums and lower sums.
- Recognise standard sufficient conditions for Riemann integrability.
- Apply the fundamental theorem of calculus with correct hypotheses.

**Core study:**

A bounded function on [a,b] is Riemann integrable when its upper and lower sums can be made arbitrarily close. Continuous functions on a closed bounded interval are Riemann integrable. The fundamental theorem connects differentiation and integration: under continuity assumptions, an antiderivative computes the definite integral.

**Worked example:**

For f(x)=x on [0,1], use an equal partition into n subintervals. The lower sum is $(n-1)/(2n)$ and the upper sum is $(n+1)/(2n)$; their difference is 1/n, tending to zero. The integral is therefore 1/2.

**Guided practice:** Repeat the upper/lower sum argument for f(x)=2x+1 on [0,1].

**Independent work:** Explain why a bounded function with a single jump discontinuity is Riemann integrable; sketch partitions that isolate the jump.

**Check:** Is every bounded function Riemann integrable?

**Self-check answer:** No; boundedness alone is insufficient.

**Study references:** MIT OpenCourseWare, 18.01SC Single Variable Calculus (free-to-read revision materials; verify item-level licence): https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** A Darboux-sum calculation and a written explanation of the theorem's hypotheses.


**Second worked example — a bounded jump discontinuity:**

Define f(x)=0 for 0≤x<1/2 and f(x)=1 for 1/2≤x≤1. The function is bounded and has one discontinuity. Partition [0,1] into intervals of width 1/n, choosing a partition point close to 1/2. All subintervals except the one containing the jump have equal upper and lower contributions. The difference between the total upper and lower sums is at most the width of the exceptional interval, which tends to zero as n increases. Therefore f is Riemann integrable, and its integral is 1/2.

**Fundamental theorem connection:** If f is continuous on [a,b] and F'=f, then ∫_a^b f(x)dx=F(b)−F(a). The continuity assumption guarantees the integral exists and supports the derivative-integral relationship. For more general integrable functions, versions of the theorem require more careful hypotheses; do not apply the simplest form without checking them.

**Common misconception:** A discontinuous function is not automatically non-integrable. Bounded functions with sufficiently small sets of discontinuities can be Riemann integrable. A single jump is a standard example.

**Proof check:** Distinguish integrability from continuity and state the hypotheses of the fundamental theorem. Verify the antiderivative and interval endpoints.

## Day 19: Improper integrals, numerical methods and error

**Learning outcomes:**
- Define an improper integral as a limit.
- Test a standard improper integral for convergence.
- Compare a numerical approximation with an analytic error bound.

**Core study:**

An integral over an unbounded interval or with an unbounded integrand is defined through a limit. The limit must exist and be finite for convergence. Numerical quadrature gives approximations; a responsible report identifies the method, mesh or tolerance, and an error estimate or limitation.

**Worked example:**

For p>1, $\int_1^\infty x^{-p}\,dx=\lim_{R\to\infty}[x^{1-p}/(1-p)]_1^R=1/(p-1)$. For p≤1, the limit diverges. This is the integral analogue of the p-series threshold.

**Guided practice:** Evaluate $\int_1^\infty1/x^2\,dx$ and $\int_1^\infty1/x\,dx$ from the definition.

**Independent work:** Approximate $\int_0^1e^{-x^2}\,dx$ using a numerical method of your choice. Compare two step sizes and explain why agreement is not itself a proof of accuracy.

**Check:** What makes an improper integral converge?

**Self-check answer:** The defining limit exists and is finite.

**Study references:** MIT OpenCourseWare, 18.01SC Single Variable Calculus (free-to-read revision materials; verify item-level licence): https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/; 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/.

**Evidence:** A limit-based convergence proof and a reproducible numerical notebook or hand calculation.


**Second worked example — convergence near a singular endpoint:**

Evaluate ∫₀¹ x^(−1/2)dx as an improper integral. By definition, it is lim as ε↓0 of ∫_ε^1 x^(−1/2)dx. The antiderivative is 2√x, so the expression is 2(1−√ε), which tends to 2. The integral converges even though the integrand is unbounded at zero. Compare ∫₀¹1/x dx=lim as ε↓0[ln x]_ε^1=lim as ε↓0(−ln ε), which diverges. The behaviour near the singularity determines convergence.

**Numerical error:** A quadrature result should state the rule, nodes or mesh, tolerance and error estimate. Refining the mesh and observing stable digits is useful evidence but not a proof unless supported by a convergence theorem or an a posteriori estimator. Near an endpoint singularity, a uniform mesh may converge slowly; a change of variables or an adaptive method may be more suitable. Report the transformation and its effect on the integrand.

**Common misconception:** An improper integral is not evaluated by substituting the singular endpoint directly into an antiderivative. The limit defining the integral must exist and be finite.

**Proof check:** Identify the improper endpoint or infinite interval and justify the limiting process. Numerical quadrature error is separate from convergence of the improper integral.

## Day 20: Capstone: prove, model, test and defend

**Learning outcomes:**
- Combine completeness, limits, compactness and calculus in one argument.
- Identify assumptions and counterexamples.
- Defend a proof orally and respond to a mathematical objection.

**Core study:** The extreme value theorem follows from continuity on a compact domain. In the usual metric on R, a closed bounded interval is compact. The theorem guarantees attainment, but it does not identify the maximising point; calculus can supply that additional information when differentiability assumptions hold.

**Capstone brief**

Let f:[a,b]→R be continuous. Prepare a short proof portfolio establishing that f is bounded and attains a maximum and minimum on [a,b]. Your argument must identify the compactness result being used and distinguish the extreme value theorem from the intermediate value theorem. Then select a concrete continuous function, calculate its extrema, and compare the theorem's guarantee with the explicit calculation.

**Required stages**
1. State the domain and codomain precisely.
2. Explain why [a,b] is compact in the usual metric.
3. State the extreme value theorem with its hypotheses.
4. Apply it to f without assuming a formula for the maximiser.
5. Work one example, including endpoint and critical-point checks.
6. Give a counterexample showing why compactness of the domain cannot simply be omitted.
7. Deliver a five-minute oral defence and answer two questions about hypotheses.

**Worked example:**

For f(x)=x²−2x on [−1,2], the derivative is 2x−2, so the only interior critical point is x=1. Evaluate f(−1)=3, f(1)=−1 and f(2)=0. The minimum is −1 and maximum is 3. The theorem guarantees extrema exist; the derivative calculation identifies their locations for this example.

**Guided practice:** Write a proof outline for the extreme value theorem application to a continuous function on [0,2]. Mark the exact step where compactness is used.

**Independent work:** Apply the same theorem to g(x)=x³−3x on [−2,2], calculate its extrema, and explain why the theorem guarantees existence before you differentiate.

**Check:** Why does continuity on a compact interval guarantee that a maximum and minimum are attained, rather than merely approached?

**Self-check answer:** The extreme value theorem states that a continuous real-valued function on a compact set attains both its maximum and minimum; compactness is the key hypothesis.

**Study references:** MIT OpenCourseWare 18.100B Real Analysis (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/; MIT OpenCourseWare 18.01SC Single Variable Calculus (revision): https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/.

**Assessment:** The proof, not merely the numerical answer, is the principal evidence.


**Evidence:** Submit the proof portfolio, model assumptions, numerical experiment, counterexample search and oral defence outline. Distinguish theorems proved from conjectures suggested by computation.
## Course assessment rubric

| Criterion | Weight | Full-credit evidence |
|---|---:|---|
| Definitions and hypotheses | 15% | Correct statements; no omitted domain or regularity assumptions |
| Proof structure | 25% | Logical sequence, justified inference and clear quantifiers |
| Technical execution | 20% | Correct calculations, inequalities and theorem application |
| Counterexamples and limitations | 15% | Relevant examples showing why assumptions matter |
| Mathematical communication | 15% | Legible notation, coherent exposition and oral defence |
| Reproducibility and integrity | 10% | Sources cited; computational checks reproducible and not misrepresented as proof |

**Suggested mastery threshold:** 70% overall, with no zero score in proof structure or technical execution. A learner below threshold receives targeted feedback and a reassessment task; completion clicks alone do not confer mastery.

## References and access notes

1. MIT OpenCourseWare, [18.100B Real Analysis, Fall 2020](https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/). Free-to-read course materials. Check each item's licence and attribution notice before reusing or redistributing it.
2. MIT OpenCourseWare, [18.901 Introduction to Topology, Fall 2004](https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/). Free-to-read course materials; useful for metric and topological foundations. Verify the depth of each selected lecture against this course's outcomes.
3. MIT OpenCourseWare, [18.01SC Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/). Free-to-read course materials for derivative and integral prerequisites/revision.
4. OpenStax, [Calculus Volume 1](https://openstax.org/details/books/calculus-volume-1), [Volume 2](https://openstax.org/details/books/calculus-volume-2), and [Volume 3](https://openstax.org/details/books/calculus-volume-3). Free online textbooks; OpenStax books are openly licensed under the stated Creative Commons terms on their book pages. These support calculus review but do not replace a real-analysis text for proof-based topics.
5. Stephen Abbott, *Understanding Analysis*, 2nd edition. Recommended supplementary textbook; generally paid or library access. Confirm edition and assigned sections through the learner's library catalogue rather than relying on an unverified page reference.

**Resource integrity:** Links above identify publisher or institutional landing pages, not a claim that every linked lecture covers every lesson. Instructors should record the exact lecture/chapter, access date and licence for each assigned item before publication. Do not label a resource open-licensed unless its specific licence has been checked.

## Faculty release checklist

- [ ] A mathematics faculty reviewer verifies all theorem statements, proofs and exercise solutions.
- [ ] A second reviewer independently solves every worked example and capstone.
- [ ] A lecturer checks prerequisite alignment and the 20-day workload.
- [ ] Accessibility review checks notation, screen-reader compatibility and text alternatives for diagrams.
- [ ] Resource links, edition details and licences are checked on the date of release.
- [ ] Assessment answers are stored separately from learner-facing prompts and revealed only after an attempt.
- [ ] The course is not labelled accredited or degree-equivalent without formal authority.

**Proof check:** Present the theorem, proof, counterexample or numerical experiment with its assumptions visible. A successful computation does not replace a proof of a general statement.
