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

## Day 2: PE/ELF executable formats and static triage

**Study time:** 110–140 minutes  
**Prerequisites:** C basics, compilation, linking, binary/hexadecimal notation and operating-system process concepts.  
**Tools:** readelf, objdump, file, strings, sha256sum and a benign locally compiled sample.

### Learning outcomes
1. Distinguish executable file formats and their metadata structures.
2. Identify headers, sections/segments, symbols, imports and relocations at a conceptual level.
3. Use static inspection tools on a benign sample.
4. Explain why strings/imports are clues rather than proof of behaviour.
5. Produce a reproducible static-triage report.

### 1. PE and ELF
ELF is commonly used on Unix-like systems; PE is commonly used on Windows. Both describe executable/object file structure, including architecture, entry point, metadata and loadable content. They are not interchangeable formats. An executable can also be stripped, packed or transformed, limiting what static metadata reveals.

### 2. Sections and segments
Sections organise content for linking and analysis; segments describe how parts of the file are mapped for execution/loading. A section name is a convention, not a guarantee of semantics. Understand file offsets versus virtual addresses: they are different coordinate systems and require the format's mapping rules to relate them.

### 3. Worked benign sample
Compile a tiny program that prints a message and exits. Record its hash, then inspect:
- file type and architecture;
- ELF/PE header and entry point;
- section/segment table;
- dynamic dependencies/imports;
- symbols and relocation information;
- printable strings.

Compare a debug build with a stripped build. Explain which metadata disappears and why debugging/reverse engineering becomes harder.

### 4. Strings and imports are not verdicts
A suspicious-looking string or imported API can have benign uses. A missing string does not prove the behaviour is absent; it may be constructed dynamically or compressed. Static triage creates hypotheses that need validation, not an automatic malware classification.

### 5. Guided lab
1. Compile a benign C program with debug symbols.
2. Record SHA-256 and file metadata.
3. Inspect headers with readelf or an equivalent tool.
4. Inspect disassembly with objdump.
5. List dynamic dependencies and symbols.
6. Compare with a stripped build.
7. Create a table mapping each observation to a hypothesis and confidence level.
8. Reproduce the same report from a clean VM snapshot.

### 6. Independent practice
Analyse a second benign open-source executable built from source. Compare architecture, imported libraries, entry point, symbols and sections. Identify one observation that initially suggested a behaviour but was disproved by source or controlled execution. Cite the source revision and licence.

### 7. Knowledge check
1. What is the difference between a section and a segment?  
   **Answer:** Sections organise file content for linking/analysis; segments describe mapped regions for loading/execution.
2. Does an imported API prove that a program called it at runtime?  
   **Answer:** No. It indicates a dependency/reference, not necessarily executed behaviour.
3. What is stripping?  
   **Answer:** Removing some symbol/debug metadata from a binary.
4. Why distinguish file offsets from virtual addresses?  
   **Answer:** They refer to different address spaces and require format-specific mapping.
5. What is the correct output of static triage?  
   **Answer:** A reproducible set of observations, hypotheses and confidence—not an unsupported verdict.

### 8. Mastery evidence
Submit the benign source, build commands, file hash, header/section/import/symbol outputs, debug-versus-stripped comparison and a confidence-labelled triage report.

### 9. References
- ELF specification and ABI resources: https://refspecs.linuxfoundation.org/elf/ — free reference material.
- Microsoft PE format: https://learn.microsoft.com/en-us/windows/win32/debug/pe-format — free official documentation.
- GNU Binutils documentation: https://sourceware.org/binutils/docs/ — free official tool documentation.
- LLVM Object and Debug Info documentation: https://llvm.org/docs/ — free official documentation.
- man7 ELF: https://man7.org/linux/man-pages/man5/elf.5.html — free manual page.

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

## Day 4: Dynamic analysis, debugging and state observation

**Study time:** 110–140 minutes  
**Prerequisites:** Safe lab setup, executable formats, functions, registers and memory basics.  
**Tools:** GDB or LLDB, Ghidra debugger where appropriate, benign toy binary and isolated VM.

### Learning outcomes
1. Set breakpoints and step through a benign program.
2. Inspect registers, stack frames and memory safely.
3. Correlate runtime state with static disassembly.
4. Explain how input changes affect program control flow.
5. Preserve reproducible logs and avoid executing unknown samples outside the lab.

### 1. Static versus dynamic analysis
Static analysis inspects program artefacts without executing the target. Dynamic analysis observes behaviour during controlled execution. Neither is complete: static analysis may miss dynamically constructed behaviour, while dynamic analysis only observes the paths exercised by the chosen inputs and environment.

Use a benign toy program for this lesson. Unknown or malicious samples require an approved malware-analysis environment and specialist containment; do not run them on a normal workstation.

### 2. Debugger fundamentals
A breakpoint pauses execution at a selected location. Stepping can execute one instruction or one source-level statement. A stack backtrace shows active call frames. Register and memory inspection reveals current machine state. Debug symbols improve source correlation but are not required for instruction-level analysis.

### 3. Worked trace
A toy function accepts an integer, checks whether it lies in a permitted range and returns a status code. Set a breakpoint at the function entry and record the input argument according to the ABI. Step through the comparison and conditional branch for one valid and one invalid input. Record the branch taken and returned value. Repeat with compiler optimisation enabled and note changes in source correspondence.

### 4. Guided lab
1. Compile the toy program with debug information.
2. Start GDB/LLDB and set a breakpoint at the validation function.
3. Run with a valid input and inspect the call stack.
4. Step through the comparison and branch.
5. Repeat with an invalid input.
6. Inspect the return register and caller behaviour.
7. Compare with Ghidra's static control-flow graph.
8. Save command transcript and tool versions.
9. Restore the VM snapshot after the experiment.

### 5. Independent practice
Create a small state-transition table for a parser or validation function and verify each transition using debugger evidence. Include one path that is not reached by your test inputs and explain why dynamic analysis cannot prove that the path does not exist.

### 6. Knowledge check
1. Does dynamic analysis prove all possible program behaviours?  
   **Answer:** No. It observes only the paths exercised under the tested environment and inputs.
2. What is a breakpoint?  
   **Answer:** A debugger instruction to pause execution at a defined location or condition.
3. Why inspect the ABI before reading arguments from registers?  
   **Answer:** Argument locations vary by architecture and calling convention.
4. What does a backtrace show?  
   **Answer:** The active call stack and calling relationships at the pause point.
5. Why restore the lab snapshot?  
   **Answer:** To return the environment to a known baseline and reduce contamination between experiments.

### 7. Mastery evidence
Submit source/build instructions, debugger transcript, valid/invalid execution traces, register/stack notes, static/dynamic comparison and a reproducibility record.

### 8. References
- GDB documentation: https://sourceware.org/gdb/documentation/ — free official documentation.
- LLDB documentation: https://lldb.llvm.org/ — free official documentation.
- Ghidra debugger documentation: https://ghidra-sre.org/ — free project resources.
- NIST SP 800-115: https://csrc.nist.gov/pubs/sp/800/115/final — free testing guidance.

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

## Day 6: Coverage-guided fuzzing and crash triage

**Study time:** 110–140 minutes  
**Prerequisites:** C programming, parser input validation, sanitizers and software testing.  
**Tools:** libFuzzer or AFL++ in a disposable local VM, compiler sanitizers and a purpose-built toy parser.

### Learning outcomes
1. Explain mutation-based and coverage-guided fuzzing.
2. Build a fuzz target with a bounded input contract.
3. Run fuzzing with memory/undefined-behaviour sanitizers.
4. Minimise a crash-inducing input and produce a deterministic regression test.
5. Distinguish a reproducible defect from a transient environmental failure.

### 1. Fuzzing model
A fuzzer generates many inputs and observes coverage, crashes, timeouts or sanitizer findings. Coverage-guided fuzzers use feedback to prioritise inputs that exercise new code paths. A corpus contains seed inputs; mutations create new candidates. Fuzzing is most effective when the target is deterministic, fast and has a clear input boundary.

Fuzzing does not prove absence of defects. It explores a search space according to its engine, seed corpus, instrumentation and time budget.

### 2. Safe target selection
Use a local parser written for the course, such as a parser for a simple arithmetic expression or length-prefixed record. Do not fuzz public websites, third-party network services or production endpoints without explicit written authorisation and agreed rate limits.

### 3. Worked workflow
1. Create a small parser function that accepts a byte pointer and length.
2. Define expected behaviour for empty, malformed and oversized inputs.
3. Compile with coverage instrumentation and sanitizers.
4. Seed a corpus with valid and invalid examples.
5. Run the fuzzer with a bounded time and memory budget.
6. If a crash occurs, save the exact input and reproduce it.
7. Minimise the input while preserving the failure.
8. Fix the root cause and add the minimized input as a regression test.

### 4. Guided lab
1. Implement a parser entry point suitable for a fuzz harness.
2. Ensure it does not perform network access, modify host files or consume unbounded memory.
3. Add maximum input and recursion limits.
4. Run libFuzzer or AFL++ with sanitizers in the disposable VM.
5. Record corpus size, coverage, execution count and time.
6. Reproduce one discovered crash.
7. Minimise the input and inspect the sanitizer stack trace.
8. Patch the bug and verify the regression test fails before the patch and passes after it.

### 5. Independent practice
Fuzz a second parser or file-format reader you wrote yourself. Compare a hand-built seed corpus with a generated corpus. Explain the effect of dictionary tokens, input size limits and deterministic behaviour. Do not use the fuzzer against software outside your authorised local scope.

### 6. Knowledge check
1. What does coverage-guided fuzzing optimise for?  
   **Answer:** Inputs that explore new instrumented code paths or coverage states.
2. Why use sanitizers with a fuzzer?  
   **Answer:** They help detect memory and undefined-behaviour defects during execution.
3. What is corpus minimisation?  
   **Answer:** Reducing a set of inputs while preserving useful coverage or a particular failure.
4. Does fuzzing prove the target is defect-free?  
   **Answer:** No. It explores only a subset of possible inputs and paths.
5. Why impose input and resource limits?  
   **Answer:** To keep the experiment bounded and prevent uncontrolled resource consumption.

### 7. Mastery evidence
Submit fuzz harness, compiler command, seed corpus, run configuration, coverage/crash summary, minimized reproducer, root-cause analysis, patch and regression test.

### 8. References
- LLVM libFuzzer documentation: https://llvm.org/docs/LibFuzzer.html — free official documentation.
- AFL++ documentation: https://aflplus.plus/docs/ — free project documentation.
- OSS-Fuzz documentation: https://google.github.io/oss-fuzz/ — free guidance for authorised open-source projects.
- CWE database: https://cwe.mitre.org/ — free weakness taxonomy.
- NIST Secure Software Development Framework: https://csrc.nist.gov/pubs/sp/800/218/final — free government guidance.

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