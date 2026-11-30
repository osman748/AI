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