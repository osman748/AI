import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { extendedCourses } from "./extended-courses.js";
import { extendedAssignmentPacks } from "./extended-assignment-packs.js";
const prisma = new PrismaClient();

const courses: Array<{ slug: string; year: number; discipline?: string; title: string; description: string; lessons: string[][] }> = [
  { slug: "year-1-programming-foundations", year: 1, title: "Programming Foundations", description: "Python, discrete mathematics, calculus, Boolean logic and computer architecture.", lessons: [["Python environment and first program","Set up Python, run a script and explain the edit-run-debug cycle."],["Values, expressions and types","Work with numbers, strings, booleans and expressions."],["Control flow and functions","Use conditions, loops, parameters and return values."],["Data structures and testing","Explore lists, dictionaries, sets and introductory tests."],["Logic and computer systems","Connect Boolean reasoning to digital logic and computer architecture."]] },
  { slug: "year-2-programming-data-structures", year: 2, title: "Programming and Data Structures", description: "Java, C, object-oriented programming, algorithms, memory management and databases.", lessons: [["JVM and program execution","Trace source code through compilation, bytecode and runtime execution."],["Objects and dynamic dispatch","Model behaviour with classes, interfaces and composition."],["Algorithm analysis","Compare time and space complexity using worked examples."],["C pointers and memory","Study addresses, allocation, ownership risks and debugging."],["Relational data and transactions","Design a schema and explain ACID properties."]] },
  { slug: "year-3-operating-systems-networks", year: 3, title: "Operating Systems, Deep Networks & Distributed Fabrics", description: "Kernel boundaries, scheduling, sockets, information retrieval, Go concurrency and Raft.", lessons: [["Kernel and user-space boundaries","Explain privilege boundaries and system calls."],["Scheduling and deadlock analysis","Compare schedulers and apply the Banker's Algorithm."],["Sockets and TCP","Trace a connection and interpret sequence and acknowledgement numbers."],["Inverted indexes and TF-IDF","Build a small document index and calculate a term score."],["Distributed consensus","Explain leader election and log replication in Raft."]] },
  { slug: "year-4-computation-language-engineering", year: 4, title: "Computation and Language Engineering", description: "Theory of computation, compilers, Rust, TypeScript and CUDA.", lessons: [["Automata and formal languages","Represent a regular language with a finite automaton."],["Compiler pipeline","Trace lexical analysis, parsing and code generation."],["Rust ownership","Use ownership and borrowing to reason about memory safety."]] },
  { slug: "year-5-application-cloud-engineering", year: 5, title: "Application and Cloud Engineering", description: "Backend engineering, React, Next.js, containers, orchestration and event streaming.", lessons: [["Service boundaries and APIs","Design a small service contract."],["Frontend application architecture","Separate components, state and data access."],["Containers and deployment","Explain images, containers and orchestration."]] },
  { slug: "year-6-advanced-systems-ai-security", year: 6, title: "Advanced Systems, AI and Security", description: "Systems programming, machine learning, LLM engineering, cybersecurity and distributed systems.", lessons: [["Reproducible ML workflow","Define data splits, baselines and evaluation metrics."],["Transformer and LLM foundations","Describe tokenisation, attention and model limitations."],["Threat modelling","Identify assets, trust boundaries, threats and mitigations."]] },
  { slug: "year-7-specialisation-research", year: 7, title: "Specialisation and Research", description: "Cloud engineering, bioinformatics, enterprise databases, security, embedded systems, graphics and capstone research.", lessons: [["Choose a specialisation","Compare track scope, prerequisites and evidence of demand."],["Research question and method","Turn a practical problem into a testable research question."],["Capstone proposal","Define scope, ethics, evaluation and deliverables."]] }
];

courses.push({ slug: "mathematics-foundations", year: 1, discipline: "Mathematics", title: "Mathematical Sciences Foundations", description: "Mathematical language, algebra, functions, calculus, linear algebra, probability, statistics and quantitative modelling.", lessons: [["Mathematical language and sets","Build precise mathematical notation and reasoning."],["Algebra and equations","Solve equations and inequalities with verification."],["Functions and models","Interpret functions, domains and quantitative models."],["Calculus and optimisation","Use derivatives and integrals to reason about change."],["Probability and statistics","Model uncertainty and interpret data."]] });

courses.push({ slug: "physics-foundations", year: 1, discipline: "Physics", title: "Physics Foundations", description: "Measurement, mechanics, fluids, waves, thermodynamics, electricity, magnetism and optics.", lessons: [["Measurement and uncertainty","Use SI units and quantify measurement uncertainty."],["Kinematics and motion","Model one-dimensional and projectile motion."],["Newtonian mechanics","Analyse forces, momentum and energy."],["Waves and thermodynamics","Model oscillations, heat and energy transfer."],["Electricity and optics","Analyse circuits, fields and image formation."]] });


courses.push({ slug: "engineering-foundations", year: 1, discipline: "Engineering", title: "Engineering Foundations", description: "A 23-day interdisciplinary introduction to engineering requirements, mechanics, materials, energy, fluids, circuits, control, manufacturing, safety, sustainability and verification.", lessons: [
  ["Engineering problem framing", "Translate stakeholder needs into measurable requirements and constraints."],
  ["Measurement and uncertainty", "Use SI units, dimensional analysis, calibration and uncertainty."],
  ["Statics and equilibrium", "Draw free-body diagrams and solve force and moment balance."],
  ["Kinematics and dynamics", "Model motion and relate net force to acceleration."],
  ["Work, energy and power", "Track energy transfers, power and efficiency."],
  ["Materials science", "Compare material structure, properties and service conditions."],
  ["Stress, strain and failure", "Calculate nominal stress and interpret failure modes."],
  ["Thermal systems", "Analyse conduction, convection and radiation."],
  ["Fluid systems", "Apply hydrostatics, continuity and energy balances."],
  ["Electrical circuits", "Analyse low-voltage circuits and safe measurement."],
  ["Sensors and instrumentation", "Design a measurement chain and calibration plan."],
  ["Feedback control", "Explain closed-loop control and dynamic response."],
  ["Manufacturing and quality", "Select processes and analyse tolerances."],
  ["Technical drawings and CAD", "Communicate geometry, datums and design intent."],
  ["Systems architecture", "Define subsystem functions and interfaces."],
  ["Reliability and FMEA", "Identify failure modes and prioritise risk controls."],
  ["Safety and human factors", "Apply the hierarchy of controls and hazard analysis."],
  ["Sustainable engineering", "Compare lifecycle impacts and circularity."],
  ["Verification and validation", "Design reproducible tests against acceptance criteria."],
  ["Integrated engineering capstone", "Prepare a traceable, safe and evidence-based design proposal."]
] });


courses.push({ slug: "chemistry-foundations", year: 1, discipline: "Chemistry", title: "Chemistry Foundations", description: "A 22-day general chemistry pathway covering matter, atomic structure, bonding, stoichiometry, thermochemistry, kinetics, equilibrium, acids and bases, electrochemistry, organic chemistry, analysis and green chemistry.", lessons: [
  ["Matter and measurement", "Classify matter and plan safe, unit-consistent measurements."],
  ["Atomic structure and isotopes", "Interpret nuclides, ions and electron configurations."],
  ["Periodic trends", "Explain chemical periodicity using effective nuclear charge and shielding."],
  ["Chemical bonding", "Compare ionic, covalent and metallic bonding models."],
  ["Molecular geometry and polarity", "Predict molecular shape, dipoles and intermolecular forces."],
  ["Chemical formulae and nomenclature", "Name compounds and calculate formula composition."],
  ["Moles and stoichiometry", "Use balanced equations and limiting-reagent analysis."],
  ["Reaction classes and aqueous chemistry", "Predict precipitation and write net ionic equations."],
  ["Gases and kinetic molecular theory", "Apply ideal-gas models and identify real-gas limits."],
  ["Thermochemistry", "Analyse enthalpy, calorimetry and Hess's law."],
  ["Chemical kinetics", "Interpret rate laws, mechanisms and activation energy."],
  ["Chemical equilibrium", "Use Q, K and equilibrium models."],
  ["Acids, bases and buffers", "Calculate pH and interpret buffer behaviour."],
  ["Solubility equilibria", "Apply Ksp and precipitation analysis."],
  ["Redox and electrochemical cells", "Balance redox reactions and analyse galvanic cells."],
  ["Batteries and corrosion", "Compare electrochemical storage and corrosion processes."],
  ["Organic chemistry", "Identify functional groups, structures and isomerism."],
  ["Biomolecules and polymers", "Connect molecular architecture to biological and material function."],
  ["Analytical and environmental chemistry", "Interpret calibration, spectroscopy, chromatography and environmental data."],
  ["Green chemistry capstone", "Prepare a safe, evidence-based chemistry investigation proposal."]
] });


courses.push({ slug: "biology-foundations", year: 1, discipline: "Biology", title: "Biology Foundations", description: "A 22-day life-sciences pathway covering cells, macromolecules, metabolism, genetics, evolution, ecology, physiology, microbiology, immunology, biotechnology, bioinformatics and conservation.", lessons: [
 ["Biology as a science", "Evaluate biological evidence, systems and levels of organisation."],
 ["Cell theory and cell organisation", "Compare prokaryotic and eukaryotic cell structures."],
 ["Biological macromolecules", "Connect carbohydrates, lipids, proteins and nucleic acids to function."],
 ["Membranes and transport", "Explain diffusion, osmosis and active transport."],
 ["Enzymes and metabolism", "Interpret enzyme activity and metabolic energy transfer."],
 ["Respiration and photosynthesis", "Trace cellular energy and carbon transformations."],
 ["DNA and chromosomes", "Explain DNA structure, replication and genome organisation."],
 ["Gene expression", "Trace transcription, translation and regulation."],
 ["Cell division and inheritance", "Compare mitosis, meiosis and Mendelian inheritance."],
 ["Evolution and population genetics", "Explain selection, drift, mutation and gene flow."],
 ["Biodiversity and phylogeny", "Interpret taxonomy, classification and evolutionary trees."],
 ["Ecology", "Analyse populations, communities, food webs and ecosystems."],
 ["Microbiology", "Compare microbial groups and interpret growth models."],
 ["Immunology", "Explain innate/adaptive responses and immunological memory."],
 ["Human physiology", "Model homeostasis and integrated body systems."],
 ["Plant biology", "Explain photosynthesis, transport and development."],
 ["Neuroscience", "Describe neural signalling and nervous-system organisation."],
 ["Developmental biology", "Connect gene regulation, signalling and cell differentiation."],
 ["Biotechnology and bioinformatics", "Explain PCR, sequencing, genome editing and sequence analysis."],
 ["Conservation biology capstone", "Prepare an evidence-based biology investigation proposal."]
] });


courses.push({ slug: "arts-humanities-foundations", year: 1, discipline: "Arts & Humanities", title: "Arts and Humanities Foundations", description: "A 21-day interdisciplinary pathway across history, philosophy, literature, languages, cultural studies, religion, visual art, music, media, creative practice and public humanities.", lessons: [
 ["Humanities inquiry", "Interpret texts, objects and practices using evidence and context."],
 ["Critical reading and sources", "Evaluate provenance, argument, purpose and corroboration."],
 ["Historical methods", "Analyse chronology, archives and primary sources."],
 ["Historiography and causation", "Compare historical interpretations and causal mechanisms."],
 ["Philosophy and logic", "Reconstruct and evaluate arguments."],
 ["Ethics", "Apply moral frameworks to public dilemmas."],
 ["Literature and close reading", "Analyse form, voice, imagery and narrative."],
 ["Rhetoric and communication", "Evaluate persuasion, audience and evidence."],
 ["Language and linguistics", "Describe language structure, variation and change."],
 ["Translation and cross-cultural communication", "Interpret meaning across languages and contexts."],
 ["Anthropology", "Examine cultural practice with reflexivity and ethical care."],
 ["Comparative religious studies", "Analyse traditions with context and internal diversity."],
 ["Art history", "Interpret visual form, material and provenance."],
 ["Music and performance", "Analyse sound, performance and reception."],
 ["Media and digital culture", "Evaluate framing, provenance and platform influence."],
 ["Global history", "Trace transregional connections and unequal power."],
 ["Oral history and memory", "Evaluate testimony, consent and archival ethics."],
 ["Creative practice", "Develop, critique and revise original work."],
 ["Public humanities and heritage", "Design accessible and accountable cultural projects."],
 ["Humanities capstone", "Present a sourced interpretation for a defined audience."]
] });


courses.push({ slug: "social-sciences-foundations", year: 1, discipline: "Social Sciences", title: "Social Sciences Foundations", description: "A 20-day interdisciplinary pathway in social inquiry, research design, statistics, sociology, economics, political science, psychology, human geography and public policy.", lessons: [
 ["Social science inquiry", "Define concepts, theories, hypotheses and evidence."],
 ["Research design", "Identify variables, comparisons and threats to causal validity."],
 ["Descriptive statistics", "Summarise data and create defensible visualisations."],
 ["Statistical inference", "Interpret uncertainty, confidence intervals and p-values."],
 ["Survey research", "Design questions and assess sampling and response bias."],
 ["Qualitative methods", "Use interviews and thematic analysis ethically."],
 ["Ethnography", "Interpret social context with reflexivity."],
 ["Sociology", "Analyse culture, identity and social interaction."],
 ["Stratification", "Interpret inequality and mobility."],
 ["Institutions", "Map rules, power and organisational change."],
 ["Economics", "Apply scarcity, opportunity cost and market models."],
 ["Macroeconomics", "Interpret output, inflation, employment and policy."],
 ["Political science", "Analyse power, institutions and representation."],
 ["Public policy", "Design policy logic models and evaluation."],
 ["Human geography", "Interpret place and spatial inequality."],
 ["Psychology", "Evaluate cognition, development and measures."],
 ["Social psychology", "Analyse groups, norms and behaviour."],
 ["Demography", "Interpret population structure and migration."],
 ["Media and public opinion", "Evaluate surveys and digital networks."],
 ["Social sciences capstone", "Develop an evidence-based proposal for a public problem."]
] });


courses.push({ slug: "business-management-foundations", year: 1, discipline: "Business & Management", title: "Business and Management Foundations", description: "A 20-day applied pathway in entrepreneurship, accounting, management, marketing, operations, finance, human resources, governance, analytics and responsible business.", lessons: [
 ["Business purpose and value", "Map stakeholders and define a credible value proposition."],
 ["Entrepreneurship and validation", "Test customer problems and business assumptions."],
 ["Accounting foundations", "Apply the accounting equation and double-entry concepts."],
 ["Financial statements", "Interpret income, position and cash-flow statements."],
 ["Budgeting and break-even", "Model costs, contribution and scenarios."],
 ["Management and structure", "Compare organisational designs and decision rights."],
 ["Leadership and behaviour", "Analyse motivation, incentives and workplace culture."],
 ["Marketing strategy", "Apply segmentation, targeting and positioning."],
 ["Customer research", "Map customer journeys and service improvement."],
 ["Pricing and unit economics", "Compare pricing models, contribution and retention."],
 ["Operations management", "Analyse process flow, capacity and quality."],
 ["Supply chain and procurement", "Evaluate inventory, suppliers and resilience."],
 ["Human resources", "Design fair recruitment and employee practices."],
 ["Project management", "Plan scope, dependencies, risk and governance."],
 ["Business finance", "Evaluate cash flows, NPV and investment assumptions."],
 ["Ethics and governance", "Apply responsible decision-making and oversight."],
 ["Business analytics", "Use data, KPIs and evidence-based decisions."],
 ["Digital business", "Analyse platform models, privacy and cyber risk."],
 ["Sustainability", "Assess value-chain impacts and responsible business."],
 ["Business plan capstone", "Prepare a viable and responsible venture plan."]
] });



courses.push(
  { slug: "mathematics-year-2", year: 2, discipline: "Mathematics", title: "Mathematics: Linear Algebra, Analysis and Inference", description: "Year 2 progression in proof, linear algebra, multivariable calculus, probability, statistics, numerical methods and mathematical modelling.", lessons: [["Proof and mathematical structure","Construct direct proofs and counterexamples."],["Linear algebra and vector spaces","Reason about span, basis and independence."],["Matrices and linear systems","Solve and interpret linear systems."],["Eigenvalues and applications","Interpret eigenvectors and transformations."],["Multivariable calculus","Use partial derivatives and constrained optimisation."]] },
  { slug: "physics-year-2", year: 2, discipline: "Physics", title: "Physics: Fields, Waves and Modern Foundations", description: "Year 2 progression in rotational dynamics, oscillations, thermodynamics, electromagnetism, optics, modern physics and experimental uncertainty.", lessons: [["Physical modelling and vectors","Use dimensional reasoning and vector models."],["Rotational dynamics","Analyse torque and moment of inertia."],["Oscillations and resonance","Model driven and damped oscillations."],["Waves and Fourier ideas","Interpret superposition and frequency."],["Thermodynamics","Apply energy and entropy principles."]] },
  { slug: "engineering-year-2", year: 2, discipline: "Engineering", title: "Engineering: Systems, Materials and Design", description: "Year 2 progression in requirements, materials, mechanics, thermofluids, instrumentation, control, manufacturing, reliability and lifecycle design.", lessons: [["Requirements and systems architecture","Translate needs into verifiable specifications."],["Materials selection","Compare properties, lifecycle and constraints."],["Solid mechanics and failure","Calculate stress and reason about failure."],["Thermofluids","Apply mass and energy balances."],["Sensors and instrumentation","Design a calibrated measurement chain."]] },
  { slug: "chemistry-year-2", year: 2, discipline: "Chemistry", title: "Chemistry: Thermodynamics, Mechanisms and Analysis", description: "Year 2 progression in chemical thermodynamics, spectroscopy, kinetics, equilibria, electrochemistry, organic mechanisms, analytical validation and green chemistry.", lessons: [["Chemical thermodynamics","Interpret enthalpy, entropy and Gibbs energy."],["Molecular spectroscopy","Connect spectra to molecular transitions."],["Reaction mechanisms and kinetics","Infer rate laws and mechanisms."],["Advanced equilibrium","Analyse acid-base and coupled equilibria."],["Electrochemistry","Connect cell potential and free energy."]] },
  { slug: "biology-year-2", year: 2, discipline: "Biology", title: "Biology: Molecular Systems, Ecology and Bioinformatics", description: "Year 2 progression in molecular genetics, cell signalling, evolution, microbial ecology, physiology, conservation, biotechnology, bioinformatics and research ethics.", lessons: [["Molecular genetics","Explain genome organisation and regulation."],["Cell signalling","Model receptors and feedback pathways."],["Evolutionary mechanisms","Interpret selection, drift and phylogenies."],["Microbial ecology","Analyse host-microbe interactions."],["Immunity and public health","Connect immune mechanisms and population evidence."]] },
  { slug: "arts-humanities-year-2", year: 2, discipline: "Arts & Humanities", title: "Arts and Humanities: Interpretation, Archives and Public Culture", description: "Year 2 progression in interpretive theory, historiography, comparative literature, language, philosophy, visual culture, media, heritage and public scholarship.", lessons: [["Advanced interpretation and theory","Compare interpretive frameworks."],["Archives and historiography","Evaluate provenance and archival silences."],["Comparative literature","Read across translation and context."],["Language and discourse","Analyse language variation and ideology."],["Philosophy of knowledge","Evaluate evidence and explanation."]] },
  { slug: "social-sciences-year-2", year: 2, discipline: "Social Sciences", title: "Social Sciences: Research Design, Policy and Inference", description: "Year 2 progression in causal design, sampling, regression, qualitative methods, sociology, economics, governance, psychology, geography and policy evaluation.", lessons: [["Research design and causal questions","Define estimands and causal assumptions."],["Sampling and measurement","Evaluate representativeness and validity."],["Regression and inference","Interpret coefficients and diagnostics."],["Qualitative and mixed methods","Design transparent qualitative inquiry."],["Sociology and inequality","Analyse institutional mechanisms."]] },
  { slug: "business-management-year-2", year: 2, discipline: "Business & Management", title: "Business and Management: Finance, Operations and Strategy", description: "Year 2 progression in financial statements, managerial accounting, corporate finance, marketing research, operations, supply chains, strategy, people management, governance and analytics.", lessons: [["Financial statements","Interpret profit, assets and cash flow."],["Managerial accounting","Use contribution and break-even models."],["Corporate finance","Apply time value and NPV."],["Marketing research","Test customer assumptions ethically."],["Operations management","Model process flow and bottlenecks."]] }
);

const assessmentBank = [
  { slug:"year-1-programming-foundations", quiz:{title:"Year 1 Foundations Mastery Check",description:"Formative check on Python execution, data, logic and introductory computer systems. Review explanations and revisit lessons after incorrect answers.",questions:[
    ["What is the most accurate description of a Python interpreter executing a script?",["It executes the program according to Python's language and runtime rules.","It converts every program into native machine code before it runs.","It guarantees the program has no logical errors.","It stores all variables permanently in the operating system."],"It executes the program according to Python's language and runtime rules.","The interpreter executes the program according to Python's language and runtime rules. Successful execution does not prove logical correctness."],
    ["After a and b are both bound to the same list, what happens when b appends an item?",["The shared list changes and the new item is visible through both names.","A new list is created only for b.","The previous item is replaced automatically.","An error occurs because lists cannot have two names."],"The shared list changes and the new item is visible through both names.","Names refer to objects. Both names refer to the same mutable list, so mutation through either name is visible through the other."],
    ["Which expression is equivalent to NOT (P AND Q)?",["(NOT P) OR (NOT Q)","(NOT P) AND (NOT Q)","P OR Q","P AND (NOT Q)"],"(NOT P) OR (NOT Q)","De Morgan's law changes the negation of a conjunction into the disjunction of the negated operands."],
    ["Which is a counterexample to the claim that every even integer greater than 2 is prime?",["8","3","2","11"],"8","Eight is even and greater than two, but it has divisors other than one and itself."],
    ["A lab permits entry only when a learner is enrolled AND has completed induction. Which input permits entry?",["Enrolled true, induction true","Enrolled true, induction false","Enrolled false, induction true","Enrolled false, induction false"],"Enrolled true, induction true","Conjunction is true only when both conditions are true."]
  ]},assignment:{title:"Year 1 Applied Foundations Portfolio",maxPoints:100,instructions:"Build a command-line learning-progress tracker in Python. Submit: a problem statement and assumptions; a data model for learners, lessons and evidence; validated input handling; functions to add a learner, record evidence and calculate completion; at least eight tests including invalid and boundary inputs; a truth table for an access rule; a short time/space complexity explanation; and a reflection describing one design revision. Include runnable source files and test output. Rubric: correctness and validation 30; decomposition and data modelling 20; test coverage 20; logic and complexity 15; clarity and reproducibility 15."}},
  { slug:"year-2-programming-data-structures",quiz:{title:"Year 2 Programming and Data Structures Mastery Check",description:"Formative check on object-oriented design, algorithms, C memory, data structures and relational transactions.",questions:[
    ["What enables a Java interface reference to invoke the implementation supplied by the runtime object's class?",["Dynamic dispatch","Lexical scoping","Garbage collection","Static import"],"Dynamic dispatch","Dynamic dispatch selects an overridden implementation based on the runtime type."],
    ["A loop over n elements contains a full scan over n elements. What is its time complexity?",["O(n)","O(log n)","O(n squared)","O(1)"],"O(n squared)","The inner scan runs n times for each of n outer iterations."],
    ["What is the principal risk of dereferencing a pointer after its memory has been freed?",["Use-after-free undefined behaviour","Automatic bounds correction","A guaranteed null result","A database deadlock"],"Use-after-free undefined behaviour","The pointer value may remain, but the object's lifetime has ended. Access is undefined behaviour in C."],
    ["Which structure is appropriate for breadth-first search on an unweighted graph?",["Queue","Stack only","Binary search tree","Hash function"],"Queue","A FIFO queue processes vertices in increasing distance from the source."],
    ["Which ACID property ensures committed effects survive a system crash?",["Durability","Isolation","Atomicity","Consistency"],"Durability","Durability requires committed changes to persist despite failures, typically through logging and recovery."]
  ]},assignment:{title:"Year 2 Data Structures and Memory-Safe Systems Project",maxPoints:100,instructions:"Implement a small library-management index in Java or C. Provide an abstract data type, a hash-based lookup or balanced-tree alternative, and an explicit complexity comparison. In C, demonstrate correct allocation, ownership, cleanup and error paths. In Java, explain object identity, interfaces and dispatch. Include a relational schema with primary/foreign keys and one transaction that preserves an invariant. Submit source, automated tests, a memory/error analysis, schema and engineering rationale. Rubric: implementation 25; data-structure choice and complexity 20; memory/lifetime correctness 20; database design and transaction reasoning 20; tests and communication 15."}},
  { slug:"year-3-operating-systems-networks",quiz:{title:"Year 3 Operating Systems and Distributed Systems Mastery Check",description:"Formative check on privilege boundaries, scheduling, TCP, information retrieval and consensus.",questions:[
    ["Why does a system call transfer execution from user mode to kernel mode?",["To request a privileged service through a controlled boundary.","To make the process immune to faults.","To bypass operating-system access controls.","To convert TCP into UDP."],"To request a privileged service through a controlled boundary.","System calls provide controlled access to privileged kernel functionality while preserving isolation."],
    ["A system is in a safe state when:",["There is an ordering in which each process can finish using available resources and resources released by earlier processes.","Every process receives its maximum claim immediately.","No process ever waits.","CPU utilisation is exactly 100 percent."],"There is an ordering in which each process can finish using available resources and resources released by earlier processes.","A safe sequence proves that the system can avoid deadlock by allowing processes to complete in that order."],
    ["What does a TCP acknowledgement number normally identify?",["The next byte sequence number expected by the receiver.","The number of routers on the path.","The sender's process ID.","The number of packets dropped since connection start."],"The next byte sequence number expected by the receiver.","TCP acknowledgements are cumulative and identify the next sequence-space byte expected."],
    ["What is the purpose of an inverted index?",["Map terms to the documents or postings in which they occur.","Encrypt every document with a unique key.","Schedule CPU processes by priority.","Replace a transaction log."],"Map terms to the documents or postings in which they occur.","An inverted index supports efficient retrieval by term rather than scanning every document."],
    ["In Raft, what is the leader responsible for during normal operation?",["Accepting client proposals and coordinating log replication.","Running every follower's operating system.","Guaranteeing that messages never arrive late.","Replacing persistent logs."],"Accepting client proposals and coordinating log replication.","The leader coordinates proposals and replication; safety depends on terms, elections, log matching and quorum rules."]
  ]},assignment:{title:"Year 3 Systems Investigation and Reproducible Lab",maxPoints:100,instructions:"Choose one: implement a bounded concurrent key-value service and document synchronization invariants; capture and analyse a TCP exchange with Wireshark; implement a miniature inverted index with TF-IDF ranking; or simulate Raft leader election and log replication. Submit an architecture diagram, assumptions, source or reproducible experiment, at least six tests or trace observations, performance measurements and a failure-mode discussion. Rubric: correctness 30; experimental method and reproducibility 20; systems reasoning 20; failure/security analysis 15; evidence and communication 15."}},
  { slug:"year-4-computation-language-engineering",quiz:{title:"Year 4 Computation and Language Engineering Mastery Check",description:"Formative check on automata, formal languages, compiler construction and type/memory safety.",questions:[
    ["What does it mean for a language to be regular?",["It can be recognised by a finite automaton.","It contains only finite strings.","It requires an unrestricted Turing machine.","It contains no repeated symbols."],"It can be recognised by a finite automaton.","Regular languages are exactly those recognised by finite automata and described by regular expressions."],
    ["Which compiler phase converts a character stream into tokens?",["Lexical analysis","Register allocation","Linking","Runtime garbage collection"],"Lexical analysis","The lexer groups characters into tokens such as identifiers, keywords, operators and literals."],
    ["What is the parser's main role?",["Check token sequences against grammar and construct syntactic structure.","Execute generated machine code.","Allocate physical memory pages.","Encrypt the source file."],"Check token sequences against grammar and construct syntactic structure.","Parsing recognises grammatical structure and commonly produces an abstract syntax tree."],
    ["In Rust, what does borrowing generally allow?",["Temporary access without transferring ownership.","Any number of simultaneous mutable aliases.","Access to freed memory by design.","Disabling compile-time checks."],"Temporary access without transferring ownership.","Borrowing permits use through references while ownership and aliasing rules preserve memory safety."],
    ["What is a type system's central contribution?",["Check that operations are used consistently with declared or inferred types.","Guarantee every algorithm is optimal.","Replace parsing.","Prevent every possible runtime failure."],"Check that operations are used consistently with declared or inferred types.","Type checking rejects many invalid operations but does not prove arbitrary program correctness."]
  ]},assignment:{title:"Year 4 Compiler or Language-Toolchain Project",maxPoints:100,instructions:"Build a small language toolchain. Define a grammar, implement lexical analysis and parsing into an AST, perform at least two semantic checks, and interpret the AST or generate a simple intermediate representation. Include malformed-input diagnostics, at least ten tests and a comparison with a production compiler. Alternatively, implement a Rust ownership-focused component with an API contract and tests. Submit source, grammar, AST diagram, test evidence and report. Rubric: grammar design 20; compiler correctness 30; diagnostics and tests 20; type/safety reasoning 15; reproducibility and report 15."}},
  { slug:"year-5-application-cloud-engineering",quiz:{title:"Year 5 Application and Cloud Engineering Mastery Check",description:"Formative check on API contracts, idempotency, containers, messaging and reliability.",questions:[
    ["What is the main purpose of an API contract?",["Specify interfaces, expected inputs, outputs and error behaviour between components.","Guarantee the implementation has no bugs.","Store passwords in plain text.","Replace integration testing."],"Specify interfaces, expected inputs, outputs and error behaviour between components.","A contract makes service boundaries explicit and enables independent implementation and testing."],
    ["What is an idempotent operation?",["Repeating the same request has the same intended effect as performing it once.","Every request creates a new resource.","The server never returns an error.","The request body is always empty."],"Repeating the same request has the same intended effect as performing it once.","Idempotency supports safe retries under unreliable networks; PUT and DELETE are idempotent in HTTP semantics."],
    ["What is the difference between a container image and a running container?",["An image is a packaged template; a container is an instantiated runtime environment.","An image is a process and a container is source code.","They are identical terms.","A container always has its own guest kernel."],"An image is a packaged template; a container is an instantiated runtime environment.","The container runtime creates an isolated process environment from an image."],
    ["Why place a message queue between services?",["To decouple producers and consumers and absorb asynchronous workload.","To guarantee consumers never fail.","To remove message schemas.","To make all processing synchronous."],"To decouple producers and consumers and absorb asynchronous workload.","Queues buffer work and allow independent scaling, but delivery semantics and retries still require design."],
    ["Which metric best reveals slow tail experiences?",["Latency percentiles such as p95 or p99.","Number of source files.","Average variable-name length.","Count of CSS selectors."],"Latency percentiles such as p95 or p99.","Tail percentiles expose slow requests that averages can hide."]
  ]},assignment:{title:"Year 5 Production-Ready Web Service",maxPoints:100,instructions:"Design and implement a multi-tier application with a documented API, persistent database, authenticated access, input validation, structured logging, automated tests and a containerised deployment configuration. Include a threat model, database migration, health/readiness checks, operational runbook and one measured performance improvement. Demonstrate a failure/retry scenario and explain consistency and idempotency decisions. Submit repository, reproducible deployment instructions, diagrams and report. Rubric: architecture and API 20; implementation/security 25; persistence and migrations 15; testing/observability 20; operations/performance 20."}},
  { slug:"year-6-advanced-systems-ai-security",quiz:{title:"Year 6 Advanced Systems, AI and Security Mastery Check",description:"Formative check on systems programming, concurrency, ML evaluation, LLM engineering and security.",questions:[
    ["What does RAII provide in C++?",["Resource lifetime tied to object lifetime and deterministic cleanup.","Proof that every algorithm terminates.","A replacement for type checking.","A guarantee that threads cannot deadlock."],"Resource lifetime tied to object lifetime and deterministic cleanup.","RAII uses constructors and destructors to acquire and release resources as object lifetimes begin and end."],
    ["Why can relaxed atomic ordering be insufficient to publish an initialised object safely?",["It does not by itself establish the required synchronizes-with ordering for other writes.","It disables atomicity for the atomic variable.","It forces all threads to run sequentially.","It automatically frees the object."],"It does not by itself establish the required synchronizes-with ordering for other writes.","Atomicity of one variable is not the same as a happens-before relationship for surrounding memory operations."],
    ["Why keep an ML evaluation set separate from fitting and repeated tuning?",["To estimate generalisation without leaking evaluation information into model selection.","To increase training data by copying labels.","To guarantee the model is unbiased.","To eliminate the need for a baseline."],"To estimate generalisation without leaking evaluation information into model selection.","Repeated tuning against the test set leaks information and creates an optimistically biased estimate."],
    ["What is prompt injection in an LLM application?",["Untrusted input attempts to manipulate the model's intended instructions.","A method that guarantees correct citations.","A database indexing algorithm.","A GPU memory allocator."],"Untrusted input attempts to manipulate the model's intended instructions.","Prompt injection is an input-boundary and authority problem; controls include data/instruction separation, scoped tools and output validation."],
    ["What is the principle of least privilege?",["Give each identity only the permissions needed for its task.","Give every service administrator access.","Share one credential across users.","Disable audit logs."],"Give each identity only the permissions needed for its task.","Least privilege limits the impact of compromised identities and accidental misuse."]
  ]},assignment:{title:"Year 6 Advanced Systems, AI or Security Research Project",maxPoints:100,instructions:"Choose one track: implement and benchmark a concurrent data structure; build a reproducible ML experiment with baseline, held-out evaluation and error analysis; create an LLM application threat model and test prompt-injection boundaries; or design and test a distributed storage protocol. State hypotheses and assumptions before experimentation. Submit source or reproducible artefacts, test/evaluation data, security/privacy analysis, limitations and a research-style report. Rubric: problem formulation 15; technical depth 25; evaluation/reproducibility 25; safety/security analysis 20; limitations and communication 15."}},
  { slug:"year-7-specialisation-research",quiz:{title:"Year 7 Specialisation and Research Mastery Check",description:"Formative check on research design, specialist engineering and responsible capstone practice.",questions:[
    ["What makes a research question empirically investigable?",["It identifies evidence, method and criteria that could support or challenge an answer.","It assumes the preferred conclusion.","It cannot connect to observable evidence.","It contains as many technical terms as possible."],"It identifies evidence, method and criteria that could support or challenge an answer.","A useful question is bounded, answerable with a defensible method and open to contrary evidence."],
    ["Why does a bioinformatics sequence-alignment scoring scheme matter?",["It encodes assumptions about matches, mismatches and gaps and changes the alignment objective.","It guarantees common ancestry.","It removes the need for biological context.","It converts DNA into a relational database."],"It encodes assumptions about matches, mismatches and gaps and changes the alignment objective.","Scoring influences preferred alignments; biological interpretation still requires context and validation."],
    ["Which practice is central to secure enterprise database administration?",["Least privilege, auditable change control, backups and tested recovery.","Share the owner account across applications.","Disable privileged-operation logging.","Keep backups only on the database volume."],"Least privilege, auditable change control, backups and tested recovery.","Security and resilience require restricted access, traceable changes and tested restoration."],
    ["What is a key risk when testing a live third-party system for security weaknesses?",["Testing without explicit authorisation can cause harm and violate law or policy.","Every scan is harmless if no data is changed.","A public IP address implies consent.","A report grants retrospective permission."],"Testing without explicit authorisation can cause harm and violate law or policy.","Security research must be scoped and explicitly authorised; use isolated labs or approved programmes."],
    ["What should a capstone evaluation report include?",["Methods, data, results, limitations, reproducibility and threats to validity.","Only the result supporting the hypothesis.","A technology list without evidence.","A success claim without criteria."],"Methods, data, results, limitations, reproducibility and threats to validity.","Transparent methods and limitations let readers assess whether conclusions follow from evidence."]
  ]},assignment:{title:"Year 7 Specialisation Capstone Proposal and Evidence Plan",maxPoints:100,instructions:"Submit a proposal for one Nova specialisation track. Include problem context and stakeholder impact; a bounded research question and objectives; a related-work search strategy and critical synthesis of at least eight relevant sources; method and data provenance; ethics, privacy, security and safety considerations; baseline and evaluation metrics; schedule; risk register; reproducibility plan; and expected artefacts. Rubric: question and scope 15; literature synthesis 20; method/evaluation 25; ethics and risk 15; feasibility and reproducibility 15; academic communication 10."}},
  { slug:"mathematics-foundations", quiz:{title:"Mathematical Sciences Foundations Mastery Check",description:"Formative check on functions, calculus, linear algebra, probability and statistical inference.",questions:[
    ["What is the domain of the real-valued function f(x)=1/(x−2)?",["All real numbers except 2","All real numbers","Only x greater than 2","Only positive real numbers"],"All real numbers except 2","The denominator cannot be zero, so x=2 is excluded while all other real inputs are permitted."],
    ["What does the derivative of a position function represent?",["Instantaneous velocity","Total distance travelled in every case","Average acceleration over all time","The position at time zero"],"Instantaneous velocity","The derivative is the instantaneous rate of change of position with respect to time."],
    ["When is the dot product of two non-zero vectors equal to zero?",["When the vectors are perpendicular","When the vectors are parallel and point in the same direction","When both vectors have unit length","Whenever either vector has a negative component"],"When the vectors are perpendicular","The dot product equals the product of magnitudes and the cosine of the angle; it is zero at a right angle."],
    ["If A and B are independent events, which identity holds?",["P(A∩B)=P(A)P(B)","P(A∪B)=P(A)+P(B) always","P(A|B)=0","P(A∩B)=1"],"P(A∩B)=P(A)P(B)","Independence means that knowing B occurred does not change the probability of A."],
    ["What does a 95% confidence level describe?",["The long-run coverage rate of the interval procedure under its assumptions.","A 95% probability that every observation lies in the interval.","A guarantee that the sample has no bias.","The probability that the population parameter changes."],"The long-run coverage rate of the interval procedure under its assumptions.","The confidence level describes repeated-sampling coverage of the method, not a probability assigned to the fixed parameter after the interval is observed."]
  ]},assignment:{title:"Mathematics Quantitative Modelling Portfolio",maxPoints:100,instructions:"Investigate a quantitative question from science, engineering, economics or public data. Define the question, variables, units, data provenance and assumptions. Derive a model using appropriate functions, algebra, calculus, linear algebra or probability. Include one worked calculation, a graph, validation or residual analysis, an uncertainty/sensitivity discussion, and an explicit statement of what the model cannot establish. Submit reproducible calculations or a notebook and a concise report. Rubric: mathematical correctness 25; model choice and assumptions 20; data and reproducibility 20; validation and uncertainty 20; communication 15."}}
,
  { slug:"physics-foundations", quiz:{title:"Physics Foundations Mastery Check",description:"Formative check on measurement, Newtonian mechanics, energy, waves and electricity.",questions:[
    ["Which statement correctly distinguishes accuracy from precision?",["Accuracy is closeness to a reference value; precision is repeatability.","Accuracy is repeatability; precision is closeness to a reference value.","Both terms mean the number of decimal places.","Neither depends on measurement uncertainty."],"Accuracy is closeness to a reference value; precision is repeatability.","Accuracy concerns closeness to a reference value, while precision concerns the spread of repeated measurements."],
    ["A 4 kg trolley has a net horizontal force of 12 N. What is its acceleration?",["3 m/s²","48 m/s²","0.33 m/s²","8 m/s²"],"3 m/s²","Newton's second law gives a = Fnet/m = 12/4 = 3 m/s²."],
    ["In an ideal isolated collision, which quantity is conserved even when kinetic energy is not?",["Total linear momentum","Each object's speed","Each object's kinetic energy","The direction of each object's velocity"],"Total linear momentum","Momentum is conserved when external impulse on the system is negligible; kinetic energy may be transformed in an inelastic collision."],
    ["A wave travels at 300 m/s with frequency 600 Hz. What is its wavelength?",["0.5 m","2 m","180000 m","900 m"],"0.5 m","Using v=fλ gives λ=300/600=0.5 m."],
    ["A 12 V source is connected to a 4 Ω resistor. What current flows in the ideal ohmic model?",["3 A","48 A","0.33 A","8 A"],"3 A","Ohm's law gives I=V/R=12/4=3 A."]
  ]},assignment:{title:"Physics Experimental Modelling Portfolio",maxPoints:100,instructions:"Investigate one physical system: projectile motion, a pendulum, a spring, a DC circuit, thermal cooling or a lens. State the research question, system boundary, assumptions, apparatus/data source and safety review. Derive a prediction from the governing physical principles, record measurements with units and uncertainty, graph prediction against observation, analyse residuals and explain limitations. Submit raw data and reproducible calculations. Rubric: physical reasoning 25; experimental design and safety 20; measurement and uncertainty 20; validation and limitations 20; reproducibility and communication 15."}},

  { slug:"engineering-foundations", quiz:{title:"Engineering Foundations Mastery Check",description:"Formative check on requirements, mechanics, measurement, energy, circuits, safety and verification.",questions:[
    ["What distinguishes a measurable requirement from a design choice?",["A requirement states an outcome and acceptance criterion; a design choice proposes one way to achieve it.","A requirement names a preferred supplier.","A design choice is always a legal standard.","There is no distinction."],"A requirement states an outcome and acceptance criterion; a design choice proposes one way to achieve it.","Requirements describe verifiable outcomes; design choices are candidate implementations."],
    ["What does dimensional analysis establish?",["Whether the dimensions on both sides of an equation are consistent.","That an equation is empirically correct in every operating condition.","That measurement uncertainty is zero.","That the selected system boundary is complete."],"Whether the dimensions on both sides of an equation are consistent.","Dimensional consistency is necessary but not sufficient to prove a physical model."],
    ["For static equilibrium of a planar rigid body, which conditions are required?",["The net force and net moment must both be zero.","Only the vertical force must be zero.","The acceleration must be constant and non-zero.","The body must have no applied loads."],"The net force and net moment must both be zero.","Both translational and rotational equilibrium must be satisfied."],
    ["Why is a material's strength value not sufficient by itself to select it?",["Service environment, stiffness, fatigue, joining, manufacturing and lifecycle constraints also matter.","Strength is unrelated to mechanical behaviour.","Every grade of a material has identical properties.","A higher strength always gives the lowest lifecycle impact."],"Service environment, stiffness, fatigue, joining, manufacturing and lifecycle constraints also matter.","Selection is a multi-constraint decision and depends on grade, processing and service conditions."],
    ["What is the difference between verification and validation?",["Verification checks conformance to specified requirements; validation checks whether the system meets the intended need in context.","They are identical terms for a visual inspection.","Validation checks spelling and verification checks cost.","Neither requires evidence."],"Verification checks conformance to specified requirements; validation checks whether the system meets the intended need in context.","Both need defined evidence, but they answer different questions."]
  ]},assignment:{title:"Engineering Design Brief and Verification Portfolio",maxPoints:100,instructions:"Select a bounded, low-risk engineering problem. Submit a stakeholder and needs statement; measurable requirements and constraints; system boundary and architecture; at least two alternatives and a documented trade study; one technically correct calculation with units and assumptions; material/process rationale; measurement and uncertainty plan; hazard/risk analysis; sustainability and lifecycle-cost considerations; verification matrix and safe test or simulation evidence; limitations and a short defence. Clearly label simulated results and do not claim professional certification. Rubric: problem and requirements 15; technical reasoning 20; architecture 15; safety and ethics 15; measurement and verification 15; sustainability and lifecycle trade-offs 10; reproducibility and communication 10."}},

  { slug:"chemistry-foundations", quiz:{title:"Chemistry Foundations Mastery Check",description:"Formative check on atomic structure, bonding, stoichiometry, equilibrium and chemical safety.",questions:[
    ["What determines the identity of an element?",["Its number of protons.","Its number of neutrons.","Its number of valence electrons only.","Its most common isotope mass."],"Its number of protons.","Atomic number is defined by proton count; isotopes differ in neutron count."],
    ["What does a balanced chemical equation conserve?",["Atoms of each element and total charge.","The mass of each individual molecule.","The reaction rate.","The temperature of the system."],"Atoms of each element and total charge.","Balancing enforces conservation of atoms and charge; it does not specify rate or thermodynamic favourability."],
    ["What identifies the limiting reagent?",["The reactant that is consumed first under the stoichiometric model and limits theoretical product.","The reactant with the greatest mass.","The reactant with the highest molar mass.","The reactant that is added last."],"The reactant that is consumed first under the stoichiometric model and limits theoretical product.","The limiting reagent is found by comparing available amounts against the balanced equation's mole ratios."],
    ["What changes the equilibrium constant K for a given reaction?",["Temperature.","Adding a catalyst.","Adding more reactant at fixed temperature.","Changing the amount of product at fixed temperature."],"Temperature.","A catalyst changes the rate of reaching equilibrium, while concentration disturbances change Q and composition but not K at fixed temperature."],
    ["Why is a safety assessment needed even when a safety data sheet is available?",["The assessment considers the actual procedure, exposure, facility, controls and waste; the data sheet alone does not authorise the activity.","The data sheet is always incorrect.","The assessment is only needed for industrial plants.","A data sheet removes the need for supervision."],"The assessment considers the actual procedure, exposure, facility, controls and waste; the data sheet alone does not authorise the activity.","Hazards must be assessed in the context of the specific activity and facility."]
  ]},assignment:{title:"Chemistry Investigation Proposal and Data Portfolio",maxPoints:100,instructions:"Prepare a chemistry investigation proposal using a public dataset or simulation. Include a bounded research question; chemical species and model; balanced equation or equilibrium expression where relevant; variables and assumptions; data provenance; calibration and quality-control plan; uncertainty; safety and waste review; analysis plan; limitations; and reproducible calculations/plots. Clearly label simulated data and do not claim wet-lab work. Rubric: chemical accuracy 20; model/calculations 20; data quality 15; safety/ethics 15; source evaluation 10; analysis/limitations 10; reproducibility/communication 10."}},

  { slug:"biology-foundations", quiz:{title:"Biology Foundations Mastery Check",description:"Formative check on cells, genetics, evolution, ecology and biological evidence.",questions:[
    ["What does cell theory state?",["Cells are the basic unit of life and arise from pre-existing cells.","All cells contain a membrane-bound nucleus.","Viruses are cells.","All organisms are multicellular."],"Cells are the basic unit of life and arise from pre-existing cells.","Cell theory identifies cells as the basic unit of life and states that cells arise from existing cells."],
    ["What is the main role of DNA?",["Store hereditary information in nucleotide sequences.","Catalyse every cellular reaction directly.","Transport oxygen in all organisms.","Generate ATP by itself."],"Store hereditary information in nucleotide sequences.","DNA carries hereditary information; its expression depends on cellular machinery and regulation."],
    ["What does natural selection require?",["Heritable variation associated with differences in reproductive success in a particular environment.","All individuals to mutate in the same direction.","Organisms to choose traits they need.","A population to stop changing."],"Heritable variation associated with differences in reproductive success in a particular environment.","Selection changes heritable variant frequencies when reproductive success differs in a given environment."],
    ["Why does correlation not establish causation in biological research?",["Confounding, reverse causation and sampling effects can explain an association.","Correlation always means the variables are unrelated.","Only laboratory experiments produce valid biological data.","Causation cannot be studied scientifically."],"Confounding, reverse causation and sampling effects can explain an association.","Research design and converging evidence are needed to support causal interpretation."],
    ["Which practice is required before work involving human participants or biological samples?",["Obtain the appropriate ethics and biosafety review and follow approved procedures.","Collect data first and request consent later.","Publish identifiable data to improve reproducibility.","Assume public interest removes consent requirements."],"Obtain the appropriate ethics and biosafety review and follow approved procedures.","Human-subject and biological-sample work requires prior review, consent and suitable governance."]
  ]},assignment:{title:"Biology Research Proposal and Evidence Portfolio",maxPoints:100,instructions:"Prepare a biology research proposal using a public or synthetic dataset. Include a bounded question; biological context; sampling unit and variables; data provenance; method and controls; ethical/biosafety boundary; analysis plan; uncertainty; limitations; and reproducibility record. Clearly label synthetic/simulated data. Do not conduct human/animal experiments, pathogen culture or genetic modification. Rubric: biological accuracy 20; research design 20; data/statistical reasoning 15; ethics/biosafety 15; source evaluation 10; analysis/limitations 10; reproducibility/communication 10."}},

  { slug:"arts-humanities-foundations", quiz:{title:"Arts and Humanities Foundations Mastery Check",description:"Formative check on source evaluation, historical method, argument, interpretation and ethics.",questions:[
    ["What is the strongest reason to evaluate a source's provenance?",["It helps establish who created it, when, for what purpose and under what conditions.","It guarantees the source is true.","It replaces the need to corroborate claims.","It shows whether the source is popular."],"It helps establish who created it, when, for what purpose and under what conditions.","Provenance supports contextual interpretation and assessment of a source's evidential value."],
    ["What is the difference between validity and soundness in deductive logic?",["Validity concerns whether the conclusion follows from premises; soundness also requires true premises.","Validity means the premises are popular; soundness means the conclusion is emotional.","They are identical terms.","Soundness concerns only grammar."],"Validity concerns whether the conclusion follows from premises; soundness also requires true premises.","A valid argument can have false premises; a sound argument is valid and has true premises."],
    ["Why should a historian distinguish chronology from causation?",["Events occurring in sequence does not by itself show that one caused the other.","Chronology is never useful.","Historical causes cannot be studied.","Dates are always unreliable."],"Events occurring in sequence does not by itself show that one caused the other.","Causal explanation requires mechanisms and evidence beyond temporal order."],
    ["What does close reading require?",["Detailed analysis of language, form and structure supported by specific textual evidence.","A plot summary without quotations.","Assuming the narrator speaks for the author.","Ignoring historical and literary context."],"Detailed analysis of language, form and structure supported by specific textual evidence.","Close reading connects precise textual details to a reasoned interpretation."],
    ["Why is informed consent essential in oral-history work?",["Participants need to understand the purpose, use, access and potential risks of their testimony.","It guarantees every memory is factually accurate.","It removes the need to protect recordings.","It makes every interview public domain."],"Participants need to understand the purpose, use, access and potential risks of their testimony.","Consent and access agreements protect participants and respect control over their contributions."]
  ]},assignment:{title:"Arts and Humanities Research Project",maxPoints:100,instructions:"Create a humanities research project for a defined audience. Submit a bounded question and context; annotated sources; method; evidence analysis; alternative interpretation; ethical/rights plan; accessibility considerations; prototype, exhibit or essay; and reflective limitations statement. Attribute quotations, images, translations and recordings. Rubric: question/context 15; source quality 20; interpretation/argument 20; method/ethics 15; audience/accessibility 10; citation/rights 10; reflection/communication 10."}},

  { slug:"social-sciences-foundations", quiz:{title:"Social Sciences Foundations Mastery Check",description:"Formative check on research design, inference, institutions and public evidence.",questions:[
    ["What is an operational definition?",["A statement of how a concept is observed or measured.","A broad opinion about a topic.","A guarantee that a measure is unbiased.","A theory that cannot be tested."],"A statement of how a concept is observed or measured.","Operational definitions make concepts measurable and methods assessable."],
    ["Why does correlation not establish causation?",["Confounding, reverse causation and selection can explain an association.","Correlation is never meaningful.","Only surveys establish causation.","Causation cannot be studied."],"Confounding, reverse causation and selection can explain an association.","Causal claims require design assumptions and evidence beyond association."],
    ["What does a confidence interval represent?",["The long-run coverage of an interval procedure under its assumptions.","The probability every observation lies inside it.","A guarantee the sample is unbiased.","The range of individual outcomes."],"The long-run coverage of an interval procedure under its assumptions.","Confidence levels describe repeated-sampling coverage, not a posterior probability for a fixed parameter."],
    ["Why can a large survey still be unrepresentative?",["The sampling frame or response process may systematically exclude groups.","Large samples always create bias.","High response guarantees representativeness.","Wording never affects responses."],"The sampling frame or response process may systematically exclude groups.","Sample size does not repair selection bias."],
    ["What is ecological fallacy?",["Inferring individual traits from group-level patterns without sufficient evidence.","Displaying data on a map.","Comparing two national datasets.","A test with a small p-value."],"Inferring individual traits from group-level patterns without sufficient evidence.","Group patterns do not automatically describe individual people."]
  ]},assignment:{title:"Social Sciences Research Proposal and Policy Brief",maxPoints:100,instructions:"Prepare a research proposal on a bounded public issue using public or synthetic data. Include theory, population and unit of analysis, design, measures, sampling, ethics/privacy safeguards, analysis plan, alternative explanations, equity implications and evaluation strategy. Distinguish descriptive, associational and causal claims. Rubric: question/theory 15; design/method 20; data/inference 20; ethics/equity 15; source quality 10; policy relevance 10; limitations/communication 10."}},

  { slug:"business-management-foundations", quiz:{title:"Business and Management Foundations Mastery Check",description:"Formative check on accounting, markets, operations, governance and evidence-based decisions.",questions:[
    ["What is the accounting equation?",["Assets = liabilities + equity.","Revenue = cash + profit.","Assets = expenses + revenue.","Profit = liabilities - equity."],"Assets = liabilities + equity.","The accounting equation expresses the relationship between resources, obligations and owners' residual interest."],
    ["Why can a profitable business still face a cash shortage?",["Credit sales, inventory and payment timing can tie up cash despite reported profit.","Profit and cash are always identical.","Cash flow excludes operating activities.","Only loss-making firms have liquidity risk."],"Credit sales, inventory and payment timing can tie up cash despite reported profit.","Accrual profit and cash movements are different measures."],
    ["What does break-even volume estimate in a simple model?",["The units at which contribution covers fixed costs.","The number of customers who will always buy.","The maximum possible production volume.","The point where all costs become fixed."],"The units at which contribution covers fixed costs.","The model assumes stable price, variable cost and relevant operating range."],
    ["Why should a business test customer demand before scaling?",["Early evidence can challenge assumptions about problem, willingness to pay and delivery feasibility.","A prototype guarantees product-market fit.","Positive comments always predict purchases.","Scaling removes uncertainty."],"Early evidence can challenge assumptions about problem, willingness to pay and delivery feasibility.","Validation tests risky assumptions before larger resource commitments."],
    ["What makes a sustainability claim credible?",["A defined boundary, evidence, transparent assumptions and appropriate metrics.","A broad slogan with no data.","A single favourable metric regardless of trade-offs.","A claim that omits supply-chain impacts."],"A defined boundary, evidence, transparent assumptions and appropriate metrics.","Impact claims require traceable evidence and disclosed scope."]
  ]},assignment:{title:"Responsible Business Plan and 90-Day Validation Portfolio",maxPoints:100,instructions:"Prepare a business plan for a bounded, low-risk venture or social enterprise. Include customer evidence, value proposition, market/context analysis, operating model, staffing, marketing, financial assumptions and cash-flow forecast, risk/governance, ethics, sustainability and a 90-day validation plan. Distinguish forecasts from actual data and verify Ghanaian legal requirements. Rubric: customer/problem 15; market evidence 15; operating model 15; finance 15; governance/ethics 15; sustainability 10; testing/communication 15."}}

];

async function main() {
  for (const c of courses) {
    const course = await prisma.course.upsert({ where: { slug: c.slug }, update: { title: c.title, description: c.description, discipline: c.discipline || "Computer Science" }, create: { slug: c.slug, year: c.year, title: c.title, description: c.description, discipline: c.discipline || "Computer Science", published: true } });
    for (let i = 0; i < c.lessons.length; i++) {
      const [title, summary] = c.lessons[i];
      await prisma.lesson.upsert({ where: { courseId_position: { courseId: course.id, position: i + 1 } }, update: { title, summary, published: true }, create: { courseId: course.id, title, summary, position: i + 1, published: true } });
    }
  }
  for (const c of extendedCourses) {
    const course = await prisma.course.upsert({
      where: { slug: c.slug },
      update: { year: c.year, title: c.title, description: c.description, discipline: c.discipline, published: true },
      create: { slug: c.slug, year: c.year, title: c.title, description: c.description, discipline: c.discipline, published: true }
    });
    const quizTitle = `${c.discipline} Year ${c.year} Programme Mastery Check`;
    const quizFound = await prisma.quiz.findFirst({ where: { courseId: course.id, title: quizTitle } });
    const quiz = quizFound
      ? await prisma.quiz.update({ where: { id: quizFound.id }, data: { published: true, description: "Programme-level synthesis check: evidence, method, reproducibility, limitations and ethical practice." } })
      : await prisma.quiz.create({ data: { courseId: course.id, title: quizTitle, description: "Programme-level synthesis check: evidence, method, reproducibility, limitations and ethical practice.", published: true, passingScore: 80 } });
    const questions = [
      [`What makes a ${c.discipline} conclusion defensible?`, ["A clear question, appropriate method, traceable evidence and stated limitations.", "A confident statement without evidence.", "A result selected only because it supports an initial opinion.", "A conclusion that hides assumptions."], "A clear question, appropriate method, traceable evidence and stated limitations.", "A defensible conclusion is supported by appropriate evidence and transparent reasoning."],
      ["Why should assumptions be stated?", ["They define the scope and conditions under which reasoning or a model is valid.", "They guarantee that a result is correct.", "They can replace evidence.", "They are only needed when a calculation fails."], "They define the scope and conditions under which reasoning or a model is valid.", "Assumptions determine how a method should be interpreted and where it may fail."],
      ["Which practice improves reproducibility?", ["Record sources, versions, inputs, methods and transformations.", "Keep data cleaning undocumented.", "Report only the preferred result.", "Remove all uncertainty estimates."], "Record sources, versions, inputs, methods and transformations.", "A transparent record allows others to inspect and repeat the work."],
      ["How should conflicting evidence be handled?", ["Compare quality, context and methods, then explain uncertainty.", "Ignore evidence that disagrees.", "Average incompatible measurements without analysis.", "Claim that disagreement proves all views are equally valid."], "Compare quality, context and methods, then explain uncertainty.", "Evidence must be evaluated by its relevance, reliability and limitations."],
      ["What belongs in an ethical project review?", ["Potential harms, consent or permissions, privacy, fairness and accountability.", "Only the expected grade.", "Only the project budget.", "Nothing if the work is online."], "Potential harms, consent or permissions, privacy, fairness and accountability.", "Ethical practice considers impacts on people, communities, data subjects and the environment."]
    ];
    for (let i = 0; i < questions.length; i++) {
      const [prompt, options, correctAnswer, explanation] = questions[i] as [string, string[], string, string];
      await prisma.quizQuestion.upsert({
        where: { quizId_position: { quizId: quiz.id, position: i + 1 } },
        update: { prompt, options, correctAnswer, explanation, points: 2 },
        create: { quizId: quiz.id, prompt, options, correctAnswer, explanation, points: 2, position: i + 1 }
      });
    }
    const assignmentPack = extendedAssignmentPacks[`${c.discipline}:${c.year}`];
    if (!assignmentPack) throw new Error(`Missing course-specific assignment brief for ${c.discipline} Year ${c.year}`);
    const assignment = await prisma.assignment.findFirst({ where: { courseId: course.id } });
    if (assignment) {
      await prisma.assignment.update({ where: { id: assignment.id }, data: { title: assignmentPack.title, instructions: assignmentPack.instructions, maxPoints: 100, published: true } });
    } else {
      await prisma.assignment.create({ data: { courseId: course.id, title: assignmentPack.title, instructions: assignmentPack.instructions, maxPoints: 100, published: true } });
    }
  }
  for (const pack of assessmentBank) {
    const course = await prisma.course.findUnique({ where: { slug: pack.slug } });
    if (!course) throw new Error("Assessment course is missing: " + pack.slug);
    const existingQuiz = await prisma.quiz.findFirst({ where: { courseId: course.id, title: pack.quiz.title } });
    const quiz = existingQuiz
      ? await prisma.quiz.update({ where: { id: existingQuiz.id }, data: { description: pack.quiz.description, published: true, maxAttempts: null } })
      : await prisma.quiz.create({ data: { courseId: course.id, title: pack.quiz.title, description: pack.quiz.description, published: true, maxAttempts: null } });
    for (let i = 0; i < pack.quiz.questions.length; i++) {
      const prompt = pack.quiz.questions[i][0] as string;
      const options = pack.quiz.questions[i][1] as string[];
      const correctAnswer = pack.quiz.questions[i][2] as string;
      const explanation = pack.quiz.questions[i][3] as string;
      await prisma.quizQuestion.upsert({
        where: { quizId_position: { quizId: quiz.id, position: i + 1 } },
        update: { prompt, options, correctAnswer, explanation, points: 2 },
        create: { quizId: quiz.id, prompt, options, correctAnswer, explanation, points: 2, position: i + 1 }
      });
    }
    const existingAssignment = await prisma.assignment.findFirst({ where: { courseId: course.id, title: pack.assignment.title } });
    if (existingAssignment) {
      await prisma.assignment.update({ where: { id: existingAssignment.id }, data: { instructions: pack.assignment.instructions, maxPoints: pack.assignment.maxPoints, published: true } });
    } else {
      await prisma.assignment.create({ data: { courseId: course.id, title: pack.assignment.title, instructions: pack.assignment.instructions, maxPoints: pack.assignment.maxPoints, published: true } });
    }
  }
  const publishedCourses = await prisma.course.findMany({ where: { published: true } });
  for (const course of publishedCourses) {
    const courseQuiz = await prisma.quiz.findFirst({ where: { courseId: course.id, lessonId: null, published: true } });
    if (!courseQuiz) {
      const quiz = await prisma.quiz.create({
        data: { courseId: course.id, title: `${course.title} — Course Mastery Check`, description: "Course-wide formative assessment covering evidence, methods, reproducibility, limitations and ethical practice.", published: true, passingScore: 80 }
      });
      const qs = [
        ["Which answer best demonstrates mastery of the course?", ["A response that applies the course concepts accurately, shows reasoning and uses relevant evidence.", "A confident opinion without support.", "A copied definition without application.", "A conclusion that omits assumptions."], "A response that applies the course concepts accurately, shows reasoning and uses relevant evidence.", "Mastery requires accurate understanding, application and defensible evidence."],
        ["Why should a learner identify assumptions?", ["Assumptions define the scope and conditions of a claim or model.", "Assumptions make evidence unnecessary.", "Assumptions guarantee the answer.", "Assumptions are only relevant in mathematics."], "Assumptions define the scope and conditions of a claim or model.", "Stated assumptions make reasoning transparent and help identify limits."],
        ["What makes a source appropriate for academic work?", ["Credible authorship, relevant evidence, clear methods and traceable publication details.", "A high search ranking alone.", "A social media post with no supporting sources.", "An unattributed quotation."], "Credible authorship, relevant evidence, clear methods and traceable publication details.", "Source evaluation considers provenance, relevance, methods and traceability."],
        ["How should uncertainty be communicated?", ["State what is known, what is estimated and what remains unresolved.", "Hide uncertainty to make the conclusion persuasive.", "Treat all sources as equally reliable.", "Choose only evidence that confirms the first idea."], "State what is known, what is estimated and what remains unresolved.", "Transparent uncertainty is essential to sound academic reasoning."],
        ["What should a responsible applied assignment include?", ["A clear question, method, evidence, limitations and relevant ethical safeguards.", "Only a final answer.", "Unverified references and unsupported claims.", "No explanation of the process."], "A clear question, method, evidence, limitations and relevant ethical safeguards.", "A defensible assignment shows the process and evaluates its consequences."]
      ];
      for (let i = 0; i < qs.length; i++) {
        const [prompt, options, correctAnswer, explanation] = qs[i] as [string, string[], string, string];
        await prisma.quizQuestion.create({ data: { quizId: quiz.id, prompt, options, correctAnswer, explanation, points: 2, position: i + 1 } });
      }
    }
    const courseAssignment = await prisma.assignment.findFirst({ where: { courseId: course.id, published: true } });
    if (!courseAssignment) {
      await prisma.assignment.create({
        data: {
          courseId: course.id,
          title: `${course.title} — Applied Learning Portfolio`,
          instructions: `Prepare an applied portfolio for ${course.title}. State a bounded question or problem; explain the relevant concepts; use at least three credible sources; show methods, working and evidence; include a practical application; discuss limitations and alternative interpretations; address discipline-relevant ethics, safety or privacy; and cite sources consistently. Rubric: conceptual accuracy 20; reasoning and method 20; application 20; source quality 10; ethics and limitations 15; communication and reproducibility 15.`,
          maxPoints: 100,
          published: true
        }
      });
    }
  }
  console.log("Seeded " + courses.length + " Nova courses, " + assessmentBank.length + " formative quizzes and " + assessmentBank.length + " applied assignments.");
}
main().finally(async () => prisma.$disconnect());
