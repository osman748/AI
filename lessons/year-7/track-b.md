# Track B — Bioinformatics and Biotech Software Systems

**Specialist studio option.** Choose one track, not all. Labs are educational and require permitted software/hardware; graphics and cloud workloads depend on device capabilities.

## Day 1: Sequence alignment mathematics — edit distance, scoring and dynamic programming

**Study time:** 120–150 minutes  
**Prerequisites:** Python, strings, arrays, probability basics, logarithms and algorithmic complexity.  
**Tools:** Python 3.11+, Biopython (optional), a spreadsheet or notebook, and small synthetic sequences. Do not interpret classroom examples as clinical evidence.

### Learning outcomes
1. Explain why biological sequences are aligned and distinguish global from local alignment.
2. Calculate edit distance with a dynamic-programming table.
3. Explain match, mismatch and gap scores in a substitution model.
4. Trace the recurrence for Needleman–Wunsch global alignment and Smith–Waterman local alignment.
5. Evaluate how scoring parameters affect alignment and state the limits of an alignment score.

### 1. The biological question
DNA, RNA and protein sequences can be compared to identify similarity, possible homology, conserved regions or candidate variants. An alignment places symbols in columns, inserting gaps where necessary, so that related positions can be compared. Alignment is a computational hypothesis, not proof of common ancestry, function or pathogenicity.

**Global alignment** attempts to align the sequences end-to-end and is useful when sequences are expected to be similar across their full lengths. **Local alignment** identifies high-scoring matching regions and is useful when sequences share only a conserved region or have different lengths.

### 2. Edit distance as a simple model
For strings A and B, Levenshtein edit distance counts the minimum number of insertions, deletions and substitutions required to transform one string into the other. Let D(i,j) be the distance between the first i characters of A and first j characters of B.

Base cases:
- D(i,0)=i;
- D(0,j)=j.

Recurrence:
`D(i,j)=min(D(i−1,j)+1, D(i,j−1)+1, D(i−1,j−1)+cost)`,
where cost is 0 when the characters match and 1 otherwise.

### 3. Worked example
Align A=`CAT` and B=`CUT`. The dynamic-programming table has rows for prefixes of CAT and columns for prefixes of CUT. The diagonal transition for C/C has cost 0; the A/U substitution has cost 1; the T/T match has cost 0. The final edit distance is 1.

Traceback from the bottom-right cell reconstructs one minimum-cost sequence of operations. Several optimal alignments may exist when scores tie; document the tie-breaking rule used by your implementation.

### 4. From edit distance to biological alignment
A biological alignment uses a scoring scheme rather than treating every substitution equally. A simple score may assign:
- match: +2;
- mismatch: −1;
- gap opening: −3;
- gap extension: −1.

A gap-open penalty discourages introducing many separate gaps; a gap-extension penalty controls the cost of lengthening an existing gap. Protein alignments often use substitution matrices such as BLOSUM because amino-acid substitutions have different evolutionary plausibilities. DNA scoring may also distinguish transitions and transversions depending on the task.

### 5. Guided lab
1. Implement edit distance with a two-dimensional table.
2. Test identical strings, one substitution, one insertion, one deletion and empty strings.
3. Print the table for CAT versus CUT.
4. Add traceback to show the edit operations.
5. Change the mismatch and gap costs and compare the selected alignment.
6. If using Biopython, reproduce one small example with PairwiseAligner and record the exact scoring parameters and package version.

### 6. Independent practice
Compare two short synthetic sequences under global and local alignment. Create a report with:
- the sequences and their provenance (synthetic);
- scoring matrix or match/mismatch/gap parameters;
- alignment output;
- score and traceback;
- an explanation of why a different parameter set may produce a different alignment.

Discuss why a high score is not automatically a statistically significant or biologically meaningful result.

### 7. Knowledge check
1. What does global alignment attempt to do?  
   **Answer:** Align the full lengths of both sequences.
2. What does local alignment identify?  
   **Answer:** High-scoring matching regions within the sequences.
3. Why does edit distance use a dynamic-programming table?  
   **Answer:** It reuses optimal prefix-subproblem results instead of recomputing them.
4. What is the role of a gap-open penalty?  
   **Answer:** It penalizes introducing a new gap and can favour one longer gap over many short gaps.
5. Does an alignment prove that two genes have the same function?  
   **Answer:** No. It is evidence of sequence similarity; function requires additional biological evidence.

### 8. Mastery evidence
Submit the recurrence, filled dynamic-programming table, implementation, traceback, unit tests and a comparison of global/local alignments. State the scoring scheme and limitations. Use only synthetic sequences for this first exercise.

### 9. References
- Biopython Tutorial and Cookbook, Pairwise sequence alignment: https://biopython.org/DIST/docs/tutorial/Tutorial.html — free documentation; check Biopython's licence before redistributing code.
- EMBOSS Needle documentation: https://emboss.sourceforge.net/apps/release/6.6/emboss/apps/needle.html — free tool documentation.
- EMBOSS Water documentation: https://emboss.sourceforge.net/apps/release/6.6/emboss/apps/water.html — free tool documentation.
- NCBI Bookshelf, *Bioinformatics*: https://www.ncbi.nlm.nih.gov/books/ — free educational books; access and reuse terms vary by title.

## Day 2: FASTQ quality, BWA mapping and variant-calling concepts

**Study time:** 120–150 minutes  
**Prerequisites:** Day 1 alignment, DNA base notation, probability, file formats and Linux command-line use.  
**Tools:** FastQC, a read mapper such as BWA, SAMtools and a variant caller in a controlled teaching environment. Use a small public teaching dataset or synthetic reads; do not use identifiable human genomic data without proper authorization.

### Learning outcomes
1. Explain the FASTQ record structure and Phred quality scores.
2. Interpret per-base quality, adapter content and sequence duplication reports.
3. Explain reference indexing and short-read alignment at a high level.
4. Distinguish SAM, BAM, VCF and reference genome files.
5. Describe the conceptual stages from aligned reads to candidate variants and identify sources of false calls.

### 1. FASTQ records
A FASTQ record commonly contains four lines:
1. read identifier;
2. sequence;
3. separator line, commonly `+`;
4. quality characters encoding per-base quality scores.

A Phred quality score Q is related to the probability p of an incorrect base call by `Q = −10 log10(p)`. Thus Q20 corresponds to an estimated 1% error probability, and Q30 corresponds to 0.1%, under the Phred model. Quality scores are estimates, not guarantees.

### 2. Worked quality calculation
For Q30:
`p = 10^(−Q/10) = 10^(−3) = 0.001`.

For Q20:
`p = 10^(−2) = 0.01`.

A Q30 base is therefore estimated to have one-tenth the error probability of a Q20 base. Do not average quality scores by simply averaging their Q values when you need an average error probability; convert to probabilities and state the aggregation method.

### 3. Quality-control workflow
A responsible short-read workflow often includes:
- verify sample identifiers and metadata;
- inspect read length and quality distributions;
- detect adapters and overrepresented sequences;
- determine whether trimming is justified;
- record all tool versions and parameters;
- map reads to a named reference build;
- inspect mapping rate, coverage and duplicate metrics.

Trimming should not be automatic. Over-trimming can remove useful bases and introduce bias. Decide from evidence and preserve the raw input.

### 4. Mapping and file formats
BWA builds an index of a reference and aligns reads to candidate locations. Output is commonly represented as SAM text and can be converted to coordinate-sorted BAM. BAM is a compressed binary alignment format. VCF records candidate variants with fields for chromosome, position, reference allele, alternate allele, quality, filter and annotations.

A mapped read is not itself a confirmed variant. Variant calling combines evidence across reads and may consider base quality, mapping quality, strand bias, depth and local alignment uncertainty.

### 5. Guided lab
Use a synthetic or explicitly permitted teaching dataset:
1. Run FastQC and save the HTML report.
2. Record read count, length distribution, per-base quality and adapter warnings.
3. Build the reference index using the exact documented BWA command.
4. Map the reads and convert/sort/index the alignment with SAMtools.
5. Inspect mapping rate, coverage and a small region in a viewer if available.
6. Run a teaching variant caller only if the dataset and reference are designed for it; otherwise interpret a supplied example VCF.
7. Record software versions, reference accession/build, parameters and checksums.

### 6. Independent practice
Prepare a reproducible mini-pipeline that takes FASTQ input and produces a QC report plus sorted BAM. Include explicit input validation and fail-fast behaviour. Write a short report describing one QC concern and whether trimming is justified. Do not claim variant validity from a mapping-rate statistic alone.

### 7. Knowledge check
1. What does a FASTQ quality character encode?  
   **Answer:** A per-base quality score using a defined Phred encoding.
2. What does Q30 represent under the Phred model?  
   **Answer:** An estimated error probability of 0.001, or 0.1%.
3. What does BWA do?  
   **Answer:** It maps sequencing reads to a reference sequence using an indexed alignment algorithm.
4. Is a BAM file a variant list?  
   **Answer:** No. It stores aligned reads; VCF is a common variant representation.
5. Does a high mapping rate prove that all variants are correct?  
   **Answer:** No. Variant quality depends on multiple evidence and quality-control dimensions.

### 8. Mastery evidence
Submit the input provenance, FASTQ quality report, commands, versions, checksums, mapping metrics and sorted BAM metadata. If using a supplied VCF, label it as supplied and explain how a validated caller would produce candidate variants. Do not make clinical interpretations.

### 9. References
- Cock et al., *The Sanger FASTQ file format for sequences with quality scores*: https://doi.org/10.1093/nar/gkp1137 — open-access article.
- FastQC documentation: https://www.bioinformatics.babraham.ac.uk/projects/fastqc/ — free tool documentation.
- BWA manual and source: https://github.com/lh3/bwa — open-source project; verify licence and version.
- SAMtools documentation: https://www.htslib.org/doc/samtools.html — free documentation.
- VCF specification: https://samtools.github.io/hts-specs/VCFv4.3.pdf — free technical specification.
- GATK Best Practices: https://gatk.broadinstitute.org/hc/en-us — free documentation; pipeline recommendations depend on assay and data type.

## Day 3: Reproducible bioinformatics workflows with Nextflow and Snakemake

**Study time:** 120–150 minutes  
**Prerequisites:** Linux shell, Python, FASTQ/FASTA concepts, command-line tools and basic DAG reasoning.  
**Tools:** Nextflow or Snakemake, Conda/Mamba or containers, Git and a small synthetic input dataset. One workflow engine is required; the other is a comparison.

### Learning outcomes
1. Explain a workflow as a directed acyclic graph of tasks and dependencies.
2. Separate parameters, inputs, software environments and outputs.
3. Build a small reproducible pipeline with explicit file dependencies.
4. Use caching and restart behaviour safely.
5. Produce provenance metadata and identify what is required to reproduce a run.

### 1. Why workflow engines?
A bioinformatics analysis often runs multiple tools in a defined order. A shell script can work for a short pipeline but becomes difficult to resume, parallelize and audit as the workflow grows. A workflow engine models tasks and dependencies, schedules work and records execution state.

A directed acyclic graph (DAG) represents tasks as nodes and dependencies as edges. A task should not depend on an output that is not declared. Hidden dependencies, such as reading a file from the user's home directory, undermine reproducibility.

### 2. Workflow design principles
A robust workflow should:
- use immutable or checksummed input data;
- pin software versions or container digests;
- declare every input and output;
- separate configuration from source code;
- write outputs to a controlled work directory;
- log commands, parameters and environment;
- fail clearly when required inputs are missing;
- make task outputs deterministic where possible.

A workflow engine cannot make an analysis scientifically valid by itself. It makes the computational procedure more explicit and repeatable.

### 3. Worked DAG
For a small read-processing pipeline:
`FASTQ → quality_control → mapping → sort/index → summary_report`.

The mapping task depends on both the FASTQ file and the reference index. The summary task depends on the sorted alignment and QC output. If only the report template changes, a workflow engine may reuse unchanged upstream results when caching rules and inputs are correct.

### 4. Guided Snakemake exercise
Create a minimal workflow with:
- a configuration file naming the sample and reference;
- a rule that checks FASTQ input existence;
- a rule that runs FastQC;
- a rule that writes a small summary file;
- an explicit output target.

Run a dry-run first. Review the planned jobs before executing. Keep the exercise local and use a tiny synthetic FASTQ file.

### 5. Guided Nextflow comparison
Create a minimal Nextflow process that accepts a FASTQ path, writes a checksum and a QC summary, and publishes the outputs to a results directory. Record the Nextflow version, executor, profile and parameters. Compare how Nextflow channels express data flow and how Snakemake rules express file dependencies.

### 6. Independent practice
Build one of the workflows end-to-end and include:
- README with installation or container requirements;
- sample config;
- checksums for inputs;
- workflow source;
- exact run command;
- output manifest;
- run log and software versions;
- a test that intentionally supplies a missing input.

Then modify a non-semantic parameter and show whether cached tasks are reused. Explain what would invalidate the cache and why.

### 7. Knowledge check
1. What is a DAG?  
   **Answer:** A directed acyclic graph representing tasks and dependency relationships.
2. Why declare every input and output?  
   **Answer:** It makes dependencies explicit and enables correct scheduling, caching and provenance.
3. Does a workflow engine guarantee scientific validity?  
   **Answer:** No. It automates execution; methods, data and interpretation still require validation.
4. Why pin tool versions?  
   **Answer:** Tool changes can alter behaviour or output; versions support reproducibility.
5. What should a dry-run tell you?  
   **Answer:** Which tasks the engine plans to execute and their dependencies, without running the full workflow.

### 8. Mastery evidence
Submit a runnable workflow, configuration, input checksum, logs, environment record, output manifest and a reproducibility note. A reviewer must be able to run the workflow from a clean environment using only the repository instructions.

### 9. References
- Nextflow documentation: https://www.nextflow.io/docs/latest/ — free documentation; check Nextflow DSL version used.
- Snakemake documentation: https://snakemake.readthedocs.io/en/stable/ — free documentation.
- nf-core guidelines: https://nf-co.re/docs — community workflow standards; individual pipelines have their own requirements.
- Conda documentation: https://docs.conda.io/ — free documentation; package licensing varies.
- Docker documentation: https://docs.docker.com/ — free documentation; product terms vary by usage.

## Day 4: RNA-Seq and Bioconductor

**Concepts:** Understand count matrices, normalization, experimental design and differential expression limitations.

**Practical / evidence:** Analyze a public teaching dataset with documented metadata.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 5: Variant pipeline lab

**Concepts:** Connect public reference data, aligner, variant caller, workflow manager and containerization.

**Practical / evidence:** Produce a reproducible pipeline manifest and QC report.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 6: Biopython and structural data

**Concepts:** Parse sequence records, PDB coordinates and macromolecular structures; use PyMOL for visualization.

**Practical / evidence:** Write a Biopython parser and document structural features.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 7: ML for structural biology

**Concepts:** Understand sequence/structure features, inference versus training, data leakage and evaluation.

**Practical / evidence:** Build a small classifier on a public non-sensitive dataset.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 8: GxP, records and privacy

**Concepts:** Introduce validation, audit trails, electronic records, access controls and privacy obligations; not legal certification.

**Practical / evidence:** Create a validation plan and data-flow privacy assessment.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 9: Parquet and scientific data engineering

**Concepts:** Model columnar storage, partitioning, compression, metadata and large analytical datasets.

**Practical / evidence:** Convert a public dataset to partitioned Parquet and benchmark queries.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 10: Secure computational biology capstone

**Concepts:** Integrate workflow, QC, ML, provenance, privacy and secure compute; do not use identifiable clinical data without authorization.

**Practical / evidence:** Reproducible pipeline, data card, validation report and security review.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.


## Track assessment
Submit source, test evidence, architecture diagrams, reproducibility notes, cost/safety considerations and an oral defense.