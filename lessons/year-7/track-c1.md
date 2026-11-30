# Track C1 — Security Research & Sandbox Reverse Engineering

**Specialist studio option.** Choose one track, not all. Labs are educational and require permitted software/hardware; graphics and cloud workloads depend on device capabilities.

## Day 1: Security research lab setup, authorization and ethics

**Study time:** 100–130 minutes  
**Prerequisites:** Linux command line, basic C or Python, networking fundamentals and file permissions.  
**Tools:** A dedicated local VM or disposable container, snapshots, non-sensitive sample files, static analysis tools and Git. No public-target testing is permitted in this track.

### Learning outcomes
1. Distinguish authorized security testing from unauthorized access.
2. Build an isolated lab with snapshots and no sensitive host mounts.
3. Define scope, rules of engagement and stop conditions before testing.
4. Record evidence without collecting unnecessary personal information.
5. Explain responsible vulnerability disclosure and safe handling of research artifacts.

### 1. Authorization is a technical prerequisite
A tool's availability does not grant permission to use it against a system. Security research must have an explicit owner-approved scope, permitted methods, time window, rate limits, data-handling rules and emergency contact. Public IP addresses and internet-facing services are not automatically fair game.

This track uses intentionally vulnerable local programs, synthetic binaries, capture files and CTF-style exercises. Do not test school, employer, government, commercial or third-party systems without explicit written authorization.

### 2. Isolate the environment
Use a disposable VM with a snapshot taken before each experiment. Prefer host-only networking or a disconnected network for malware-like samples. Avoid shared folders, clipboard integration, USB passthrough and host credentials. If a tool needs network access for package installation, perform installation before loading any untrusted sample, then disconnect.

A container is useful but is not equivalent to a VM security boundary in every threat model. Never run an unknown executable on your everyday workstation.

### 3. Rules of engagement
Write a one-page scope document containing:
- systems and assets explicitly in scope;
- systems explicitly out of scope;
- permitted tests and prohibited actions;
- data that may be accessed and retained;
- rate limits and test window;
- stop conditions;
- reporting channel and disclosure timeline.

If scope is unclear, stop and ask the system owner. Do not infer permission from a bug bounty logo or an exposed endpoint.

### 4. Guided lab
1. Create a clean VM snapshot and record OS version.
2. Create a non-admin test account.
3. Create a working directory containing only synthetic sample files.
4. Disable host credential mounts and shared folders.
5. Configure isolated networking and verify that the test machine cannot reach unrelated networks.
6. Record the scope and stop conditions in a README.
7. Restore the snapshot and verify that the environment returns to its known baseline.

### 5. Independent practice
Create a research notebook template with date, authorization reference, scope, tool versions, sample hashes, commands, observations, evidence location and cleanup status. Use dummy data. Explain why screenshots and packet captures may contain secrets or personal information and how you will redact them.

### 6. Knowledge check
1. Does a publicly reachable server imply permission to test it?  
   **Answer:** No. Explicit authorization and scope are required.
2. Why take a VM snapshot?  
   **Answer:** It provides a known rollback point after experiments.
3. Is a container always a sufficient isolation boundary for unknown malware?  
   **Answer:** No. Isolation guarantees depend on the host and threat model; a disposable VM is preferable for this course.
4. What belongs in rules of engagement?  
   **Answer:** Scope, permitted methods, timing, limits, stop conditions, data handling and reporting.
5. When should a researcher stop?  
   **Answer:** When scope is unclear, unexpected sensitive data is exposed, system stability is threatened or a stop condition is reached.

### 7. Mastery evidence
Submit a lab diagram, isolation checklist, scope document, sample-handling procedure and restoration evidence. Do not include real credentials, personal data or third-party target details.

### 8. References
- NIST SP 800-115, *Technical Guide to Information Security Testing and Assessment*: https://csrc.nist.gov/pubs/sp/800/115/final — free official guidance.
- NIST SP 800-53, security and privacy controls: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final — free official publication.
- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide/ — free project guidance.
- FIRST, vulnerability disclosure resources: https://www.first.org/global/sigs/vulnerability-coordination/ — free coordination guidance.
- CISA vulnerability disclosure policy guidance: https://www.cisa.gov/vulnerability-disclosure-policy-template — free template; applicability varies.

## Day 2: Executable formats, file metadata and static triage

**Study time:** 100–130 minutes  
**Prerequisites:** C compilation, hexadecimal notation, operating-system processes and the isolated lab from Day 1.  
**Tools:** Linux `file`, `readelf`, `objdump`, `strings`, checksums and a synthetic compiled program.

### Learning outcomes
1. Identify common executable and object-file formats.
2. Explain ELF headers, sections, segments, symbols and dynamic dependencies.
3. Use static inspection tools without executing a sample.
4. Distinguish file metadata from evidence of malicious behaviour.
5. Produce a triage record with hashes, tool versions and confidence limits.

### 1. What an executable contains
On Linux, ELF (Executable and Linkable Format) files contain headers and metadata that describe architecture, entry points, sections, segments and symbols. Sections organize linker/compiler information such as code, data and symbol tables. Segments describe regions relevant to loading and runtime memory mapping. These are related but not identical views.

A file extension is not reliable evidence of its format. The `file` utility inspects content signatures and metadata, but its result is a classification, not a security verdict.

### 2. Worked inspection
Compile a harmless local program:
```c
#include <stdio.h>
int main(void) {
    puts("Nova static analysis lab");
    return 0;
}
```

Then inspect it without running:
```sh
sha256sum sample
file sample
readelf -h sample
readelf -S sample
readelf -l sample
readelf -d sample
objdump -h sample
strings -n 6 sample
```

Record the architecture, ELF class, endianness, entry point, loadable segments, dynamic dependencies and visible strings. A string may be unused data, and an imported library does not prove that the program calls a particular function.

### 3. Static triage workflow
1. Preserve the original sample read-only.
2. Calculate a cryptographic hash.
3. Identify file type and architecture.
4. Inspect headers, sections and segments.
5. Inspect imports, symbols and strings.
6. Compare with a known-good build or source if available.
7. Record what is known, inferred and unknown.

Never execute an unknown sample merely because static inspection is inconclusive.

### 4. Guided lab
1. Compile the harmless program with and without debug symbols.
2. Compare file size, symbol table and section metadata.
3. Build a static executable if your toolchain supports it and compare dynamic dependencies.
4. Strip symbols from a copy and observe what information is lost.
5. Hash each file and ensure the original artifact remains unchanged.
6. Explain why section names and strings alone do not prove runtime behaviour.

### 5. Independent practice
Write a static triage report for three self-compiled binaries: debug, stripped and dynamically linked. Include hash, format, architecture, entry point, segment summary, dependencies and a confidence statement. Do not label any binary malicious without behavioural evidence and a defined detection criterion.

### 6. Knowledge check
1. What is ELF?  
   **Answer:** A common executable and object-file format used on Unix-like systems.
2. What is the difference between a section and a segment?  
   **Answer:** Sections organize link-time content; segments describe loadable/runtime mappings.
3. Does a suspicious string prove malicious behaviour?  
   **Answer:** No. It is one clue that requires context and corroboration.
4. Why hash a sample before analysis?  
   **Answer:** To identify the exact artifact and detect unintended changes.
5. Does `readelf` execute the program?  
   **Answer:** No. It inspects ELF metadata.

### 7. Mastery evidence
Submit hashes, command transcript, annotated ELF header and segment summary, dependency analysis and limitations. All analyzed binaries must be self-built or explicitly provided for the exercise.

### 8. References
- System V ABI, ELF specification: https://refspecs.linuxfoundation.org/elf/elf.pdf — free technical specification.
- Linux man-pages, `elf(5)`: https://man7.org/linux/man-pages/man5/elf.5.html — free manual.
- GNU Binutils documentation: https://sourceware.org/binutils/docs/ — free tool documentation.
- LLVM Object File formats documentation: https://llvm.org/docs/ — free tool documentation.
- Reproducible Builds documentation: https://reproducible-builds.org/docs/ — free guidance.

## Day 3: Ghidra navigation, disassembly and control-flow reasoning

**Study time:** 110–140 minutes  
**Prerequisites:** C functions, pointers, assembly basics, ELF format and the isolated environment.  
**Tools:** Ghidra, a harmless self-compiled program and a debugger/disassembler. Use only binaries you own or have permission to analyze.

### Learning outcomes
1. Import an ELF file into Ghidra and identify architecture and entry points.
2. Distinguish disassembly from decompilation.
3. Navigate functions, cross-references, strings and control-flow graphs.
4. Relate a small C function to its assembly-level operations.
5. Record uncertainty when reconstructing source-level intent from machine code.

### 1. Disassembly versus decompilation
Disassembly translates machine instructions into assembly mnemonics. Decompilation attempts to reconstruct higher-level structures and types. It is an approximation: compiler optimizations, inlining, stripped symbols and undefined behaviour can make the original source difficult or impossible to recover exactly.

A decompiler's variable names and types are inferred. Treat them as hypotheses, not original source facts.

### 2. Worked example
Compile a harmless function:
```c
int classify(int value) {
    if (value < 0) return -1;
    if (value == 0) return 0;
    return 1;
}
```

Build with debug and optimized variants. Import each into Ghidra, locate `classify`, inspect the control-flow graph and compare the decompiled output. Optimization may combine branches or remove obvious operations. The two binaries may implement the same function with different instruction sequences.

### 3. Guided lab
1. Import the debug binary and confirm the architecture and compiler metadata.
2. Run analysis with default safe options.
3. Locate `main` and `classify`.
4. Rename inferred variables based on evidence from the source you wrote.
5. Inspect call references and the control-flow graph.
6. Repeat with an optimized and stripped binary.
7. Record what became harder to infer and why.

### 4. Independent practice
Analyze a second self-compiled program containing a loop, a switch and a call to a helper function. Produce a function map and explain three control-flow decisions in assembly terms. Compare the decompiler's output with the original source and list at least two differences caused by compilation.

### 5. Knowledge check
1. What does a disassembler produce?  
   **Answer:** Assembly instructions corresponding to machine code.
2. What does a decompiler attempt?  
   **Answer:** To reconstruct higher-level program structures from machine code.
3. Are inferred variable names original source names?  
   **Answer:** Not necessarily; they are often analyst-generated or inferred.
4. Why compare debug and optimized builds?  
   **Answer:** Optimization changes code structure and can obscure source-level constructs.
5. What is a cross-reference?  
   **Answer:** A reference showing where a symbol, address or data item is used or accessed.

### 6. Mastery evidence
Submit the source and build commands, Ghidra project notes, annotated control-flow graph, selected assembly excerpt and a comparison with decompiled output. State which conclusions are directly observed and which are inferred.

### 7. References
- Ghidra documentation: https://ghidra-sre.org/ — free tool and documentation; inspect the current licence.
- Ghidra beginner resources: https://github.com/NationalSecurityAgency/ghidra — official open-source repository.
- GNU objdump documentation: https://sourceware.org/binutils/docs/binutils/objdump.html — free reference.
- Intel Software Developer Manuals: https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html — free architecture reference.
- Arm documentation: https://developer.arm.com/documentation — free documentation access varies by document.

## Day 4: Dynamic analysis in an isolated laboratory

**Study time:** 110–140 minutes  
**Prerequisites:** Day 1 isolation rules, ELF inspection, Ghidra navigation, process and memory basics.  
**Tools:** Disposable VM, debugger such as GDB, system-call tracer such as strace, a harmless self-built program and synthetic input files.

### Learning outcomes
1. Distinguish static analysis from dynamic analysis.
2. Observe process execution, system calls and memory state in a controlled environment.
3. Set breakpoints and inspect registers, stack frames and variables in a program you own.
4. Correlate runtime observations with source and disassembly.
5. Explain why observed behaviour is limited to the tested inputs and environment.

### 1. Static and dynamic evidence
Static analysis inspects a program without executing it. Dynamic analysis observes a program while it runs. Static evidence can identify imports, control-flow structure and suspicious constants; dynamic evidence can show actual paths, system calls and memory effects for a particular execution.

Neither approach is complete. A program may behave differently for different inputs, environment variables, time, permissions or network conditions. Dynamic analysis can also alter timing and behaviour because instrumentation adds overhead.

### 2. Worked example: observe a file read
Build a harmless C program that opens a local test file, reads a bounded number of bytes and prints the count. Run it under:
```sh
strace -e trace=openat,read,close ./reader sample.txt
```
Then use GDB to set a breakpoint at the read-handling function, step through the call and inspect the return value. Compare the observed calls with the source code. Do not trace personal files or processes outside the lab.

### 3. Debugger essentials
A debugger can:
- set a breakpoint at a source line or function;
- continue until the next breakpoint;
- step over or into a function;
- inspect local variables and registers;
- view stack frames;
- examine memory addresses.

Optimized binaries may remove or transform variables, making source-level inspection incomplete. Use a debug build for the first exercise and compare with an optimized build afterwards.

### 4. Guided lab
1. Compile a simple file-reader with debug symbols.
2. Use GDB to break before and after a read call.
3. Record the return value for a normal file, an empty file and a missing file.
4. Run strace and identify open, read and close operations.
5. Compare the trace with source-level expectations.
6. Repeat with an optimized build and document differences.
7. Restore the VM snapshot after the exercise.

### 5. Independent practice
Create a dynamic-analysis report with sample hash, VM snapshot ID, environment, exact input, commands, observed system calls, debugger observations and conclusion. Include one example of behaviour that cannot be inferred from the single run. Do not execute unknown malware or connect samples to the internet.

### 6. Knowledge check
1. What does dynamic analysis observe?  
   **Answer:** Runtime behaviour under a particular execution, input and environment.
2. Does one execution prove all program paths?  
   **Answer:** No. It only exercises a subset of possible behaviour.
3. Why can optimized code be harder to debug?  
   **Answer:** Variables and control flow may be transformed or removed.
4. What does strace show on Linux?  
   **Answer:** System calls and signals observed for the traced process.
5. Why isolate the lab?  
   **Answer:** To reduce risk to host systems and unrelated networks.

### 7. Mastery evidence
Submit source, debug build, strace transcript, GDB notes and a comparison between static predictions and runtime observations. Include sample hash and environment details.

### 8. References
- GDB documentation: https://sourceware.org/gdb/documentation/ — free tool reference.
- strace manual: https://strace.io/ — free tool documentation.
- Linux man-pages: https://man7.org/linux/man-pages/ — free system-call references.
- NIST SP 800-86, *Guide to Integrating Forensic Techniques into Incident Response*: https://csrc.nist.gov/pubs/sp/800/86/final — free official guidance.

## Day 5: Vulnerability classes, secure coding and root-cause analysis

**Study time:** 110–140 minutes  
**Prerequisites:** C memory safety, pointers, dynamic allocation, input validation and basic threat modelling.  
**Tools:** Local toy programs, compiler warnings, AddressSanitizer, static analysis and unit tests. All examples must remain local and non-deployable.

### Learning outcomes
1. Distinguish a vulnerability class from a specific exploit.
2. Explain common memory-safety and input-validation defects.
3. Identify root causes in small intentionally vulnerable programs.
4. Correct defects using bounds checks, safer APIs and explicit invariants.
5. Write regression tests and describe residual risk.

### 1. Vulnerability class versus exploit
A vulnerability is a weakness that can violate a security property. An exploit is a technique that triggers or abuses a vulnerability. This lesson focuses on understanding and fixing root causes in toy code, not developing payloads against real software.

Examples:
- out-of-bounds access;
- use-after-free;
- integer overflow leading to undersized allocation;
- format-string misuse;
- path traversal caused by unsafe path construction;
- missing authorization checks.

### 2. Worked example: unsafe string copy
```c
#include <stdio.h>
#include <string.h>

void greet(const char *name) {
    char message[16];
    snprintf(message, sizeof message, "Hi %.10s", name);
    puts(message);
}
```

This corrected example bounds the formatted output. A vulnerable version that copies an unbounded input into a fixed-size array can write beyond the object. The root cause is a mismatch between input length and destination capacity. Do not rely on input being short because it appears short in a manual test.

### 3. Integer and allocation-size reasoning
Suppose a program allocates `count * sizeof(struct Item)`. If count is attacker-controlled and multiplication overflows size_t, the allocation may be smaller than the number of elements the program later writes. Validate count and check multiplication before allocation. The safe rule is to prove the requested size is representable before multiplying.

### 4. Guided lab
1. Review a set of small toy functions containing one defect each.
2. Identify the violated invariant and the source line.
3. Compile with warnings and AddressSanitizer.
4. Write a minimal test that demonstrates the defect without a payload or external target.
5. Fix the root cause.
6. Add a regression test and re-run the diagnostic build.
7. Record whether the fix changes the API contract.

### 5. Independent practice
Create a secure-code review checklist for a C parser that reads a length-prefixed message. Cover bounds, integer overflow, allocation failure, input truncation, ownership, error cleanup and authorization. Review your own toy parser and produce findings with severity rationale and remediation. Do not write exploit payloads for public services.

### 6. Knowledge check
1. Is every bug a security vulnerability?  
   **Answer:** No. A bug becomes security-relevant when it can violate a security property or be reached in a harmful context.
2. What is the root cause of a buffer overflow?  
   **Answer:** An access writes or reads outside the bounds of the intended object, often due to missing length validation.
3. Why check multiplication before allocation?  
   **Answer:** Integer overflow can make the allocated size smaller than intended.
4. What is a regression test?  
   **Answer:** A test that ensures a previously fixed defect does not return.
5. Why is patching the symptom insufficient?  
   **Answer:** The underlying invariant violation may remain reachable through another path.

### 7. Mastery evidence
Submit defect analysis, safe corrected code, tests, sanitizer output and a concise secure-code review. Clearly distinguish the root cause, impact, preconditions and residual limitations.

### 8. References
- SEI CERT C Coding Standard: https://wiki.sei.cmu.edu/confluence/display/c/ — free secure-coding guidance.
- CWE database: https://cwe.mitre.org/ — free weakness taxonomy and examples.
- OWASP Secure Coding Practices: https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/ — free guidance.
- Clang AddressSanitizer: https://clang.llvm.org/docs/AddressSanitizer.html — free tool documentation.
- NIST Secure Software Development Framework (SSDF): https://csrc.nist.gov/Projects/ssdf — free guidance.

## Day 6: Fuzz testing, sanitizers and property-based validation

**Study time:** 110–140 minutes  
**Prerequisites:** C parsing, input validation, unit testing, compiler instrumentation and the isolated lab.  
**Tools:** libFuzzer or AFL++ in a local VM, AddressSanitizer, a small parser you own and a bounded synthetic corpus.

### Learning outcomes
1. Explain fuzz testing and distinguish mutation-based from generation-based approaches.
2. Create a small fuzz target for a parser you own.
3. Use sanitizers to detect memory errors during fuzz execution.
4. Minimize and preserve a crashing input as a regression case.
5. Set time, memory and input-size limits for a safe fuzzing campaign.

### 1. What fuzzing does
Fuzz testing supplies many inputs to a program, often mutating a seed corpus or generating values from a grammar. The goal is to discover crashes, hangs, assertion failures or invariant violations. A fuzzer explores inputs; it does not prove correctness.

Coverage-guided fuzzers use instrumentation to favour inputs that reach new code paths. Sanitizers can detect certain memory defects during execution. The combination is powerful for local parsers and libraries.

### 2. Worked harness concept
A fuzz target should accept arbitrary bytes and pass them to a bounded parser that returns success or a controlled error. It must not perform external network operations, modify real files or access secrets. The harness should treat all input as untrusted and avoid unbounded allocations.

### 3. Guided lab
1. Write a parser for a small length-prefixed record format.
2. Define the valid grammar and maximum record size.
3. Create seed inputs for empty, valid, truncated and oversized records.
4. Compile with AddressSanitizer and the selected fuzzer.
5. Run for a short, bounded interval in the VM.
6. If a crash occurs, save the exact input, minimize it and reproduce it directly.
7. Fix the defect and add the minimized input as a regression test.
8. Repeat with a new seed set and record coverage growth.

### 4. Property-based tests
In addition to fuzzing, state properties:
- parsing a valid record then serializing it should preserve the logical fields;
- parsing a truncated record should return an error, not read beyond the input;
- accepted lengths never exceed the configured maximum;
- repeated parsing of the same bytes should produce the same result.

Property-based testing checks general invariants over generated values, while fuzzing often focuses on unexpected byte sequences and coverage.

### 5. Independent practice
Prepare a bounded fuzzing report with harness source, compiler flags, fuzzer version, corpus checksums, time limit, memory limit, crashes found, minimized reproducers, fixes and regression tests. Do not run fuzzers against production services or third-party binaries.

### 6. Knowledge check
1. Does fuzzing prove that a parser is secure?  
   **Answer:** No. It explores a finite set of inputs and can reveal defects but cannot prove absence.
2. What does coverage-guided fuzzing use to guide input generation?  
   **Answer:** Instrumentation feedback about code paths or coverage.
3. Why minimize a crashing input?  
   **Answer:** A smaller reproducer makes root-cause analysis and regression testing easier.
4. Why combine fuzzing with sanitizers?  
   **Answer:** Sanitizers can detect memory errors reached during fuzz execution.
5. Why bound time and memory?  
   **Answer:** To keep experiments controlled and prevent resource exhaustion.

### 7. Mastery evidence
Submit harness, corpus, flags, bounded run log, minimized test cases, fixes and regression suite. Explain the properties tested and the limits of the campaign.

### 8. References
- LLVM libFuzzer documentation: https://llvm.org/docs/LibFuzzer.html — free tool documentation.
- AFL++ documentation: https://aflplus.plus/docs/ — free tool documentation.
- Google OSS-Fuzz: https://google.github.io/oss-fuzz/ — free project guidance; intended for projects with authorization.
- Hypothesis documentation: https://hypothesis.readthedocs.io/ — free Python property-based testing documentation.
- AddressSanitizer: https://clang.llvm.org/docs/AddressSanitizer.html — free tool documentation.

## Day 7: CTF reverse engineering — safe challenge methodology

**Study time:** 110–140 minutes  
**Prerequisites:** ELF, Ghidra, debugger, C control flow, memory-safety concepts and authorization rules.  
**Tools:** Offline CTF challenge binaries explicitly provided for training, Ghidra, GDB and a disposable VM.

### Learning outcomes
1. Establish the scope and provenance of a reverse-engineering challenge.
2. Form hypotheses from strings, symbols, control flow and input validation.
3. Trace a program's decision logic using static and dynamic evidence.
4. Explain a challenge solution without publishing a reusable attack against a real target.
5. Write a reproducible technical note with hashes, commands and uncertainty.

### 1. Challenge methodology
A reverse-engineering challenge is a bounded exercise with an explicit goal and supplied artifact. Start by reading the challenge rules and checking the sample hash. Identify file type, architecture and protections before opening the decompiler. Build a hypothesis about the program's input and state transitions, then test it with controlled inputs.

Do not scan external infrastructure, attack challenge organizers or reuse challenge techniques against systems outside the explicit scope.

### 2. Worked reasoning example
Suppose a toy program accepts a four-character code and prints either "accepted" or "rejected". Static inspection reveals a comparison function and a branch to the accepted message. Rather than guessing from strings, trace the input path:
1. locate input-reading function;
2. identify length validation;
3. follow the comparison call;
4. inspect the branch condition;
5. verify the behaviour with the supplied test harness.

The conclusion should be supported by the code path, not merely by a string found in the binary.

### 3. Guided lab
1. Import an offline beginner CTF binary supplied by the course.
2. Record hash, architecture and protections.
3. Locate main, input handling and validation branches.
4. Annotate a control-flow graph.
5. Use the debugger with a harmless test input to confirm a hypothesis.
6. Write a report explaining the program's logic and the evidence for each conclusion.
7. Restore the VM snapshot.

### 4. Independent practice
Analyze a second benign challenge with a different control-flow structure. Submit a function map, pseudocode, a trace of the decision path and a reproducibility note. Do not include weaponized payloads or instructions for attacking a public service.

### 5. Knowledge check
1. Why verify challenge scope before analysis?  
   **Answer:** The supplied artifact and rules define what is authorized.
2. Does finding a password-like string prove it is used?  
   **Answer:** No. It may be unused data or a decoy.
3. What is a control-flow graph?  
   **Answer:** A representation of basic blocks and possible control transfers.
4. Why combine static and dynamic evidence?  
   **Answer:** Static analysis suggests possible paths; controlled execution tests specific hypotheses.
5. What makes a reverse-engineering report reproducible?  
   **Answer:** Sample hash, tool versions, exact inputs, commands and evidence.

### 6. Mastery evidence
Submit a safe challenge report, control-flow diagram, evidence table and a short defense of the reasoning. Clearly separate observed facts from inferred intent.

### 7. References
- picoCTF practice platform: https://picoctf.org/ — free educational challenges; follow platform rules.
- pwn.college: https://pwn.college/ — free educational systems/security curriculum; use only its provided environment.
- Ghidra documentation: https://ghidra-sre.org/ — free tool documentation.
- NIST SP 800-115: https://csrc.nist.gov/pubs/sp/800/115/final — free testing guidance.

## Day 8: Exploit mitigations and defense-in-depth

**Study time:** 110–140 minutes  
**Prerequisites:** C memory safety, executable formats, process memory and vulnerability root-cause analysis.  
**Tools:** Linux compiler toolchain, readelf, compiler hardening options and self-built toy programs.

### Learning outcomes
1. Explain the purpose of stack canaries, ASLR, NX/DEP, PIE, RELRO and control-flow protections.
2. Identify which protections are enabled in a self-built binary.
3. Explain why mitigations reduce exploitability but do not repair the underlying bug.
4. Compare hardened and unhardened builds using metadata and benign tests.
5. Recommend layered defensive controls and secure development practices.

### 1. Mitigations are layers
Memory-safety defects should be fixed at source. Runtime mitigations add defense in depth:
- **Stack canaries** can detect some stack corruption before a function returns.
- **ASLR** randomizes locations of memory regions, increasing uncertainty for attackers.
- **NX/DEP** marks memory regions non-executable where supported.
- **PIE** allows the main executable to be relocated, supporting address randomization.
- **RELRO** hardens relocation-related data.
- **Control-flow integrity** restricts certain unexpected control transfers.

The exact mechanisms and guarantees depend on OS, compiler, linker, architecture and runtime configuration.

### 2. Worked comparison
Build a harmless program twice:
```sh
cc -O2 -Wall -Wextra -fstack-protector-strong -D_FORTIFY_SOURCE=2 -fPIE -pie sample.c -Wl,-z,relro,-z,now -o hardened
cc -O0 -g sample.c -o baseline
```
Inspect both with:
```sh
readelf -h -l -d hardened
readelf -h -l -d baseline
```
Record PIE type, GNU_STACK permissions, dynamic flags and other visible hardening indicators. Toolchain defaults may already enable some protections; record the actual compiler and linker versions.

### 3. Guided lab
1. Compile the baseline and hardened versions of a safe program.
2. Inspect ELF metadata and compare enabled protections.
3. Use a deliberately safe input to verify both binaries behave the same.
4. Review compiler warnings and static-analysis findings.
5. Remove the defect at source and show that hardening is not a substitute for correction.
6. Document which protections are not visible or not applicable to the chosen platform.

### 4. Independent practice
Prepare a hardening checklist for a small C service. Include compiler flags, dependency updates, least privilege, sandboxing, input validation, fuzz testing, code review and runtime monitoring. For each control, state the threat it mitigates and the risk it does not address.

### 5. Knowledge check
1. Does ASLR fix an out-of-bounds write?  
   **Answer:** No. It changes address predictability; the source defect remains.
2. What does NX/DEP aim to prevent?  
   **Answer:** Execution of code from memory regions marked non-executable.
3. What does PIE enable?  
   **Answer:** Relocation of the main executable, supporting address randomization.
4. Are compiler hardening flags identical across all toolchains?  
   **Answer:** No. Availability and defaults vary.
5. What is defense in depth?  
   **Answer:** Multiple complementary controls so that failure of one control does not automatically cause total compromise.

### 6. Mastery evidence
Submit build commands, compiler/linker versions, ELF inspection output, comparison table and a layered hardening plan. Explain at least two residual risks.

### 7. References
- GCC instrumentation options: https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html — free official documentation.
- GNU ld options: https://sourceware.org/binutils/docs/ld/Options.html — free reference.
- Linux kernel documentation, self-protection: https://docs.kernel.org/security/self-protection.html — free technical documentation.
- NIST Secure Software Development Framework: https://csrc.nist.gov/Projects/ssdf — free guidance.
- OWASP Secure Coding Practices: https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/ — free guidance.

## Day 9: Malware-analysis reporting, evidence handling and communication

**Study time:** 100–130 minutes  
**Prerequisites:** Safe lab setup, static triage, dynamic analysis, threat modelling and evidence documentation.  
**Tools:** Synthetic or instructor-provided benign analysis artifacts, isolated VM, hashes, report template and optional YARA for a harmless test string.

### Learning outcomes
1. Structure a malware-analysis report for technical and non-technical readers.
2. Preserve artifact identity and evidence provenance.
3. Distinguish observed behaviour, indicators, hypotheses and attribution.
4. Explain why static indicators and sandbox observations have false-positive/false-negative limitations.
5. Recommend containment and defensive follow-up without distributing harmful samples.

### 1. Evidence before attribution
A report should state what was analyzed, how it was obtained, its cryptographic hash, environment and exact test conditions. An observed file write is a fact; the intent behind that write is an inference. A domain string in a binary is an indicator to investigate, not proof that the program contacted that domain.

Attribution to a person or group requires strong, independent evidence. Similar strings, compiler artifacts or shared infrastructure alone are insufficient.

### 2. Worked report structure
Use these sections:
- executive summary and scope;
- sample identification and hashes;
- environment and tools;
- static observations;
- dynamic observations and exact inputs;
- indicators and confidence;
- impact hypothesis;
- defensive recommendations;
- limitations and unanswered questions;
- evidence handling and cleanup.

Mark each claim as **observed**, **inferred** or **unknown**. Include confidence rationale.

### 3. Guided lab
Use a benign instructor-provided sample with known behaviour:
1. Calculate its hash.
2. Inspect file type and imports.
3. Run it only in the isolated lab if the exercise explicitly authorizes execution.
4. Record file/process changes using approved monitoring tools.
5. Compare the observations with the instructor's expected behaviour.
6. Draft a report without asserting malicious intent when the sample is benign.
7. Clean the VM and verify snapshot restoration.

### 4. Independent practice
Write a two-page report on a simulated incident using synthetic logs and a harmless test program. Include an executive summary for management, a technical appendix for responders, confidence levels, containment recommendations and a list of evidence that would be required before attribution.

### 5. Knowledge check
1. Is a file hash proof that a file is malicious?  
   **Answer:** No. It identifies the exact bytes; classification requires additional evidence.
2. Why distinguish observed and inferred statements?  
   **Answer:** It prevents hypotheses from being presented as facts.
3. Does a sandbox run reveal every behaviour?  
   **Answer:** No. Behaviour may depend on inputs, environment, timing or anti-analysis conditions.
4. What is a false positive?  
   **Answer:** A benign artifact or behaviour incorrectly classified as malicious.
5. Why avoid unsupported attribution?  
   **Answer:** Attribution has high evidentiary requirements and errors can cause serious harm.

### 6. Mastery evidence
Submit the report, sample hash, environment record, evidence table, confidence rationale and cleanup confirmation. Do not include live malware, credentials or personal data in the submission.

### 7. References
- NIST SP 800-86, digital forensics and incident response: https://csrc.nist.gov/pubs/sp/800/86/final — free official guidance.
- CISA malware analysis and incident response resources: https://www.cisa.gov/resources-tools — free official resources.
- YARA documentation: https://yara.readthedocs.io/ — free tool documentation; rule accuracy requires validation.
- FIRST incident response resources: https://www.first.org/ — free community guidance.
- MITRE ATT&CK: https://attack.mitre.org/ — free knowledge base; techniques are not proof of attribution.

## Day 10: Security research capstone, disclosure and defense

**Study time:** 2–3 project days plus a 20–30 minute defense  
**Prerequisites:** Days 1–9 of this track.  
**Tools:** Isolated lab, Git, static/dynamic analysis tools and a presentation/reporting tool.

### Capstone brief
Conduct a bounded security analysis of a self-built or explicitly instructor-provided program. Identify one weakness or defensive property, reproduce it safely in the isolated environment, explain the root cause, propose and test a correction, and produce a responsible technical report. Do not attack public systems or create a reusable weaponized exploit.

### Learning outcomes
You will demonstrate that you can:
1. define an authorized scope and rules of engagement;
2. preserve sample identity and reproducible evidence;
3. use static and dynamic analysis appropriately;
4. explain a vulnerability or hardening property at root-cause level;
5. implement and test a defensive correction;
6. communicate impact, uncertainty and remediation;
7. describe responsible disclosure and evidence handling.

### 1. Acceptable project choices
- audit a self-written parser for memory-safety defects;
- compare hardened and baseline builds;
- analyze a supplied benign challenge binary;
- fuzz a local parser and fix a discovered crash;
- build a static triage and provenance report for synthetic artifacts.

### 2. Required deliverables
- authorization and scope statement;
- sample hash and provenance;
- threat model and security property;
- static analysis notes and runtime evidence if applicable;
- root-cause analysis;
- corrected implementation and regression tests;
- hardening comparison;
- report with observed/inferred/unknown labels;
- cleanup evidence and limitations;
- reproducible Git repository and oral defense.

### 3. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Authorization and lab safety | 15% | Scope, isolation and cleanup |
| Technical analysis | 20% | Static/dynamic evidence and reasoning |
| Root-cause correctness | 20% | Defect explanation and proof |
| Remediation and testing | 20% | Patch, regression tests and hardening |
| Reporting and reproducibility | 15% | Evidence handling and clean rerun |
| Oral defense | 10% | Clear explanation and limitations |

Any project involving out-of-scope targets, unapproved data collection or unsafe sample execution fails the safety requirement regardless of technical quality.

### 4. Defense questions
- What exactly was authorized and what was excluded?
- What is directly observed versus inferred?
- Which invariant did the defect violate?
- How does the patch restore that invariant?
- What do the tests prove and what do they not prove?
- Which mitigations remain useful after the source fix?
- How did you preserve sample identity and clean the environment?
- What would responsible disclosure require if this were a real third-party issue?

### 5. Mastery evidence
Submit the repository, scope, hashes, report, corrected code, tests, tool versions, evidence and defense. The reviewer must be able to reproduce the safe demonstration from a clean lab. Do not include exploit payloads against real systems or claim external authorization that was not obtained.

### 6. References
- NIST SP 800-115: https://csrc.nist.gov/pubs/sp/800/115/final — free official testing guide.
- NIST SSDF: https://csrc.nist.gov/Projects/ssdf — free secure development framework.
- CISA Vulnerability Disclosure Policy Template: https://www.cisa.gov/vulnerability-disclosure-policy-template — free template.
- OWASP Testing Guide: https://owasp.org/www-project-web-security-testing-guide/ — free guidance.
- MITRE CWE: https://cwe.mitre.org/ — free weakness taxonomy.

