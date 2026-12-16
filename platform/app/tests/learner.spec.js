import { test, expect } from "@playwright/test";

test("Nova opens with a programme progression map and learners can enrol", async ({ page }) => {
  const disciplines = ["Arts & Humanities","Biology","Business & Management","Chemistry","Computer Science","Engineering","Mathematics","Physics","Social Sciences"];
  const courses = disciplines.flatMap(discipline => Array.from({ length: 7 }, (_, index) => {
    const year = index + 1;
    const slug = discipline.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-year-" + year;
    const title = discipline === "Computer Science" && year === 4 ? "Computation and Language Engineering" : discipline + " Year " + year + " Programme";
    return {
      id: slug, slug, year, discipline, title,
      description: "A structured seven-year university pathway in " + discipline + ".",
      lessons: Array.from({ length: 20 }, (_, lessonIndex) => ({
        id: slug + "-lesson-" + (lessonIndex + 1),
        title: "Day " + (lessonIndex + 1) + ": " + discipline + " topic " + (lessonIndex + 1),
        summary: "Guided daily study.",
        body: "## Lesson content\\n\\nA worked lesson body for the programme test."
      }))
    };
  }));
  await page.route("**/api/courses", route => route.fulfill({ json: { courses } }));
  const coursesResponse = page.waitForResponse(response => response.url().endsWith("/api/courses") && response.ok());
  await page.goto("/");
  await coursesResponse;
  await page.locator(".sidebar nav").getByRole("button", { name: "Schools & programmes" }).click();
  await expect(page.getByRole("heading", { name: "Schools and programmes" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Proposed academic pathways" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bible Studies" })).toBeVisible();
  await expect(page.getByText(/complete lesson packs, qualified review and approval pending/i)).toBeVisible();
  await expect(page.locator(".programme-year-card")).toHaveCount(7);
  await expect(page.getByLabel("School / discipline")).toBeVisible();
  await page.getByLabel("School / discipline").selectOption("Computer Science");
  const course = page.locator(".programme-year-card").filter({ hasText: "Computation and Language Engineering" });
  await expect(course).toBeVisible();
  await course.getByRole("button", { name: "View classroom" }).click();
  await expect(page.getByRole("heading", { name: "Computation and Language Engineering" })).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Schools & programmes" }).click();
  await page.getByLabel("School / discipline").selectOption("Computer Science");
  const selectedCourse = page.locator(".programme-year-card").filter({ hasText: "Computation and Language Engineering" });
  await selectedCourse.getByRole("button", { name: "Enrol in this stage" }).click();
  await page.locator(".sidebar nav").getByRole("button", { name: "My learning" }).click();
  await expect(page.locator(".course-card").filter({ hasText: "Computation and Language Engineering" })).toBeVisible();
});

test("learner can use interactive digital-logic and calculus workspaces", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y1",
    slug: "year-1-programming-foundations",
    year: 1,
    title: "Programming Foundations",
    description: "Foundational Python, logic and calculus.",
    lessons: [
      { id: "lesson-logic", title: "Boolean algebra and truth tables", summary: "Evaluate Boolean gates.", body: "## Boolean logic\n\nPredict each gate output before testing." },
      { id: "lesson-calculus", title: "Calculus I for computing — functions, limits and continuity", summary: "Explore polynomial functions and derivatives.", body: "## Polynomial functions\n\nUse the power rule to derive a polynomial." }
    ]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Boolean algebra and truth tables" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Boolean gate simulator" })).toBeVisible();
  await page.getByLabel("Logic gate").selectOption("XOR");
  await page.locator(".logic-input button").first().click();
  await expect(page.locator(".logic-output")).toContainText("1 · HIGH");
  await page.getByRole("button", { name: /Calculus I for computing/ }).click();
  await expect(page.getByRole("heading", { name: "Polynomial and derivative workspace" })).toBeVisible();
  await page.getByLabel("Polynomial coefficients").fill("1, 0, -4, 1");
  await page.getByLabel("Evaluate at x").fill("2");
  await expect(page.locator(".math-results")).toContainText("f(2) = 1");
  await expect(page.locator(".math-results")).toContainText("f′(2) = 8");
});


test("learner can step through sorting algorithms and compare results", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y2",
    slug: "year-2-programming-data-structures",
    year: 2,
    title: "Programming and Data Structures",
    description: "Algorithms and data structures.",
    lessons: [{ id: "lesson-sort", title: "Sorting algorithms and complexity", summary: "Compare sorting procedures.", body: "## Sorting\n\nTrace each comparison and shift." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Sorting algorithms and complexity" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sorting algorithm visualizer" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Array state: 7, 3, 5, 1, 8" })).toBeVisible();
  await page.getByRole("button", { name: "Next step" }).click();
  await expect(page.getByRole("img", { name: "Array state: 3, 7, 5, 1, 8" })).toBeVisible();
  await page.getByLabel("Algorithm").selectOption("INSERTION");
  await page.getByRole("button", { name: "Show result" }).click();
  await expect(page.getByRole("img", { name: "Array state: 1, 3, 5, 7, 8" })).toBeVisible();
  await expect(page.locator(".algorithm-metrics")).toContainText("Sorted");
});


test("learner can compare CPU scheduling policies with a Gantt chart", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y3",
    slug: "year-3-operating-systems-networks",
    year: 3,
    title: "Operating Systems and Networks",
    description: "Processes, scheduling and systems.",
    lessons: [{ id: "lesson-scheduling", title: "CPU scheduling and deadlock analysis", summary: "Compare scheduling policies.", body: "## Scheduling\n\nCalculate waiting and turnaround times." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "CPU scheduling and deadlock analysis" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "CPU scheduling simulator" })).toBeVisible();
  await expect(page.getByRole("img", { name: "CPU schedule: P1 from 0 to 5; P2 from 5 to 8; P3 from 8 to 10" })).toBeVisible();
  await page.getByLabel("Scheduling policy").selectOption("SJF");
  await expect(page.getByRole("img", { name: "CPU schedule: P1 from 0 to 5; P3 from 5 to 7; P2 from 7 to 10" })).toBeVisible();
  await page.getByLabel("Scheduling policy").selectOption("RR");
  await page.getByRole("img", { name: "CPU schedule: P1 from 0 to 2; P2 from 2 to 4; P3 from 4 to 6; P1 from 6 to 8; P2 from 8 to 9; P1 from 9 to 10" }).waitFor();
  await expect(page.locator(".logic-table")).toContainText("Waiting");
});


test("learner can tokenize, parse and evaluate arithmetic expressions", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y4",
    slug: "year-4-computation-language-engineering",
    year: 4,
    title: "Computation and Language Engineering",
    description: "Formal languages and compilers.",
    lessons: [{ id: "lesson-compiler", title: "Compiler pipeline: lexing, parsing and ASTs", summary: "Build a recursive-descent parser.", body: "## Parsing\n\nRespect operator precedence and associativity." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Compiler pipeline: lexing, parsing and ASTs" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Lexer, parser and AST playground" })).toBeVisible();
  await expect(page.locator(".math-results")).toContainText("Evaluated result: 11.5");
  await expect(page.locator(".compiler-tokens")).toContainText("number");
  await page.getByLabel("Source expression").fill("2 * (3 +");
  await expect(page.getByRole("alert")).toContainText("Compile error");
});


test("learner can train and inspect a linear regression model", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y6",
    slug: "year-6-advanced-systems",
    year: 6,
    title: "Advanced Systems and Machine Learning",
    description: "Machine learning foundations.",
    lessons: [{ id: "lesson-ml", title: "Supervised learning: linear regression and gradient descent", summary: "Fit a linear model.", body: "## Gradient descent\n\nMinimise mean squared error." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Linear regression and gradient descent" }).first()).toBeVisible();
  await expect(page.locator(".math-results")).toContainText("Model: y =");
  await expect(page.locator(".math-results")).toContainText("Initial MSE:");
  await expect(page.locator(".math-plot svg")).toHaveAttribute("aria-label", "Training data and fitted linear regression line");
  await page.getByLabel("Learning rate").fill("0");
  await expect(page.getByText(/learning rate above 0/i)).toBeVisible();
});

test("assessment centre clearly requires an account", async ({ page }) => {
  await page.goto("/?view=classroom");
  await page.locator(".sidebar nav").getByRole("button", { name: /Assessments/ }).click();
  await expect(page.getByRole("heading", { name: "Sign in required" })).toBeVisible();
});


test("lesson references render as safe external links", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y1",
    slug: "year-1-programming-foundations",
    year: 1,
    title: "Programming Foundations",
    description: "Python foundations.",
    lessons: [{ id: "lesson-links", title: "Python names and objects", summary: "Inspect names and objects.", body: "## References\\n\\n[Python execution model](https://docs.python.org/3/reference/executionmodel.html)\\n\\nhttps://docs.python.org/3/library/dis.html" }]
  }] } }));
  await page.goto("/?view=classroom");
  const named = page.getByRole("link", { name: "Python execution model" });
  await expect(named).toHaveAttribute("href", "https://docs.python.org/3/reference/executionmodel.html");
  await expect(named).toHaveAttribute("rel", "noopener noreferrer");
  const raw = page.getByRole("link", { name: "https://docs.python.org/3/library/dis.html" });
  await expect(raw).toHaveAttribute("href", "https://docs.python.org/3/library/dis.html");
});


test("learner can query a relational database in the browser", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y2",
    slug: "year-2-programming-data-structures",
    year: 2,
    title: "Programming and Data Structures",
    description: "Relational data and database systems.",
    lessons: [{ id: "lesson-database", title: "Relational data and SQL transactions", summary: "Query a relational schema.", body: "## Relational data\\n\\nUse joins to connect related records." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "SQL query and relational-data lab" })).toBeVisible();
  await expect(page.getByLabel("SQL editor")).toHaveValue(/JOIN enrollments/);
  await page.getByRole("button", { name: "Run SQL" }).click();
  await expect(page.locator(".query-results tbody tr")).toHaveCount(5, { timeout: 30000 });
  await expect(page.locator(".query-results")).toContainText("Ama Mensah");
  await page.getByLabel("SQL editor").fill("SELECT COUNT(*) AS total FROM enrollments;");
  await page.getByRole("button", { name: "Run SQL" }).click();
  await expect(page.locator(".query-results")).toContainText("5", { timeout: 30000 });
});


test("learner can trace a TCP handshake and data acknowledgement", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y3",
    slug: "year-3-operating-systems-networks",
    year: 3,
    title: "Operating Systems, Deep Networks and Distributed Fabrics",
    description: "Systems and networking.",
    lessons: [{ id: "lesson-tcp", title: "TCP sockets, sequence numbers and acknowledgements", summary: "Trace a TCP exchange.", body: "## TCP\\n\\nTrack sequence and acknowledgement numbers." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "TCP handshake and sequence-number simulator" })).toBeVisible();
  await expect(page.locator(".saved-note")).toContainText("SYN");
  await page.getByRole("button", { name: "Next packet" }).click();
  await expect(page.locator(".saved-note")).toContainText("SYN, ACK");
  await page.getByRole("button", { name: "Next packet" }).click();
  await page.getByRole("button", { name: "Next packet" }).click();
  await expect(page.locator(".saved-note")).toContainText("120 bytes");
  await page.getByRole("button", { name: "Next packet" }).click();
  await expect(page.locator(".saved-note")).toContainText("1121");
});


test("learner can reason about Raft quorum under a network partition", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y3",
    slug: "year-3-operating-systems-networks",
    year: 3,
    title: "Operating Systems, Deep Networks and Distributed Fabrics",
    description: "Distributed systems.",
    lessons: [{ id: "lesson-raft", title: "Raft consensus, elections and replicated logs", summary: "Understand majority quorum.", body: "## Raft\\n\\nA majority is required to commit." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Raft election and log-replication simulator" })).toBeVisible();
  await page.getByLabel("Unavailable follower(s)").selectOption("A,C");
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByRole("button", { name: "Next step" }).click();
  await expect(page.locator(".saved-note").last()).toContainText("No leader");
  await page.getByRole("button", { name: "Next step" }).click();
  await expect(page.locator(".saved-note").last()).toContainText("No quorum");
  await page.getByLabel("Unavailable follower(s)").selectOption("C");
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByRole("button", { name: "Next step" }).click();
  await expect(page.locator(".saved-note").last()).toContainText("committed");
});


test("learner can resolve a simulated virtual-memory page fault", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y3",
    slug: "year-3-operating-systems-networks",
    year: 3,
    title: "Operating Systems, Deep Networks and Distributed Fabrics",
    description: "Virtual memory.",
    lessons: [{ id: "lesson-mmu", title: "MMU and virtual-memory address translation", summary: "Translate virtual addresses.", body: "## Address translation\\n\\nSplit the address into a page number and offset." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Virtual-memory address translation lab" })).toBeVisible();
  await page.getByRole("button", { name: "Translate address" }).click();
  await expect(page.locator(".saved-note").last()).toContainText("Page fault");
  await page.getByRole("button", { name: "Handle page fault and allocate frame" }).click();
  await expect(page.locator(".saved-note").last()).toContainText("Physical address: 2560");
  await page.getByRole("button", { name: "Translate address" }).click();
  await expect(page.locator(".saved-note").last()).toContainText("TLB lookup: MISS");
  await page.getByRole("button", { name: "Translate address" }).click();
  await expect(page.locator(".saved-note").last()).toContainText("TLB lookup: HIT");
});


test("learner can inspect TF-IDF statistics and ranked search results", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y3",
    slug: "year-3-operating-systems-networks",
    year: 3,
    title: "Operating Systems, Deep Networks and Distributed Fabrics",
    description: "Information retrieval.",
    lessons: [{ id: "lesson-tfidf", title: "TF-IDF ranking, term statistics and relevance", summary: "Rank a small corpus.", body: "## TF-IDF\\n\\nCompare term frequency and inverse document frequency." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "TF-IDF and document-ranking lab" })).toBeVisible();
  await page.getByLabel("Search query").fill("database SQL");
  await expect(page.locator(".search-ranking li").first()).toContainText("Database systems");
  await expect(page.locator(".lesson-table-wrap").first()).toContainText("database");
});


test("learner can execute a DFA and inspect acceptance", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y4",
    slug: "year-4-computation-language-engineering",
    year: 4,
    title: "Computation and Language Engineering",
    description: "Formal languages and automata.",
    lessons: [{ id: "lesson-dfa", title: "Automata and regular languages", summary: "Trace a finite automaton.", body: "## DFA\\n\\nA finite automaton recognizes a regular language." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Deterministic finite automaton (DFA) simulator" })).toBeVisible();
  await page.getByRole("button", { name: "Run to end" }).click();
  await expect(page.getByRole("status")).toContainText("Accepted");
  await page.getByLabel("Binary input string").fill("1100");
  await page.getByRole("button", { name: "Run to end" }).click();
  await expect(page.getByRole("status")).toContainText("Rejected");
});


test("learner can run Python experiments in a browser worker", async ({ page }) => {
  test.setTimeout(60000);
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y1",
    slug: "year-1-programming-foundations",
    year: 1,
    title: "Programming Foundations",
    description: "Python programming.",
    lessons: [
      { id: "lesson-intro", title: "Python environment and first program", summary: "Start Python.", body: "## Python\\n\\nRun a first program." },
      { id: "lesson-loops", title: "Loops, iteration and loop invariants", summary: "Repeat work safely.", body: "## Loops\\n\\nTrace an iteration." }
    ]
  }] } }));
  await page.goto("/?view=classroom");
  await page.getByRole("button", { name: /Loops, iteration and loop invariants/ }).click();
  await expect(page.getByRole("heading", { name: "Python practice console" })).toBeVisible();
  await page.getByLabel("Python editor").fill("print(2 + 3)");
  await page.getByRole("button", { name: "Run Python" }).click();
  await expect(page.locator(".lab-output")).toContainText("5", { timeout: 55000 });
});


test("learner can calculate a global DNA sequence alignment", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y7",
    slug: "year-7-specialisation-research",
    year: 7,
    title: "Specialisation and Research",
    description: "Advanced specialization pathways.",
    lessons: [{ id: "lesson-alignment", title: "TRACK-B · Day 1: Sequence alignment mathematics — global and local alignment", summary: "Align DNA sequences.", body: "## Sequence alignment\\n\\nUse dynamic programming to find an optimal alignment." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "DNA global sequence-alignment lab" })).toBeVisible();
  await expect(page.locator(".saved-note")).toContainText("One optimal alignment");
  await page.getByLabel("Sequence A (A, C, G, T)").fill("AAAA");
  await page.getByLabel("Sequence B (A, C, G, T)").fill("AAAT");
  await expect(page.locator(".algorithm-metrics")).toContainText("5");
  await expect(page.locator(".lesson-table-wrap table tbody tr")).toHaveCount(5);
});


test("learner can manipulate embedded register bits safely in a simulator", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y7",
    slug: "year-7-specialisation-research",
    year: 7,
    title: "Specialisation and Research",
    description: "Embedded systems.",
    lessons: [{ id: "lesson-register", title: "TRACK-C2 · Day 2: C and Rust embedded foundations — memory-mapped I/O and safe interfaces", summary: "Explore register bit masks.", body: "## Registers\\n\\nSet and clear register bits using masks." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "8-bit register and bit-mask simulator" })).toBeVisible();
  await page.getByLabel("Bit index (0 = least significant bit)").fill("1");
  await page.getByLabel("Operation").selectOption("set");
  await expect(page.locator(".saved-note").last()).toContainText("46");
  await page.getByLabel("Operation").selectOption("test");
  await page.getByLabel("Bit index (0 = least significant bit)").fill("2");
  await expect(page.getByRole("status")).toContainText("HIGH");
});


test("learner can build a defensive STRIDE threat register", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y7",
    slug: "year-7-specialisation-research",
    year: 7,
    title: "Specialisation and Research",
    description: "Security research.",
    lessons: [{ id: "lesson-threat", title: "TRACK-C1 · Day 1: Safe security research lab, authorisation and evidence handling", summary: "Model security threats.", body: "## Threat modelling\\n\\nIdentify trust boundaries and mitigations." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "STRIDE threat-modelling workspace" })).toBeVisible();
  await page.getByLabel("Likelihood (1–5)").selectOption("5");
  await page.getByLabel("Impact (1–5)").selectOption("5");
  await expect(page.locator(".algorithm-metrics")).toContainText("Critical");
  await page.getByRole("button", { name: "Add to threat register" }).click();
  await expect(page.getByRole("heading", { name: "Threat register (1)" })).toBeVisible();
  await expect(page.locator(".lesson-table-wrap")).toContainText("Information disclosure");
});


test("learner can compose 2D graphics transformations", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y7",
    slug: "year-7-specialisation-research",
    year: 7,
    title: "Specialisation and Research",
    description: "Interactive graphics.",
    lessons: [{ id: "lesson-graphics", title: "TRACK-C3 · Day 1: Graphics pipeline foundations — geometry, rasterization and shaders", summary: "Apply affine transformations.", body: "## Graphics pipeline\\n\\nCompose scale, rotation and translation matrices." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "2D affine transformation workspace" })).toBeVisible();
  await expect(page.locator(".algorithm-metrics")).toContainText("Transformed x");
  await expect(page.locator(".algorithm-metrics")).toContainText("3.0000");
  await expect(page.locator(".algorithm-metrics")).toContainText("6.0000");
});


test("study completion is separate from instructor-reviewed mastery evidence", async ({ page }) => {
  let evidenceStatus = "SUBMITTED";
  let savedEvidence = null;
  let studyCompleted = false;
  await page.addInitScript(() => {
    localStorage.setItem("nova_token", "test-learner-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" }));
  });
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user: { id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" } } }));
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y1",
    slug: "year-1-programming-foundations",
    year: 1,
    title: "Programming Foundations",
    description: "Python programming.",
    lessons: [
      { id: "lesson-intro", title: "Python environment and first program", summary: "Start Python.", body: "## Python\\n\\nRun a first program." },
      { id: "lesson-loops", title: "Loops, iteration and loop invariants", summary: "Repeat work safely.", body: "## Loops\\n\\nTrace an iteration." }
    ]
  }] } }));
  await page.route("**/api/me/courses", route => route.fulfill({ json: { enrollments: [{ course: { slug: "year-1-programming-foundations" } }] } }));
  await page.route("**/api/me/progress", route => route.fulfill({ json: { progress: studyCompleted ? [{ completed: true, lesson: { id: "lesson-loops", position: 2, course: { slug: "year-1-programming-foundations" } } }] : [] } }));
  await page.route("**/api/me/dashboard", route => route.fulfill({ json: { courseProgress: [], submissions: [], quizAttempts: [], mastered: [], evidence: savedEvidence ? [{ id: savedEvidence.id, status: evidenceStatus, lesson: { id: "lesson-loops", title: "Loops, iteration and loop invariants", course: { title: "Programming Foundations", year: 1 } }, kind: "PRACTICAL", submittedAt: new Date().toISOString() }] : [] } }));
  await page.route("**/api/me/evidence", route => route.fulfill({ json: { evidence: savedEvidence ? [{ ...savedEvidence, status: evidenceStatus, lesson: { id: "lesson-loops" } }] : [] } }));
  await page.route("**/api/lessons/lesson-loops/assessment", route => route.fulfill({ json: { assessment: null, mastery: null, evidenceRequired: true, masteryThreshold: 80, evidence: [] } }));
  await page.route("**/api/lessons/lesson-loops/evidence", route => route.fulfill({ json: { evidence: savedEvidence || (savedEvidence = { id: "evidence-1", lesson: { id: "lesson-loops" }, kind: "PRACTICAL", content: "Implemented an iteration example, explained the invariant and supplied a passing test.", status: "SUBMITTED", submittedAt: new Date().toISOString() }) } }));
  await page.route("**/api/courses/year-1-programming-foundations/lessons/2/complete", async route => {
    studyCompleted = route.request().method() === "POST";
    await route.fulfill({ json: { progress: { completed: studyCompleted } } });
  });
  await page.goto("/?view=classroom");
  await page.getByRole("button", { name: /Loops, iteration and loop invariants/ }).click();

  const completionButton = page.getByRole("button", { name: /Mark lesson complete/ });
  await expect(completionButton).toBeEnabled();
  await completionButton.click();
  await expect(page.locator(".lesson-row.selected")).toContainText("Completed");

  await page.getByPlaceholder(/Describe what you built or solved/).fill("Implemented an iteration example, explained the invariant and supplied a passing test.");
  await page.getByRole("button", { name: "Submit for review" }).click();
  await expect(page.getByText(/submitted for instructor review/i)).toBeVisible();

  evidenceStatus = "ACCEPTED";
  await page.getByRole("button", { name: "Refresh review status" }).click();
  await expect(page.getByRole("button", { name: "Refresh review status" })).toHaveCount(0);
  await expect(page.getByText(/PRACTICAL · ACCEPTED/)).toBeVisible();
  await expect(page.locator(".lesson-row.selected")).toContainText("Completed");
});

test("learner private-files screen uses authenticated API transfer endpoints", async ({ page }) => {
  let uploaded = false;
  const asset = { id: "file-1", fileName: "sample.txt", contentType: "text/plain", sizeBytes: 21, createdAt: new Date().toISOString() };
  await page.addInitScript(() => {
    localStorage.setItem("nova_token", "test-learner-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" }));
  });
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user: { id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" } } }));
  await page.route("**/api/me/courses", route => route.fulfill({ json: { enrollments: [] } }));
  await page.route("**/api/me/progress", route => route.fulfill({ json: { progress: [] } }));
  await page.route("**/api/me/dashboard", route => route.fulfill({ json: { courseProgress: [], submissions: [], quizAttempts: [], evidence: [] } }));
  await page.route("**/api/me/certificates", route => route.fulfill({ json: { certificates: [] } }));
  await page.route("**/api/files**", route => {
    const path = new URL(route.request().url()).pathname;
    const method = route.request().method();
    if (path === "/api/files" && method === "POST") return route.fulfill({ json: { asset } });
    if (path === "/api/files") return route.fulfill({ json: { assets: uploaded ? [asset] : [] } });
    if (path === "/api/files/file-1/content" && method === "PUT") { uploaded = true; return route.fulfill({ json: { ok: true } }); }
    if (path === "/api/files/file-1/content") return route.fulfill({ status: 200, contentType: "text/plain", body: "Nova file upload test" });
    if (path === "/api/files/file-1" && method === "DELETE") { uploaded = false; return route.fulfill({ json: { ok: true } }); }
    return route.fulfill({ status: 404, json: { error: "Unexpected private-file test route." } });
  });
  await page.goto("/?view=classroom");
  await page.evaluate(() => {
    localStorage.setItem("nova_token", "test-learner-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" }));
  });
  await page.reload();
  await expect(page.getByText("Authenticated account")).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "My learning" }).click();
  await expect(page.locator(".panel-title").filter({ hasText: "Private files" })).toBeVisible();
  await page.getByLabel("Choose a file").setInputFiles({ name: "sample.txt", mimeType: "text/plain", buffer: Buffer.from("Nova file upload test") });
  await expect(page.getByRole("status")).toContainText("File uploaded and verified");
  await expect(page.getByText("sample.txt")).toBeVisible();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("sample.txt");
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByRole("status")).toContainText("File deleted from private storage");
  await expect(page.getByText("No private files uploaded yet.")).toBeVisible();
});

test("learner can attempt an enrolled programme quiz and review explanations", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("nova_token", "test-learner-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" }));
  });
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user: { id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" } } }));
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{ id: "course-y1", slug: "year-1-programming-foundations", year: 1, title: "Programming Foundations", description: "Python and logic.", lessons: [{ id: "lesson-1", title: "Python environment and first program", summary: "Run Python.", body: "## Python\n\nRun a program." }] }] } }));
  await page.route("**/api/me/courses", route => route.fulfill({ json: { enrollments: [{ course: { slug: "year-1-programming-foundations" } }] } }));
  await page.route("**/api/me/progress", route => route.fulfill({ json: { progress: [] } }));
  await page.route("**/api/me/dashboard", route => route.fulfill({ json: { courseProgress: [], submissions: [], quizAttempts: [], evidence: [] } }));
  await page.route("**/api/courses/year-1-programming-foundations", route => route.fulfill({ json: { course: { assignments: [] } } }));
  await page.route("**/api/courses/year-1-programming-foundations/quizzes", route => route.fulfill({ json: { quizzes: [{
    id: "quiz-1", title: "Year 1 Mastery Check", description: "A short formative check.", maxAttempts: null,
    questions: [{ id: "question-1", prompt: "Which statement is true?", options: ["A correct answer", "A distractor"], points: 2, position: 1 }]
  }] } }));
  await page.route("**/api/quizzes/quiz-1/attempts", route => route.fulfill({ status: 201, json: { attempt: {
    id: "attempt-1", score: 2, totalPoints: 2,
    answers: [{ id: "answer-1", answer: "A correct answer", isCorrect: true, question: { prompt: "Which statement is true?", correctAnswer: "A correct answer", explanation: "The correct option follows from the definition taught in the lesson.", position: 1 } }]
  } } }));
  await page.goto("/?view=classroom");
  await expect(page.getByText("Authenticated account")).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Assessments" }).click();
  await expect(page.getByRole("heading", { name: "Quizzes and assignments" })).toBeVisible();
  await expect(page.getByText("Year 1 Mastery Check")).toBeVisible();
  await page.getByLabel("A correct answer").check();
  await page.getByRole("button", { name: "Submit quiz" }).click();
  await expect(page.getByText(/Quiz submitted\. Score: 2 \/ 2/)).toBeVisible();
  await expect(page.getByText("Correct answer: A correct answer")).toBeVisible();
  await expect(page.getByText(/The correct option follows from the definition/)).toBeVisible();
});

test("Physics pathway provides a working projectile-motion workspace", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "physics-foundations", slug: "physics-foundations", year: 1, discipline: "Physics",
    title: "Physics Foundations", description: "Mechanics, waves and electromagnetism.",
    lessons: [{ id: "physics-1", title: "Projectile motion and vectors", summary: "Resolve launch velocity into components.", body: "## Projectile motion\n\nAssume constant gravity and negligible air resistance." }]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Projectile motion and vectors" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Model, calculate and check physical predictions" })).toBeVisible();
  await expect(page.locator(".physics-results")).toContainText("Horizontal range");
  await expect(page.locator(".physics-results")).toContainText("35.312");
  await page.getByLabel("Launch speed (m/s)").fill("10");
  await expect(page.locator(".physics-results")).toContainText("8.828");
});

test("learner can attach a private document and submit an assignment without text", async ({ page }) => {
  const asset = { id: "assignment-file-1", fileName: "solution.pdf", contentType: "application/pdf", sizeBytes: 12, createdAt: new Date().toISOString() };
  let submittedBody = null;
  await page.addInitScript(() => {
    localStorage.setItem("nova_token", "test-learner-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" }));
  });
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user: { id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" } } }));
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{ id: "y1", slug: "year-1-programming-foundations", year: 1, title: "Programming Foundations", description: "Foundations.", lessons: [] }] } }));
  await page.route("**/api/me/courses", route => route.fulfill({ json: { enrollments: [{ course: { slug: "year-1-programming-foundations" } }] } }));
  await page.route("**/api/me/progress", route => route.fulfill({ json: { progress: [] } }));
  await page.route("**/api/me/dashboard", route => route.fulfill({ json: { courseProgress: [], submissions: [], quizAttempts: [], evidence: [] } }));
  await page.route("**/api/courses/year-1-programming-foundations", route => route.fulfill({ json: { course: { assignments: [{ id: "assignment-1", title: "Practical report", instructions: "Upload your completed report.", maxPoints: 100, dueAt: null }] } } }));
  await page.route("**/api/courses/year-1-programming-foundations/quizzes", route => route.fulfill({ json: { quizzes: [] } }));
  await page.route("**/api/files", async route => route.request().method() === "POST" ? route.fulfill({ status: 201, json: { asset } }) : route.fulfill({ json: { assets: [] } }));
  await page.route("**/api/files/assignment-file-1/content", route => route.fulfill({ status: 201, json: { uploaded: true, asset } }));
  await page.route("**/api/assignments/assignment-1/submissions", async route => { submittedBody = route.request().postDataJSON(); return route.fulfill({ status: 201, json: { submission: { id: "submission-1" } } }); });
  await page.goto("/?view=classroom");
  await expect(page.getByText("Authenticated account")).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Assessments" }).click();
  await expect(page.getByText("Practical report")).toBeVisible();
  await page.getByLabel(/Attach files/).setInputFiles({ name: "solution.pdf", mimeType: "application/pdf", buffer: Buffer.from("Nova PDF file") });
  await expect(page.getByText("solution.pdf")).toBeVisible();
  await page.getByRole("button", { name: "Submit assignment" }).click();
  await expect(page.getByRole("status")).toContainText("Assignment submitted successfully");
  expect(submittedBody).toEqual({ content: "", attachmentIds: ["assignment-file-1"] });
});

test("authenticated students can send a support request from the Help button", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("nova_token", "test-learner-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" }));
  });
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user: { id: "learner-1", name: "Test Learner", email: "learner@example.test", role: "LEARNER" } } }));
  await page.route("**/api/me/courses", route => route.fulfill({ json: { enrollments: [] } }));
  await page.route("**/api/me/progress", route => route.fulfill({ json: { progress: [] } }));
  await page.route("**/api/me/dashboard", route => route.fulfill({ json: { courseProgress: [], submissions: [], quizAttempts: [], evidence: [] } }));
  await page.route("**/api/support", async route => {
    const body = route.request().postDataJSON();
    expect(body.subject).toBe("Upload problem");
    expect(body.category).toBe("UPLOAD");
    return route.fulfill({ status: 201, json: { ticket: { id: "ticket-123", category: "UPLOAD", subject: "Upload problem", status: "OPEN", priority: "NORMAL" }, emailQueued: false, message: "Your request is saved in Nova's private support queue. Email forwarding is optional and is not configured." } });
  });
  await page.goto("/?view=classroom");
  await expect(page.getByText("Authenticated account")).toBeVisible();
  await page.getByRole("button", { name: "Help" }).click();
  await page.getByLabel("Concern category").selectOption("UPLOAD");
  await page.getByLabel("Subject").fill("Upload problem");
  await page.getByLabel("Message").fill("I cannot upload my assignment document to the course.");
  await page.getByRole("button", { name: "Send to Nova" }).click();
  await expect(page.getByRole("status")).toContainText("ticket-123");
});


test("Year 7 learners can navigate the common core and specialist track views", async ({ page }) => {
  const common = Array.from({ length: 20 }, (_, i) => ({
    id: `common-${i + 1}`,
    title: `CS-COMMON-RESEARCH-CAPSTONE · Day ${i + 1} — Research core topic ${i + 1}`,
    summary: "Shared research and capstone preparation.",
    body: "## Research core\\n\\nDevelop a reproducible research plan."
  }));
  const tracks = ["TRACK-A", "TRACK-B", "TRACK-C1", "TRACK-C2", "TRACK-C3"].flatMap(track =>
    Array.from({ length: 10 }, (_, i) => ({
      id: `${track}-${i + 1}`,
      title: `${track} · Day ${i + 1}: Specialist topic ${i + 1}`,
      summary: "Specialist pathway lesson.",
      body: "## Specialist study\\n\\nApply the pathway methods."
    }))
  );
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "cs-year-7",
    slug: "year-7-specialisation-research",
    year: 7,
    discipline: "Computer Science",
    title: "Specialisation and Research",
    description: "Common capstone core and specialist pathways.",
    lessons: [...common, ...tracks]
  }] } }));
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: "Schools & programmes" }).click();
  const programme = page.locator(".programme-year-card").filter({ hasText: "Specialisation and Research" });
  await expect(programme).toBeVisible();
  await programme.getByRole("button", { name: "View classroom" }).click();
  await expect(page.getByRole("heading", { name: "Explore the shared core and specialist tracks" })).toBeVisible();
  await expect(page.locator(".lesson-list").getByRole("button", { name: /Research core topic 1/ }).first()).toBeVisible();
  await expect(page.locator(".lesson-list")).toContainText("20 in view");
  await page.getByLabel("Year 7 specialisation pathway").selectOption("TRACK-B");
  await expect(page.locator(".lesson-list").getByRole("button", { name: /TRACK-B · Day 1/ }).first()).toBeVisible();
  await expect(page.locator(".lesson-list")).toContainText("10 in view");
  await expect(page.locator(".lesson-list").getByRole("button", { name: /Research core topic 1/ })).toHaveCount(0);
});

test("programme progression loads metadata first and retrieves full lessons on demand", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "mathematics-foundations",
    slug: "mathematics-foundations",
    year: 1,
    discipline: "Mathematics",
    title: "Mathematical Sciences Foundations",
    description: "Foundational mathematical reasoning.",
    lessons: [{ id: "math-lesson-1", title: "Sets and statements", summary: "Use set notation and logical statements.", position: 1 }]
  }] } }));
  await page.route("**/api/courses/mathematics-foundations", route => route.fulfill({ json: { course: {
    id: "mathematics-foundations",
    slug: "mathematics-foundations",
    year: 1,
    discipline: "Mathematics",
    title: "Mathematical Sciences Foundations",
    lessons: [{ id: "math-lesson-1", title: "Sets and statements", summary: "Use set notation and logical statements.", body: "## Full lesson\\n\\nFull mathematical lesson content was loaded lazily after the programme was opened.", position: 1 }]
  } } }));
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: "Schools & programmes" }).click();
  await page.getByLabel("School / discipline").selectOption("Mathematics");
  const programme = page.locator(".programme-year-card").filter({ hasText: "Mathematical Sciences Foundations" });
  await expect(programme).toBeVisible();
  await programme.getByRole("button", { name: "View classroom" }).click();
  await expect(page.getByRole("heading", { name: "Sets and statements" })).toBeVisible();
  await expect(page.getByText("Full mathematical lesson content was loaded lazily after the programme was opened.")).toBeVisible();
});

test("administrator can review and withdraw a learner enrolment without bypassing completion rules", async ({ page }) => {
  let enrollmentStatus = "ACTIVE";
  const course = { id: "course-admin-1", slug: "computer-science-year-1", year: 1, discipline: "Computer Science", title: "Computer Science Year 1 Programme", description: "Foundations.", lessons: [] };
  const enrollment = () => ({
    id: "enrollment-admin-1", status: enrollmentStatus, enrolledAt: "2026-12-01T10:00:00.000Z", completedAt: null,
    user: { id: "learner-admin-1", name: "Ama Learner", email: "ama@example.test" },
    course: { id: course.id, slug: course.slug, title: course.title, discipline: course.discipline, year: course.year }
  });
  await page.addInitScript(() => {
    localStorage.setItem("nova_token", "test-admin-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "admin-1", name: "Nova Administrator", email: "admin@example.test", role: "ADMIN" }));
  });
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user: { id: "admin-1", name: "Nova Administrator", email: "admin@example.test", role: "ADMIN" } } }));
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [course] } }));
  await page.route("**/api/instructor/courses", route => route.fulfill({ json: { courses: [course] } }));
  await page.route("**/api/admin/users**", route => route.fulfill({ json: { users: [{ id: "instructor-1", name: "Dr. Instructor", email: "instructor@example.test", role: "INSTRUCTOR", createdAt: "2026-11-01T10:00:00.000Z" }], nextCursor: null } }));
  await page.route("**/api/admin/audit-events**", route => route.fulfill({ json: { events: [] } }));
  await page.route("**/api/admin/courses/course-admin-1/instructors", route => route.fulfill({ json: { assignments: [] } }));
  await page.route("**/api/admin/enrollments**", async route => {
    if (route.request().method() === "PATCH") {
      const body = route.request().postDataJSON();
      enrollmentStatus = body.status;
      await route.fulfill({ json: { enrollment: enrollment() } });
      return;
    }
    await route.fulfill({ json: { enrollments: [enrollment()], nextCursor: null } });
  });
  await page.route("**/api/admin/enrollments/*/status", async route => {
    if (route.request().method() !== "PATCH") return route.fallback();
    const body = route.request().postDataJSON();
    enrollmentStatus = body.status;
    await route.fulfill({ json: { enrollment: enrollment() } });
  });

  await page.goto("/");
  await page.getByRole("button", { name: /Admin console/ }).evaluate(element => element.click());
  await expect(page.getByRole("heading", { name: "Admin console" })).toBeVisible();
  await expect(page.getByText("Course instructor allocation")).toBeVisible();
  await expect(page.getByText("Learner enrolment oversight")).toBeVisible();
  await expect(page.getByText("Ama Learner")).toBeVisible();
  await expect(page.getByText("ACTIVE", { exact: true })).toBeVisible();
  page.on("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Withdraw" }).click();
  await expect(page.locator("span.status-pill.status-withdrawn")).toBeVisible();
  await expect(page.getByText("Learner withdrawn from the programme.")).toBeVisible();
  await page.getByRole("button", { name: "Reactivate" }).click();
  await expect(page.getByText("ACTIVE", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Course management/ }).click();
  await expect(page.getByRole("heading", { name: "Course management" })).toBeVisible();
});


test("new learner completes first-time onboarding and reaches the classroom", async ({ page }) => {
  let savedProfile = null;
  await page.addInitScript(() => {
    localStorage.setItem("nova_token", "test-onboarding-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "learner-onboarding-1", name: "Ama Student", email: "ama.student@example.test", role: "LEARNER" }));
  });
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user: { id: "learner-onboarding-1", name: "Ama Student", email: "ama.student@example.test", role: "LEARNER" } } }));
  await page.route("**/api/me/profile", async route => {
    if (route.request().method() === "PUT") {
      savedProfile = route.request().postDataJSON();
      await route.fulfill({ json: { onboardingRequired: false, profile: { ...savedProfile, completedAt: "2026-12-14T12:00:00.000Z" } } });
      return;
    }
    await route.fulfill({ json: { profile: null, onboardingRequired: true } });
  });
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{ id: "y1", slug: "year-1-programming-foundations", year: 1, discipline: "Computer Science", title: "Programming Foundations", description: "Foundational computing.", lessons: [{ id: "lesson-1", title: "Python foundations", summary: "Start programming.", body: "## Python\\n\\nWrite a first program." }] }] } }));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Your learning starting point" })).toBeVisible();
  await expect(page.getByText("Ama Student", { exact: true })).toBeVisible();
  await page.getByLabel("Faculty or discipline of interest").selectOption("Computer Science");
  await page.getByLabel("Your main learning goal").selectOption("CAREER_DEVELOPMENT");
  await page.getByLabel("Your current experience").selectOption("BEGINNER");
  await page.getByLabel("Study time available each week").selectOption("7");
  await page.getByLabel("How you prefer to learn").selectOption("HANDS_ON");
  await page.getByLabel("Time zone (optional)").fill("Africa/Accra");
  await page.getByRole("button", { name: "Save my learning preferences" }).click();
  await expect(page.getByRole("heading", { name: "Programming Foundations" })).toBeVisible();
  expect(savedProfile).toMatchObject({ intendedFaculty: "Computer Science", learningGoal: "CAREER_DEVELOPMENT", experienceLevel: "BEGINNER", weeklyStudyHours: 7, preferredLearningStyle: "HANDS_ON", timezone: "Africa/Accra" });
});


test("assigned instructor can independently approve another lecturer's graded submission", async ({ page }) => {
  let pending = true;
  const course = { id: "moderation-course-1", slug: "moderation-course", year: 2, discipline: "Engineering", title: "Engineering Design Studio", description: "Design.", lessons: [] };
  const submission = {
    id: "moderation-submission-1", content: "A documented practical solution with test results.", score: 8, moderationStatus: "PENDING",
    learner: { id: "learner-1", name: "Ama Student", email: "ama@example.test" },
    grader: { id: "grader-1", name: "Dr. Original Marker", email: "grader@example.test" },
    assignment: { id: "assignment-1", title: "Design report", maxPoints: 10, course: { id: course.id, title: course.title, discipline: course.discipline, year: course.year } },
    attachments: []
  };
  await page.addInitScript(() => {
    localStorage.setItem("nova_token", "test-moderator-token");
    localStorage.setItem("nova_user", JSON.stringify({ id: "moderator-1", name: "Dr. Second Marker", email: "moderator@example.test", role: "INSTRUCTOR" }));
  });
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user: { id: "moderator-1", name: "Dr. Second Marker", email: "moderator@example.test", role: "INSTRUCTOR" } } }));
  await page.route("**/api/instructor/courses", route => route.fulfill({ json: { courses: [course] } }));
  await page.route("**/api/instructor/moderation", route => route.fulfill({ json: { submissions: pending ? [submission] : [] } }));
  await page.route("**/api/instructor/submissions/moderation-submission-1/moderation", async route => {
    const body = route.request().postDataJSON();
    expect(body.decision).toBe("APPROVE");
    expect(body.feedback.length).toBeGreaterThanOrEqual(20);
    pending = false;
    await route.fulfill({ json: { submission: { ...submission, moderationStatus: "APPROVED", moderatedById: "moderator-1", moderationFeedback: body.feedback } } });
  });
  await page.route("**/api/instructor/evidence", route => route.fulfill({ json: { evidence: [] } }));
  await page.route("**/api/instructor/submissions", route => route.fulfill({ json: { submissions: [] } }));

  await page.goto("/");
  await page.getByRole("button", { name: /Course management/ }).click();
  await expect(page.getByText("Independent lecturer moderation")).toBeVisible();
  await expect(page.getByText("Dr. Original Marker")).toBeVisible();
  await page.getByLabel("Independent moderation rationale").fill("The published rubric has been applied consistently and the score is supported by the submitted evidence.");
  await page.getByRole("button", { name: "Approve grade" }).click();
  await expect(page.getByText("Independent moderation approved. The grade is now released to the learner.")).toBeVisible();
});


test("discussion agreement and student conduct policy are readable inside Nova without GitHub", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [] } }));
  await page.route("**/api/forums", route => route.fulfill({ json: { categories: [] } }));
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: "Community forums" }).click();

  const charter = page.locator(".community-charter");
  await expect(charter.getByText("Nova Discussion Usage Agreement & Student Conduct Policy")).toBeVisible();
  await expect(charter.getByText(/Policy version: 2026-12-14/)).toBeVisible();
  await expect(charter.getByRole("heading", { name: "2. Student and participant code of conduct" })).toBeVisible();
  await expect(charter.getByText(/Do not harass, bully, threaten/)).toBeVisible();
  await expect(charter.getByRole("heading", { name: "4. Reporting a concern" })).toBeVisible();
  await expect(charter.getByRole("heading", { name: "6. Appeals and review" })).toBeVisible();
  await expect(charter.getByRole("heading", { name: "9. Current community controls and service boundaries" })).toBeVisible();
  await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);
  await expect(page.getByText("Sign in to accept the policy and participate.")).toBeVisible();
});


test("Language Learning Centre is visible and clearly marks pilot programmes awaiting review", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [] } }));
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: "Language centre" }).click();
  await expect(page.getByRole("heading", { name: "Language Learning Centre" })).toBeVisible();
  await expect(page.getByText("French", { exact: true })).toBeVisible();
  await expect(page.getByText("Arabic", { exact: true })).toBeVisible();
  await expect(page.getByText("Mandarin", { exact: true })).toBeVisible();
  await expect(page.getByText(/enrolment remains disabled until the review/i)).toBeVisible();
  await expect(page.getByText("Professional communication and AI-era language practice")).toBeVisible();
  await expect(page.getByText(/Blueprint prepared · review pending/)).toBeVisible();
});

test("Arabic lesson text is rendered with bidirectional language semantics and local speaking practice", async ({ page }) => {
  const course = {
    id: "language-arabic-msa",
    slug: "language-arabic-msa",
    year: 1,
    discipline: "Language Learning Centre",
    title: "Arabic — Modern Standard Arabic Foundation",
    description: "A reviewed foundation pathway.",
    lessons: [{
      id: "arabic-lesson-1",
      title: "Day 1: Arabic varieties and writing direction",
      summary: "Recognise Arabic script.",
      body: "## Script practice\n\nThe phrase أنا طالبٌ uses Arabic script and is read right-to-left."
    }]
  };
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [course] } }));
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: "Language centre" }).click();
  await page.locator(".course-card").getByRole("button", { name: "View programme" }).click();
  await expect(page.locator('bdi[dir="rtl"][lang="ar"]').first()).toBeVisible();
  await expect(page.locator(".lesson-markdown")).toContainText("أنا طالبٌ");
  await expect(page.locator(".pronunciation-practice .panel-title")).toContainText("Speaking practice");
  await expect(page.getByRole("button", { name: "Start recording" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Play device-generated speech" })).toBeVisible();
  await expect(page.getByLabel(/Phrase to practise/)).toBeVisible();
  await expect(page.getByText(/does not .*send audio to Nova/i)).toBeVisible();
});


test("Mandarin lesson text preserves simplified Chinese language tags and speaking practice", async ({ page }) => {
  const course = {
    id: "language-mandarin-beginner",
    slug: "language-mandarin-beginner",
    year: 1,
    discipline: "Language Learning Centre",
    title: "Mandarin Chinese — Beginner Foundation",
    description: "A beginner Standard Mandarin pathway.",
    lessons: [{
      id: "mandarin-lesson-1",
      title: "Day 1: Mandarin and Pinyin",
      summary: "Recognise Pinyin and characters.",
      body: "## Greetings\n\n你好 (nǐ hǎo) is a common greeting."
    }]
  };
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [course] } }));
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: "Language centre" }).click();
  await page.locator(".course-card").getByRole("button", { name: "View programme" }).click();
  await expect(page.locator('span[lang="zh-Hans"]').first()).toBeVisible();
  await expect(page.locator(".lesson-markdown")).toContainText("你好");
  await expect(page.getByRole("button", { name: "Start recording" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Play device-generated speech" })).toBeVisible();
  await expect(page.getByLabel(/Phrase to practise/)).toBeVisible();
});



test("physics workspace rejects undefined and physically invalid inputs", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "physics-year-1",
    slug: "physics-year-1",
    year: 1,
    discipline: "Physics",
    title: "Physics Year 1 Programme",
    description: "Mechanics and waves.",
    lessons: [
      { id: "lesson-wave", title: "Wave motion, frequency and wavelength", summary: "Use v = fλ.", body: "## Wave motion\\n\\nRelate speed, frequency and wavelength." },
      { id: "lesson-circuit", title: "Ohm's law and resistance in circuits", summary: "Use V = IR.", body: "## Circuits\\n\\nRelate voltage, current and resistance." },
      { id: "lesson-force", title: "Newton's second law and force", summary: "Use ΣF = ma.", body: "## Force\\n\\nRelate resultant force, mass and acceleration." }
    ]
  }] } }));
  await page.goto("/?view=classroom");
  await expect(page.getByRole("heading", { name: "Model, calculate and check physical predictions" })).toBeVisible();
  await page.locator(".physics-workspace").getByLabel("Wave speed (m/s)").fill("343");
  await page.locator(".physics-workspace").getByLabel("Frequency (Hz)").fill("0");
  await expect(page.getByRole("alert")).toContainText("frequency must be greater than zero");
  await expect(page.locator(".physics-results")).toHaveCount(0);
  await page.locator(".physics-workspace").getByLabel("Physics model").selectOption("circuit");
  await page.locator(".physics-workspace").getByLabel("Resistance (Ω)").fill("0");
  await expect(page.getByRole("alert")).toContainText("Resistance must be greater than zero");
  await page.locator(".physics-workspace").getByLabel("Resistance (Ω)").fill("");
  await expect(page.getByRole("alert")).toContainText("finite numeric values");
  await page.locator(".physics-workspace").getByLabel("Physics model").selectOption("force");
  await page.locator(".physics-workspace").getByLabel("Mass (kg)").fill("-2");
  await expect(page.getByRole("alert")).toContainText("Mass and gravitational acceleration must be greater than zero");
  await page.locator(".physics-workspace").getByLabel("Mass (kg)").fill("2");
  await expect(page.locator(".physics-results")).toContainText("Acceleration");
  await page.locator(".physics-workspace").getByLabel("Physics model").selectOption("projectile");
  await page.locator(".physics-workspace").getByLabel("Gravity g (m/s²)").fill("0");
  await expect(page.getByRole("alert")).toContainText("gravity must be greater than zero");
  await page.locator(".physics-workspace").getByLabel("Physics model").selectOption("energy");
  await page.locator(".physics-workspace").getByLabel("Vertical drop h (m)").fill("-1");
  await expect(page.getByRole("alert")).toContainText("vertical drop cannot be negative");
  await page.locator(".physics-workspace").getByLabel("Physics model").selectOption("fluid");
  await page.locator(".physics-workspace").getByLabel("Gravity g (m/s²)").fill("9.81");
  await page.locator(".physics-workspace").getByLabel("Depth (m)").fill("-0.5");
  await expect(page.getByRole("alert")).toContainText("Density and depth cannot be negative");
  await page.locator(".physics-workspace").getByLabel("Depth (m)").fill("2");
  await expect(page.locator(".physics-workspace [role='alert']")).toHaveCount(0);
  await expect(page.locator(".physics-workspace .learning-callout")).toContainText("p(gauge) = ρgh");
});


test("learners can open practical learning, innovation and accessibility pages", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [] } }));
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: "Practical learning" }).click();
  await expect(page.getByRole("heading", { name: "Practical learning and local facilities" })).toBeVisible();
  await expect(page.getByText(/seventeen international enquiries/i)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Kwame Nkrumah University of Science and Technology (KNUST)" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "University of Ghana" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Building practical access across countries" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fab Foundation" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "WorldSkills International" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The Open University · OpenSTEM Labs" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "CGIAR" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "International Astronomical Union" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "EPICS in IEEE" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "ASME Engineering Education & Outreach" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "UNESCO-UNEVOC" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "EURASHE" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Polytechnics Canada" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "SENAI CIMATEC" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "TAFE Queensland" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Queensborough Community College" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "IIT Madras · Centre for Innovation referral" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "NUS Nanoscience Initiative" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Nanyang Technological University" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "CSIR India" })).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Projects & portfolio" }).click();
  await expect(page.getByRole("heading", { name: "Projects, innovation and enterprise" })).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Careers & enterprise" }).click();
  await expect(page.getByRole("heading", { name: "Careers, enterprise and professional pathways" })).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Mentors & alumni" }).click();
  await expect(page.getByRole("heading", { name: "Mentors and alumni network" })).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Student aid" }).click();
  await expect(page.getByRole("heading", { name: "Scholarships and student access support" })).toBeVisible();
  await expect(page.getByText("No scholarship applications are currently open")).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Accessibility" }).click();
  await expect(page.getByRole("heading", { name: "Accessibility and preferences" })).toBeVisible();
  await page.getByLabel("Appearance theme").selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-nova-theme", "dark");
  await page.getByLabel("Preferred interface language").selectOption("fr");
  await expect(page.locator("html")).toHaveAttribute("data-nova-theme", "dark");
});


test("catalogue outage does not present demo starter courses as published programmes", async ({ page }) => {
  test.setTimeout(60000);
  await page.route("**/api/courses", route => route.fulfill({ status: 503, json: { error: "Catalogue temporarily unavailable" } }));
  await page.goto("/");
  await expect(page.getByText("Connecting to the live catalogue")).toBeVisible();
  await expect(page.getByText("Catalogue connection unavailable")).toBeVisible({ timeout: 45000 });
  await expect(page.locator(".stat-grid").getByText("Unavailable")).toBeVisible();
  await page.locator(".sidebar nav").getByRole("button", { name: "Schools & programmes" }).click();
  await expect(page.getByText(/seven local starter courses are demo fallbacks only/i)).toBeVisible();
  await expect(page.locator(".programme-year-card")).toHaveCount(0);
});
