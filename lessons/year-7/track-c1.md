# Track C1 — Security Research & Sandbox Reverse Engineering

**Specialist studio option.** Choose one track, not all. Labs are educational and require permitted software/hardware; graphics and cloud workloads depend on device capabilities.

## Day 1: Safe security research lab, authorisation and evidence handling

**Study time:** 100–130 minutes  
**Prerequisites:** Linux command line, networking basics, file permissions and professional ethics.  
**Tools:** Disposable VM, hypervisor, snapshot support, local-only virtual network, checksums and evidence notebook.

### Learning outcomes
1. Define written authorisation, scope, rules of engagement and stop conditions.
2. Build an isolated lab that cannot reach public or institutional systems.
3. Explain snapshots, non-routable networks and safe sample handling.
4. Preserve evidence provenance and chain-of-custody metadata.
5. Distinguish defensive security research from unauthorised access.

### 1. Authorisation and scope
Security testing is permitted only against assets for which the researcher has explicit authority. Scope identifies the target systems, permitted methods, time window, data handling, contact and emergency stop process. A public IP address, downloadable binary or CTF-style appearance does not itself grant permission to test a system.

Define the target as a local intentionally vulnerable VM or purpose-built toy binary. Do not scan or exploit third-party infrastructure, public IP ranges, university networks or cloud services without written approval.

### 2. Isolation model
A safe lab uses disposable virtual machines, snapshots and a host-only or otherwise non-routable network. Disable shared folders, clipboard and drag-and-drop unless required and understood. Use synthetic data. Keep analysis samples in a dedicated directory with restricted permissions. Do not run unknown binaries on a personal host or production machine.

A VM snapshot is a recovery mechanism, not a guarantee of containment. Keep the hypervisor and host patched, avoid bridging the lab to production networks and shut down the environment when finished.

### 3. Evidence provenance
Record sample filename, SHA-256 hash, source, acquisition date, authorisation/scope ID, tool versions, VM image/version and every analysis action. Store screenshots, logs and notes with timestamps. Never alter the original sample; make a working copy and record its hash.

### 4. Worked lab setup
Create one analysis VM and one isolated target VM. Assign private host-only addresses, verify neither can route to the public internet, take clean snapshots and create a synthetic test file. Demonstrate that a snapshot rollback restores the expected state. Record the VM network settings and the exact commands used to verify isolation.

### 5. Guided lab
1. Write a one-page rules-of-engagement document for a local toy target.
2. Create a disposable VM and a host-only network.
3. Disable unnecessary host integration features.
4. Take a clean snapshot and record its identifier.
5. Create a synthetic sample and calculate its SHA-256 hash.
6. Copy the sample to the working directory and verify the hash matches.
7. Perform a harmless inspection and record tool/version/output.
8. Revert the snapshot and verify the lab returns to its baseline.

### 6. Independent practice
Prepare a security research plan for a deliberately vulnerable training application. Define scope, allowed actions, prohibited actions, data handling, evidence retention, contact and stop conditions. Identify at least five ways the lab could accidentally escape its intended boundary and how each is mitigated.

### 7. Knowledge check
1. Does public accessibility imply permission to test?  
   **Answer:** No. Explicit authorisation and scope are required.
2. What does a host-only network achieve?  
   **Answer:** It limits VM communication to the host/host-only network rather than routing onto public or production networks.
3. Why hash the original sample?  
   **Answer:** To identify it and detect unintended modification.
4. Is a VM snapshot a complete security boundary?  
   **Answer:** No. Host/hypervisor vulnerabilities and unsafe integration settings remain risks.
5. What is a stop condition?  
   **Answer:** A defined event that requires testing to pause or terminate, such as unexpected access to out-of-scope data or system instability.

### 8. Mastery evidence
Submit scope/rules-of-engagement document, lab network diagram, VM configuration, snapshot evidence, sample hash, tool inventory and evidence-handling log.

### 9. References
- NIST SP 800-115, Technical Guide to Information Security Testing: https://csrc.nist.gov/pubs/sp/800/115/final — free government guidance.
- NIST SP 800-61, Computer Security Incident Handling Guide: https://csrc.nist.gov/pubs/sp/800/61/r2/final — free government guidance.
- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide/ — free project guidance.
- MITRE ATT&CK: https://attack.mitre.org/ — knowledge base for defensive analysis; not authorisation to test.
- VirtualBox documentation: https://www.virtualbox.org/wiki/Documentation — free official documentation.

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
**Prerequisites:** C functions, calling conventions, executable formats, registers and stack-frame concepts.  
**Tools:** Ghidra, a purpose-built benign toy binary, debugger and isolated analysis VM.

### Learning outcomes
1. Navigate a disassembler/decompiler project and record tool version.
2. Identify function boundaries, cross-references and control-flow blocks.
3. Explain how calling conventions pass arguments and return values.
4. Distinguish disassembly from decompilation and source-level truth.
5. Annotate a toy binary with evidence-backed function hypotheses.

### 1. Disassembly and decompilation
Disassembly maps machine-code bytes to assembly instructions. Decompilation attempts to reconstruct higher-level pseudocode. The result is an approximation: variable names, types, source structure and control flow may be inferred incorrectly, especially after optimisation or obfuscation.

Treat decompiler output as a hypothesis generator. Verify important claims against instruction bytes, calling convention, cross-references and controlled execution of the benign target.

### 2. Functions and control flow
A function may have a prologue/epilogue, register saves, stack allocation, branches and calls, but optimised code can omit or transform familiar patterns. A control-flow graph represents basic blocks and possible branches. Cross-references show where an address is referenced from code or data; they do not automatically explain the purpose.

### 3. Calling conventions
Calling conventions specify how arguments, return values, stack alignment and caller/callee-saved registers are handled. They vary by architecture, operating system and ABI. Record the target architecture and ABI before interpreting register use. Do not assume x86-64 System V rules apply to Windows x64 or ARM64.

### 4. Worked toy program
Compile a benign program with two functions: one validates an integer range and another formats a message. Inspect the assembly/decompiler view. Trace the call from main to the helper, identify the argument location and return path according to the selected ABI, then compare the decompiler's inferred variables with the original source. Repeat with optimisation enabled and explain the differences.

### 5. Guided lab
1. Import the toy binary into Ghidra and record project/tool version.
2. Confirm architecture, endianness and executable entry point.
3. Analyse functions and inspect the symbol tree.
4. Identify main and the two helper functions.
5. Build a control-flow graph for the validation function.
6. Follow cross-references to a constant string.
7. Compare disassembly and decompiler output.
8. Compile with optimisation and compare function boundaries/register allocation.
9. Annotate every conclusion with an address and evidence source.

### 6. Independent practice
Analyse a second benign binary built from a small open-source program. Produce a function map, call graph and one annotated control-flow graph. Identify one place where decompiler output is misleading and explain the correct machine-level behaviour. Do not attempt to bypass licensing, DRM or access controls.

### 7. Knowledge check
1. Is decompiler pseudocode identical to original source?  
   **Answer:** No. It is an approximation inferred from machine code.
2. What does a cross-reference show?  
   **Answer:** A location that references an address; the semantic meaning still needs analysis.
3. Why identify the ABI first?  
   **Answer:** Argument/return registers and stack rules vary by platform.
4. What is a basic block?  
   **Answer:** A straight-line instruction sequence with a single entry and exit.
5. Why compare optimised and unoptimised builds?  
   **Answer:** Optimisation changes code shape and reveals which source-level patterns are not preserved literally.

### 8. Mastery evidence
Submit the toy source/build configuration, Ghidra project notes, architecture/ABI identification, function/call graph, annotated control-flow graph and evidence-backed explanation of one decompiler discrepancy.

### 9. References
- Ghidra documentation: https://ghidra-sre.org/ — free official project resources; inspect current licence.
- Ghidra beginner resources: https://github.com/NationalSecurityAgency/ghidra — source and documentation; inspect licence.
- System V ABI specifications: https://refspecs.linuxfoundation.org/ — free ABI references.
- Microsoft x64 calling convention: https://learn.microsoft.com/en-us/cpp/build/x64-calling-convention — free official documentation.
- Compiler Explorer: https://godbolt.org/ — useful for comparing compiler output; do not upload proprietary code.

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

## Day 5: Memory-safety vulnerability classes and defensive mitigations

**Study time:** 110–140 minutes  
**Prerequisites:** C memory model, pointers, stack/heap, integer types, compiler warnings and sanitizers.  
**Tools:** Compiler with AddressSanitizer/UndefinedBehaviorSanitizer, static analyser and intentionally vulnerable local training code.

### Learning outcomes
1. Identify common memory-safety and input-validation defect classes.
2. Explain out-of-bounds access, use-after-free, integer overflow and unsafe parsing.
3. Use compiler warnings and sanitizers to detect defects in toy programs.
4. Apply safer APIs, bounds checks and ownership patterns.
5. Write a remediation report without weaponising the defect.

### 1. Defect classes
Examples include:
- out-of-bounds read/write: accessing memory outside an object's valid extent;
- use-after-free: using an object after its lifetime has ended;
- double free: releasing the same allocation more than once;
- integer overflow: arithmetic exceeds the representable range and may invalidate size/bounds calculations;
- format-string misuse: treating untrusted input as a format specification;
- unsafe deserialisation: accepting data without validating structure, lengths and resource limits.

These classes can cause crashes, information exposure or control-flow compromise. This lesson focuses on detection and remediation in purpose-built local examples.

### 2. Worked defensive example: bounds validation
A function receives a byte buffer and a declared length. Before reading an element at index i, verify that i is within the actual allocated buffer length, not merely within a user-supplied length field. Validate conversion and arithmetic before computing offset + size, because the addition itself can overflow.

Prefer APIs that carry buffer length and use safe abstractions. A check that occurs after an unsafe read is too late.

### 3. Sanitizers and warnings
AddressSanitizer detects many out-of-bounds and use-after-free errors during instrumented execution. UndefinedBehaviorSanitizer detects selected forms of undefined behaviour. Static analysers inspect code without executing every path. Each tool has blind spots; a clean run does not prove the absence of defects.

### 4. Guided lab
1. Use a small intentionally vulnerable training program with a known memory error.
2. Compile with strong warnings and sanitizers.
3. Run only in the disposable local VM with synthetic input.
4. Capture the sanitizer report and identify the source location.
5. Explain the violated memory/lifetime/bounds rule.
6. Patch the code using explicit length checks or safe ownership.
7. Add regression tests for boundary, empty, maximum and malformed input.
8. Re-run sanitizers and tests.
9. Record compiler version and flags.

Do not develop a remote exploit, bypass a real service or test the defect against third-party software.

### 5. Independent practice
Review a small C parser that reads a length-prefixed record. Identify how malformed lengths, integer conversions and allocation failures should be handled. Produce a defensive patch, tests and a threat model. Avoid including exploit payloads or instructions for attacking real systems.

### 6. Knowledge check
1. What is use-after-free?  
   **Answer:** Accessing an object after its lifetime/allocation has ended.
2. Why validate arithmetic before computing buffer offsets?  
   **Answer:** The offset calculation can overflow and invalidate a later bounds check.
3. Does a clean sanitizer run prove code is memory-safe?  
   **Answer:** No. Sanitizers detect classes of errors on executed paths.
4. Why test boundary lengths?  
   **Answer:** Off-by-one and overflow defects often appear at zero, maximum and just-over-maximum values.
5. What is the objective of this lab?  
   **Answer:** Identify and remediate a defect in a controlled toy program, not weaponise it.

### 7. Mastery evidence
Submit vulnerable and corrected source, compiler flags, sanitizer output, root-cause explanation, regression tests and a remediation-focused report.

### 8. References
- SEI CERT C Coding Standard: https://wiki.sei.cmu.edu/confluence/display/c — free secure coding guidance.
- Clang AddressSanitizer: https://clang.llvm.org/docs/AddressSanitizer.html — free official documentation.
- Clang UndefinedBehaviorSanitizer: https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html — free official documentation.
- CWE database: https://cwe.mitre.org/ — free weakness taxonomy.
- OWASP Input Validation Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html — free defensive guidance.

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

## Day 7: Authorized CTF reverse engineering and challenge methodology

**Study time:** 100–130 minutes  
**Prerequisites:** Static triage, Ghidra navigation, debugger basics and safe-lab rules.  
**Tools:** Offline beginner CTF challenge or purpose-built toy binary, Ghidra, debugger and analysis notebook.

### Learning outcomes
1. Apply a repeatable static-to-dynamic analysis workflow to an authorised toy challenge.
2. Identify input parsing, validation branches and state transitions.
3. Form and test hypotheses using evidence rather than guesswork.
4. Document challenge scope and avoid transferring techniques to real targets.
5. Produce a reproducible write-up with hashes, tool versions and reasoning.

### 1. Challenge methodology
A reverse-engineering challenge provides a bounded artefact and a defined objective. Start by reading the challenge rules and verifying the file source/hash. Triage metadata, identify architecture, inspect strings/imports and map functions. Form hypotheses about input validation, then test them in the isolated environment. Keep notes on observations, interpretations and confidence.

Do not assume that a CTF challenge authorises attacks against the challenge hosting platform or other participants. The permitted target is the provided local artefact unless the rules explicitly state otherwise.

### 2. Worked toy challenge
Use a purpose-built program that accepts a short numeric input and returns one of several messages. Inspect the comparison logic in the disassembly, map the relevant branches and use the debugger to observe how two harmless test inputs follow different paths. Explain which branch conditions you observed and which behaviours remain untested.

### 3. Guided lab
1. Record challenge source, scope, hash and allowed methods.
2. Inspect the file type and architecture.
3. Build a function/call graph in Ghidra.
4. Identify the input-reading function and validation function.
5. Trace two allowed test inputs in the debugger.
6. Compare static branch structure with dynamic observations.
7. Write a hypothesis table with evidence and confidence.
8. Revert the lab snapshot and reproduce the analysis.

### 4. Independent practice
Complete a second beginner offline challenge or write a small challenge binary yourself. Produce a report that another student can reproduce. Include at least one alternative hypothesis and explain why the evidence supports or rejects it. Do not publish secrets, flags or challenge solutions if the platform rules prohibit it.

### 5. Knowledge check
1. What should be recorded before analysing a challenge binary?  
   **Answer:** Source/scope, authorisation, hash, architecture and tool/environment details.
2. Why separate observations from interpretations?  
   **Answer:** It prevents assumptions from being reported as facts.
3. Does a challenge authorise testing its hosting service?  
   **Answer:** Not unless the rules explicitly include that service and method.
4. Why compare static and dynamic evidence?  
   **Answer:** Static structure suggests possible paths; dynamic traces show what occurred for tested inputs.
5. What makes a reverse-engineering report reproducible?  
   **Answer:** Exact artefact identity, tool versions, steps, inputs, observations and limitations.

### 6. Mastery evidence
Submit the challenge scope, hash, function map, annotated control-flow graph, debugger traces, hypothesis table, reproducible report and limitations.

### 7. References
- picoCTF practice platform: https://picoctf.org/ — educational challenges; follow platform rules.
- OverTheWire: https://overthewire.org/wargames/ — educational wargames; follow stated rules.
- Ghidra documentation: https://ghidra-sre.org/ — free project resources.
- NIST SP 800-115: https://csrc.nist.gov/pubs/sp/800/115/final — testing guidance.

## Day 8: Exploit mitigations and defense-in-depth analysis

**Study time:** 110–140 minutes  
**Prerequisites:** Memory safety, compiler flags, executable formats, operating-system protection and fuzzing.  
**Tools:** Compiler, readelf/objdump or platform equivalent, checksec-style metadata tool and benign local sample.

### Learning outcomes
1. Explain ASLR, DEP/NX, stack canaries, PIE and control-flow protections.
2. Inspect mitigation metadata in a local binary.
3. Explain how mitigations reduce exploitability without removing the underlying defect.
4. Compare builds with selected protections enabled/disabled in a controlled lab.
5. Recommend layered secure-development controls.

### 1. Mitigation concepts
- ASLR randomises relevant memory locations, making addresses less predictable.
- DEP/NX marks selected memory regions non-executable.
- Stack canaries help detect certain stack corruption before function return.
- PIE allows the main executable to be relocated, supporting address randomisation.
- Control-flow integrity and related mechanisms restrict certain unexpected control transfers.

Availability and strength depend on compiler, OS, architecture, runtime and configuration. A binary's metadata does not prove that every runtime protection is active.

### 2. Mitigation is not remediation
A stack canary may detect one class of corruption but does not make an unsafe copy correct. ASLR can increase uncertainty for an attacker but does not prevent memory disclosure. Fix the root cause, then use mitigations as additional layers.

### 3. Worked comparison
Compile a benign toy C program with and without selected hardening flags in a local VM. Inspect the ELF/PE metadata and generated code. Record which protections are indicated and which runtime settings are controlled by the operating system. Do not attempt to bypass the protections or develop a working exploit.

### 4. Guided lab
1. Build a baseline benign program.
2. Build a hardened version using documented compiler/linker options.
3. Compare PIE, stack-protector and non-executable-stack metadata where applicable.
4. Inspect platform ASLR/NX configuration using documented OS tools.
5. Explain what each mitigation can and cannot prevent.
6. Run the safe unit tests and sanitizers on both builds.
7. Produce a mitigation matrix linking defect class, prevention/detection and residual risk.

### 5. Independent practice
Review a small service's build configuration and deployment controls. Recommend hardening changes with evidence from compiler documentation and platform configuration. Include patching, least privilege, sandboxing, input validation, memory-safe language options and secure CI.

### 6. Knowledge check
1. What does ASLR change?  
   **Answer:** It randomises relevant memory layout locations.
2. Does NX fix an out-of-bounds write?  
   **Answer:** No. It can restrict execution from selected memory regions but does not remove the defect.
3. What does a stack canary help detect?  
   **Answer:** Certain stack corruption patterns before a protected function returns.
4. Does a binary flag prove a mitigation is active at runtime?  
   **Answer:** Not by itself; runtime OS configuration and loader behaviour also matter.
5. Why keep root-cause remediation?  
   **Answer:** Mitigations reduce exploitability but do not make defective code correct.

### 7. Mastery evidence
Submit baseline/hardened build commands, metadata comparison, platform configuration notes, mitigation matrix and a remediation plan. No exploit payload is required or accepted as evidence.

### 8. References
- GCC instrumentation options: https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html — free official documentation.
- Clang Control Flow Integrity: https://clang.llvm.org/docs/ControlFlowIntegrity.html — free official documentation.
- Linux kernel self-protection: https://docs.kernel.org/security/self-protection.html — free official documentation.
- Microsoft exploit protection: https://learn.microsoft.com/en-us/defender-endpoint/exploit-protection — free official documentation.
- OWASP Secure Coding Practices: https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/ — free guidance.

## Day 9: Malware-analysis reporting, indicators and uncertainty

**Study time:** 110–140 minutes  
**Prerequisites:** Static/dynamic analysis, safe-lab isolation, evidence handling and security terminology.  
**Tools:** Sanitised instructor-provided analysis report, benign simulation logs, hash tools and report template. Do not download or execute live malware for this course exercise.

### Learning outcomes
1. Distinguish an indicator of compromise from a conclusive attribution.
2. Build a behaviour timeline from supplied defensive telemetry.
3. Record confidence, alternative explanations and data gaps.
4. Produce a non-executable analytical report for incident responders.
5. Handle indicators and evidence without spreading harmful files or sensitive data.

### 1. Indicators and evidence
An indicator may be a file hash, domain, IP address, registry key, process behaviour or other observable artefact. Indicators can be shared by benign and malicious activity, become stale or be changed by adversaries. Context, provenance, time window and confidence matter.

Do not treat one string, import or network connection as proof of malware or attribution. Report what was observed and what remains uncertain.

### 2. Timeline analysis
A behaviour timeline orders events by timestamp and source. Normalise time zones, record clock uncertainty and preserve original timestamps. Correlate process, file, authentication and network events only when identifiers and time context support the relationship.

### 3. Worked report
An instructor supplies a synthetic event log showing a test process reading a local file, creating a child process and attempting a connection to a reserved documentation address. The report lists event time, source log, process identifier, action and confidence. It explicitly states that the simulation does not prove a real malicious campaign or actor identity.

### 4. Guided lab
1. Receive a synthetic defensive telemetry bundle.
2. Verify file hashes and provenance.
3. Normalise timestamps while preserving originals.
4. Construct a process/file/network timeline.
5. Separate direct observations from inferred behaviour.
6. Assign confidence and identify alternative explanations.
7. Recommend containment and evidence-preservation steps for a hypothetical incident.
8. Write an executive summary and technical appendix.

### 5. Independent practice
Write a report for a second synthetic scenario containing ambiguous evidence. Include what additional logs would increase confidence, what actions should be taken immediately and what should not be concluded. Avoid publishing live indicators that could expose victims or enable abuse.

### 6. Knowledge check
1. Is a hash alone proof that a file is malicious?  
   **Answer:** No. It identifies a file but requires context and validated intelligence.
2. Why record indicator timestamps?  
   **Answer:** Indicators can change over time and may be relevant only within a defined observation window.
3. What is the difference between observation and attribution?  
   **Answer:** Observation records evidence; attribution links activity to an actor and requires much stronger corroboration.
4. Why preserve original logs?  
   **Answer:** They support auditability, re-analysis and evidence integrity.
5. What should a report say when evidence is incomplete?  
   **Answer:** State uncertainty, alternative explanations and additional data needed.

### 7. Mastery evidence
Submit evidence hashes, timeline, indicator table, confidence rationale, executive summary, technical appendix and defensive recommendations. No executable malware is required.

### 8. References
- NIST SP 800-61 incident handling: https://csrc.nist.gov/pubs/sp/800/61/r2/final — free government guidance.
- MITRE ATT&CK: https://attack.mitre.org/ — defensive behaviour knowledge base.
- CISA malware analysis and incident response resources: https://www.cisa.gov/resources-tools — free government guidance.
- FIRST Traffic Light Protocol: https://www.first.org/tlp/ — sharing and handling guidance.
- STIX 2.1 specification: https://oasis-open.github.io/cti-documentation/ — structured threat information standard.

## Day 10: Security research capstone — scoped assessment and remediation

**Study time:** 2–4 study sessions plus a 15–20 minute technical defense  
**Prerequisites:** Track C1 Days 1–9 or approved equivalent.  
**Tools:** Disposable VM, purpose-built vulnerable training application, source repository, test harness and report template. No real third-party target testing is permitted.

### Learning outcomes
1. Conduct a bounded assessment of an intentionally vulnerable local target.
2. Combine static analysis, dynamic observation and defensive testing.
3. Demonstrate root-cause remediation and regression testing.
4. Produce a reproducible, evidence-based security report.
5. Defend ethical, safety and scope decisions.

### 1. Capstone brief
Choose a purpose-built toy program or instructor-approved vulnerable application. Identify one defect class, reproduce it safely, determine root cause, implement a fix and verify the fix with regression tests and sanitizers. The objective is secure remediation, not exploit development or access to real systems.

### 2. Required artefact
Include:
- written scope and authorisation;
- target source/version and hash;
- lab isolation diagram and snapshot details;
- static/dynamic analysis notes;
- vulnerability description and impact in the toy context;
- root-cause explanation;
- defensive patch and regression tests;
- sanitizer/fuzzer evidence where appropriate;
- residual risk and limitations;
- reproduction instructions and tool versions.

### 3. Worked example
A toy parser trusts a length field before validating the available buffer. The researcher identifies the unsafe length arithmetic, creates a minimal local regression input, captures the sanitizer report, fixes the order of validation and adds boundary tests. The report explains the defect and remediation without including a weaponised payload or instructions for attacking a real service.

### 4. Guided capstone workshop
1. Define the authorised target and prohibited actions.
2. Snapshot the disposable lab.
3. Identify one defect using static inspection or a supplied finding.
4. Reproduce the defect with a safe local test.
5. Trace the root cause in source/debugger/sanitizer evidence.
6. Implement the smallest safe fix.
7. Add regression tests for normal, boundary and malformed inputs.
8. Run compiler warnings, sanitizers and a bounded fuzz campaign.
9. Peer-review the patch and report.
10. Revert or archive the lab according to the evidence-retention plan.

### 5. Independent practice
Add a second defensive control, such as stricter input schema validation, resource limits, least privilege or safer parsing abstraction. State its threat model and test evidence. Do not attempt persistence, stealth, credential theft, remote exploitation or evasion of security controls.

### 6. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Scope, ethics and lab safety | 15% | Authorisation, isolation and evidence handling |
| Technical analysis | 20% | Reproducible observations and root-cause reasoning |
| Remediation quality | 25% | Safe patch and regression tests |
| Validation and reproducibility | 20% | Sanitizers/fuzz tests, versions and reproduction |
| Reporting and oral defense | 20% | Clear impact, uncertainty, limitations and defense |

A project cannot pass if it tests an unauthorised target, omits a working remediation or cannot reproduce the finding safely.

### 7. Knowledge check and oral defense
1. What makes a security test authorised?  
   **Answer:** Explicit permission, defined target scope, allowed methods and stop conditions.
2. Why is a minimal reproducer useful?  
   **Answer:** It isolates the defect and supports regression testing.
3. What is the difference between a vulnerability finding and a remediation?  
   **Answer:** The finding explains the defect and impact; remediation changes the system and verifies the fix.
4. Why include residual risk?  
   **Answer:** A fix may address one path while other related defects or assumptions remain.
5. What evidence proves the fix is effective?  
   **Answer:** Regression tests, static/dynamic validation and reproducible results within the defined scope.

### 8. Mastery evidence
Submit the source repository, authorisation/scope document, lab diagram, analysis report, minimal local reproducer, remediation patch, tests, sanitizer/fuzzer logs, reproducibility notes and oral-defense assessment.

### 9. References
- NIST SP 800-115: https://csrc.nist.gov/pubs/sp/800/115/final — free testing guidance.
- NIST Secure Software Development Framework: https://csrc.nist.gov/pubs/sp/800/218/final — free government guidance.
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/ — free security verification standard.
- SEI CERT C Coding Standard: https://wiki.sei.cmu.edu/confluence/display/c — free secure coding guidance.
- CWE: https://cwe.mitre.org/ — free weakness taxonomy.

## Track assessment
Submit source, test evidence, architecture diagrams, reproducibility notes, cost/safety considerations and an oral defense.