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

## Day 4: Dynamic analysis in isolation

**Concepts:** Use debugger breakpoints, memory inspection and controlled execution.

**Practical / evidence:** Trace a toy program and record state transitions.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 5: Vulnerability classes

**Concepts:** Study buffer errors, integer issues, unsafe parsing and memory safety mitigations.

**Practical / evidence:** Review intentionally vulnerable training code.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 6: Fuzzing and sanitizers

**Concepts:** Coverage-guided fuzzing, corpus minimization, ASan/UBSan and crash triage.

**Practical / evidence:** Fuzz a local toy parser.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 7: CTF reverse engineering

**Concepts:** Apply static/dynamic techniques to explicitly authorized challenges.

**Practical / evidence:** Complete one beginner sandbox challenge.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 8: Exploit mitigations

**Concepts:** ASLR, DEP/NX, stack canaries, PIE, sandboxing and defense-in-depth.

**Practical / evidence:** Compare binary protections on a local test build.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 9: Malware analysis reporting

**Concepts:** Indicators, behavior timelines, uncertainty and safe evidence handling.

**Practical / evidence:** Write a non-executable analytical report.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 10: Security research capstone

**Concepts:** Perform scoped assessment on an intentionally vulnerable target and propose remediation.

**Practical / evidence:** Submit scope, lab evidence, reproducibility and remediation report.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.


## Track assessment
Submit source, test evidence, architecture diagrams, reproducibility notes, cost/safety considerations and an oral defense.