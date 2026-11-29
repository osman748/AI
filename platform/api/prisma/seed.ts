import "dotenv/config";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const courses = [
  { slug: "year-1-programming-foundations", year: 1, title: "Programming Foundations", description: "Python, discrete mathematics, calculus, Boolean logic and computer architecture.", lessons: [["Python environment and first program","Set up Python, run a script and explain the edit-run-debug cycle."],["Values, expressions and types","Work with numbers, strings, booleans and expressions."],["Control flow and functions","Use conditions, loops, parameters and return values."],["Data structures and testing","Explore lists, dictionaries, sets and introductory tests."],["Logic and computer systems","Connect Boolean reasoning to digital logic and computer architecture."]] },
  { slug: "year-2-programming-data-structures", year: 2, title: "Programming and Data Structures", description: "Java, C, object-oriented programming, algorithms, memory management and databases.", lessons: [["JVM and program execution","Trace source code through compilation, bytecode and runtime execution."],["Objects and dynamic dispatch","Model behaviour with classes, interfaces and composition."],["Algorithm analysis","Compare time and space complexity using worked examples."],["C pointers and memory","Study addresses, allocation, ownership risks and debugging."],["Relational data and transactions","Design a schema and explain ACID properties."]] },
  { slug: "year-3-operating-systems-networks", year: 3, title: "Operating Systems, Deep Networks & Distributed Fabrics", description: "Kernel boundaries, scheduling, sockets, information retrieval, Go concurrency and Raft.", lessons: [["Kernel and user-space boundaries","Explain privilege boundaries and system calls."],["Scheduling and deadlock analysis","Compare schedulers and apply the Banker's Algorithm."],["Sockets and TCP","Trace a connection and interpret sequence and acknowledgement numbers."],["Inverted indexes and TF-IDF","Build a small document index and calculate a term score."],["Distributed consensus","Explain leader election and log replication in Raft."]] },
  { slug: "year-4-computation-language-engineering", year: 4, title: "Computation and Language Engineering", description: "Theory of computation, compilers, Rust, TypeScript and CUDA.", lessons: [["Automata and formal languages","Represent a regular language with a finite automaton."],["Compiler pipeline","Trace lexical analysis, parsing and code generation."],["Rust ownership","Use ownership and borrowing to reason about memory safety."]] },
  { slug: "year-5-application-cloud-engineering", year: 5, title: "Application and Cloud Engineering", description: "Backend engineering, React, Next.js, containers, orchestration and event streaming.", lessons: [["Service boundaries and APIs","Design a small service contract."],["Frontend application architecture","Separate components, state and data access."],["Containers and deployment","Explain images, containers and orchestration."]] },
  { slug: "year-6-advanced-systems-ai-security", year: 6, title: "Advanced Systems, AI and Security", description: "Systems programming, machine learning, LLM engineering, cybersecurity and distributed systems.", lessons: [["Reproducible ML workflow","Define data splits, baselines and evaluation metrics."],["Transformer and LLM foundations","Describe tokenisation, attention and model limitations."],["Threat modelling","Identify assets, trust boundaries, threats and mitigations."]] },
  { slug: "year-7-specialisation-research", year: 7, title: "Specialisation and Research", description: "Cloud engineering, bioinformatics, enterprise databases, security, embedded systems, graphics and capstone research.", lessons: [["Choose a specialisation","Compare track scope, prerequisites and evidence of demand."],["Research question and method","Turn a practical problem into a testable research question."],["Capstone proposal","Define scope, ethics, evaluation and deliverables."]] }
];

async function main() {
  for (const c of courses) {
    const course = await prisma.course.upsert({ where: { slug: c.slug }, update: { title: c.title, description: c.description }, create: { slug: c.slug, year: c.year, title: c.title, description: c.description, published: true } });
    for (let i = 0; i < c.lessons.length; i++) {
      const [title, summary] = c.lessons[i];
      await prisma.lesson.upsert({ where: { courseId_position: { courseId: course.id, position: i + 1 } }, update: { title, summary, published: true }, create: { courseId: course.id, title, summary, position: i + 1, published: true } });
    }
  }
  console.log(`Seeded ${courses.length} Nova courses.`);
}
main().finally(async () => prisma.$disconnect());
