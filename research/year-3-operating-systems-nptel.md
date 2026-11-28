# Year 3 Research Note: Operating Systems and Computer Architecture

**Research report:** NPTEL Free Courses: Computer Architecture and Operating Systems  
**Research run:** 01a22441-5bcd-7c5f-9c03-45e423b27ac7  
**Research retrieved:** 28 November 2026  
**Status:** Focused research note. Course availability and current session dates should be rechecked on the official course pages before learners enroll.

## Key finding

NPTEL offers free-to-learn lecture videos, weekly assignments and course materials for the courses covered by the research. The optional proctored certification examination is paid. Do not describe the certificate or exam as free. Confirm current exam pricing and dates on NPTEL/SWAYAM; course runs change.

## Recommended operating-systems pair

### Primary implementation-oriented course

**NOC: Introduction to Operating Systems — IIT Madras**  
Instructor: Prof. Chester Rebeiro  
Course code: `106106144`  
Official course page: https://nptel.ac.in/courses/106106144  
Reported preview: https://onlinecourses.nptel.ac.in/noc25_cs94/preview  
Archived preview: https://onlinecourses-archive.nptel.ac.in/noc16_cs10/preview

The research report describes an eight-week course and confirms modules covering introduction, memory management, processes, interrupts and context switching, scheduling, synchronization, deadlocks and OS security. It uses xv6 as an implementation context. Reported prerequisites are C, Computer Organization and Architecture, and x86 assembly; intended level is BE/MSc Computer Science.

**Mapping to supplied Year 3 topics:** strong foundation for kernel/process concepts, scheduling, synchronization and deadlocks. The research does not establish that this course alone teaches the entire supplied Year 3 network, retrieval, Go, or Raft syllabus.

### Complementary broad OS course

**NOC: Operating System Fundamentals — IIT Kharagpur**  
Instructor: Prof. Santanu Chattopadhyay  
Course code: `106105214`  
Official course page: https://nptel.ac.in/courses/106105214  
Reported preview: https://onlinecourses.nptel.ac.in/noc25_cs141/preview  
Other reported previews: https://onlinecourses.nptel.ac.in/noc24_cs108/preview and https://onlinecourses.nptel.ac.in/noc21_cs88/preview

The report describes a 12-week undergraduate course with coverage including process lifecycle and states, CPU scheduling, memory allocation and virtual memory, file systems and disk management, user interfaces and access control, protection and security. It is reported as GATE-aligned and has no stated prerequisites in the report.

**Mapping:** complements the IIT Madras course with broader conceptual coverage, particularly storage and file systems.

## Architecture prerequisite / reinforcement

The report recommends a progression that includes:

- Digital Circuits — IIT Kharagpur, course code `108105113`, https://nptel.ac.in/courses/108105113
- Computer Organization — IIT Madras, course code `106106092`, https://nptel.ac.in/courses/106106092
- Computer Architecture — IIT Delhi, course code `106102157`, https://nptel.ac.in/courses/106102157
- Advanced Computer Architecture — IIT Delhi, course code `106102229`, https://nptel.ac.in/courses/106102229
- Multi-Core Computer Architecture — IIT Guwahati, course code `106103184`, https://nptel.ac.in/courses/106103184

Use these as prerequisite or reinforcement resources where the learner's preparation requires them. They are not a substitute for checking the learner's actual prior coursework.

## Integrative systems course

**Design and Engineering of Computer Systems — IIT Bombay**  
Instructor: Prof. Mythili Vutukuru  
Course code: `106101234`  
Official page: https://nptel.ac.in/courses/106101234  
Reported archive syllabus: https://archive.nptel.ac.in/content/syllabus_pdf/106101234.pdf

The report describes this as an integrative course connecting operating systems, networking, virtualization, cloud, distributed systems, performance and reliability. A reported recent run was `noc25_cs24`; check the official page for current availability.

## Coverage limits against the supplied Year 3 syllabus

The supplied Year 3 outline explicitly includes:

- POSIX C Architecture, Cloud VM Layouts & Go Concurrency
- Information retrieval pipelines, inverted indexes and network sockets with Wireshark
- Ring 0 protection, MMU memory mapping, thread schedulers and Banker's Algorithm
- TCP congestion control, socket boundaries, Wireshark packet captures and Cisco Packet Tracer
- Crawling architectures, tf-idf, neural ranking, Raft consensus and Go channels

The NPTEL research supports OS and architecture course recommendations, but does **not** provide enough evidence to claim complete coverage of all these topics. Separate focused research and practical resources are still required for:

1. POSIX socket programming and Wireshark analysis
2. TCP congestion-control mechanics and packet-capture labs
3. Information retrieval: crawling, inverted indexes, tf-idf and neural ranking
4. Go concurrency and Raft consensus implementation
5. Cloud virtual-machine layouts
6. Cisco Packet Tracer access, terms and relevant lab exercises

## Verification cautions

- Some course entries in the report are marked as title-only or partially verified; do not promote those to fully vetted status without inspecting the primary syllabus.
- The report identifies some course run pages that returned loading-only content during retrieval. Recheck them before publishing current enrollment instructions.
- NPTEL course availability is time-dependent. The course catalogue page is more durable than a specific semester preview URL.
- Optional certification pricing is time-sensitive and must be confirmed before quoting a fee.

## Editorial decision for nova-se

Use IIT Madras Introduction to Operating Systems as the principal implementation-oriented OS course and IIT Kharagpur Operating System Fundamentals as a complementary broad OS course. Pair these with OSTEP as a supplementary text only after confirming the current book page and reuse terms. Keep the remaining Year 3 topics explicitly marked as resource gaps until separately researched.

---
This note summarizes the cited research run and is not a substitute for reviewing the live course pages and syllabi.
