# Track B — Bioinformatics and Biotech Software Systems

**Specialist studio option.** Choose one track, not all. Labs are educational and require permitted software/hardware; graphics and cloud workloads depend on device capabilities.

## Day 1: Sequence alignment mathematics — global and local alignment

**Study time:** 120–150 minutes  
**Prerequisites:** Discrete mathematics, dynamic programming, strings, probability basics and Python programming.  
**Tools:** Python 3.11+, Biopython (optional), notebook/editor and a small synthetic sequence set.

### Learning outcomes
1. Explain biological sequence alignment and the difference between global and local alignment.
2. Derive the Needleman–Wunsch recurrence for global alignment.
3. Derive the Smith–Waterman recurrence for local alignment.
4. Implement dynamic-programming score matrices and traceback.
5. Explain how scoring matrices and gap penalties affect biological interpretation.

### 1. Why align sequences?
DNA, RNA and protein sequences are strings over different alphabets. Alignment places symbols into columns, sometimes introducing gaps, to identify regions of similarity that may reflect shared ancestry or functional/structural constraints. Similarity is evidence, not proof of biological function or clinical significance.

A global alignment attempts to align sequences across their full lengths. A local alignment identifies the highest-scoring matching regions. Choose the model based on the biological question; using the wrong alignment mode can produce a misleading result.

### 2. Scoring model
A simple teaching score may assign:
- match: +2;
- mismatch: −1;
- gap: −2 per gap symbol.

Real applications use substitution matrices such as PAM or BLOSUM for proteins and more nuanced gap models. A linear gap penalty charges the same amount for every gap symbol. An affine gap penalty distinguishes opening a gap from extending it, often modelling biological indels more realistically.

Do not interpret a score as a probability. It is an optimisation value under a chosen scoring model.

### 3. Needleman–Wunsch recurrence
For sequences x and y, define a matrix F with rows/columns for prefixes. Initialise the first row/column with cumulative gap penalties. For each cell:
F(i,j) = max(
  F(i−1,j−1) + score(x_i,y_j),
  F(i−1,j) + gap,
  F(i,j−1) + gap
).
The bottom-right cell contains the optimal global alignment score. Traceback follows the predecessor choice that produced each cell's maximum until the first cell.

### 4. Smith–Waterman recurrence
Local alignment allows a path to restart at zero:
F(i,j) = max(
  0,
  F(i−1,j−1) + score(x_i,y_j),
  F(i−1,j) + gap,
  F(i,j−1) + gap
).
Traceback starts at the highest-scoring cell and stops when it reaches zero. This returns the highest-scoring local region under the selected scoring scheme.

### 5. Worked small example
Align x = GATT and y = GCT using match +2, mismatch −1 and gap −2. Initialise the global matrix boundaries with cumulative −2 penalties. Fill each cell using the three candidate transitions. At the end, trace back from the bottom-right cell and write the aligned sequences with explicit gap characters. Repeat with local alignment and identify the highest-scoring subregion.

Your submission must show the matrix values and traceback arrows; reporting only the final alignment does not demonstrate the recurrence.

### 6. Guided lab
1. Implement a scoring function for match/mismatch.
2. Implement global alignment matrix initialisation and fill.
3. Implement deterministic traceback with a documented tie-breaking rule.
4. Implement local alignment using zero reset and maximum-cell traceback.
5. Test identical, unrelated, empty and unequal-length sequences.
6. Compare your scores with a trusted library implementation using the same scoring parameters.
7. Change the gap penalty and explain how the alignment changes.

### 7. Independent practice
Extend the implementation to affine gap penalties using separate match, insertion and deletion states. Compare a linear-gap and affine-gap result on a sequence pair with one long insertion. Explain why the score changes and what biological assumptions are represented. Include complexity analysis: the basic dynamic program uses O(mn) time and O(mn) memory when the full matrix is stored.

### 8. Knowledge check
1. What is the main difference between global and local alignment?  
   **Answer:** Global aligns full sequences; local finds the highest-scoring matching subsequences.
2. Why does Smith–Waterman include zero in its recurrence?  
   **Answer:** It allows an alignment to restart and excludes negative-scoring prefixes from the local optimum.
3. What does traceback recover?  
   **Answer:** The sequence of alignment decisions that produced the optimal score.
4. Is an alignment score a probability?  
   **Answer:** No. It is an optimisation score under a specified substitution/gap model.
5. Why use affine gap penalties?  
   **Answer:** They distinguish opening a gap from extending it and can better model long insertion/deletion events.

### 9. Mastery evidence
Submit both algorithms, scoring assumptions, complete matrix and traceback for a small example, test suite, library cross-check and a comparison of linear versus affine gap penalties.

### 10. References
- Biopython PairwiseAligner documentation: https://biopython.org/docs/latest/Tutorial/chapter_pairwise.html — free official documentation.
- Needleman and Wunsch (1970), A general method applicable to the search for similarities in the amino acid sequence of two proteins — original paper; access model depends on publisher/library.
- Smith and Waterman (1981), Identification of common molecular subsequences — original paper; access model depends on publisher/library.
- EMBL-EBI training, sequence alignment: https://www.ebi.ac.uk/training/ — free educational material.

## Day 2: FASTQ quality, reference alignment and variant calling concepts

**Study time:** 120–150 minutes  
**Prerequisites:** DNA sequencing basics, probability/logarithms, file formats and command-line use.  
**Tools:** Python/Biopython, samtools, BWA or another documented aligner, a small public teaching dataset and local compute. Do not use identifiable clinical data without explicit authorisation.

### Learning outcomes
1. Explain FASTQ records and Phred quality scores.
2. Distinguish reference alignment from variant calling.
3. Explain SAM/BAM/CRAM roles and common alignment fields.
4. Identify how mapping quality, base quality and coverage influence variant confidence.
5. Document reference genome, tool versions, parameters and data provenance.

### 1. FASTQ structure
A FASTQ record typically contains four lines: identifier, sequence, separator and quality string. Each quality character encodes a Phred quality score under a specified encoding. A Phred score Q is related to estimated base-call error probability p by Q = −10 log10(p). Thus Q30 corresponds to an estimated error probability of 0.001 under the Phred model.

Quality scores are estimates from the sequencing instrument/base caller, not guarantees that a particular base is correct.

### 2. Reference alignment
An aligner maps reads to positions in a reference genome. The output records alignment coordinates, flags, mapping quality, CIGAR operations and optional tags. A read may be unmapped, map to multiple locations or have low confidence. The reference assembly and version must be recorded because coordinates are meaningless without the reference.

### 3. Variant calling
A variant caller examines aligned reads and estimates whether observed differences from the reference represent variants. Evidence may include depth, allele balance, base quality, mapping quality, strand bias and local sequence context. A variant call is a computational inference, not a clinical diagnosis. Clinical interpretation requires validated pipelines, qualified review and appropriate governance.

### 4. Worked quality calculation
If a base has Phred Q20, the estimated error probability is 10^(-2) = 0.01, or 1%. For Q30, it is 0.001, or 0.1%. A ten-point increase in Phred score corresponds to a tenfold decrease in estimated error probability. Explain why a high-quality base can still be misplaced if the read alignment is ambiguous.

### 5. Guided lab
1. Download a small public teaching FASTQ dataset with clear licence/access terms.
2. Inspect read length, quality distribution and ambiguous bases.
3. Record the exact reference genome build and checksum.
4. Run a documented aligner and convert/sort/index the alignment file using samtools.
5. Inspect mapping rate, unmapped reads, mapping-quality distribution and coverage.
6. Run a variant caller only if the dataset and compute are appropriate; otherwise analyse a supplied teaching VCF.
7. Record every tool version, command, parameter and input checksum.

### 6. Independent practice
Compare two alignment parameter settings on the same small dataset. Explain the effect on mapping rate, multi-mapping, coverage and downstream variant candidates. Do not select the setting solely because it produces more variants. State the limitations of the dataset and why the output is not suitable for clinical decision-making.

### 7. Knowledge check
1. What does Phred Q30 represent?  
   **Answer:** An estimated base-call error probability of 0.001 (0.1%) under the Phred model.
2. Does a high base quality guarantee correct genomic placement?  
   **Answer:** No. Mapping ambiguity and reference context also affect alignment confidence.
3. Why record the reference genome build?  
   **Answer:** Coordinates and variant interpretation depend on the exact reference assembly.
4. What does a SAM/BAM alignment record describe?  
   **Answer:** Read placement and alignment metadata such as flags, reference position, mapping quality and CIGAR operations.
5. Is a computational variant call a diagnosis?  
   **Answer:** No. Clinical interpretation requires validated methods and qualified review.

### 8. Mastery evidence
Submit dataset provenance/licence, FASTQ QC summary, reference checksum, alignment commands and versions, mapping/coverage metrics, sample alignment inspection and limitations statement.

### 9. References
- SAM/BAM format specification: https://samtools.github.io/hts-specs/ — free community specifications.
- samtools documentation: https://www.htslib.org/doc/ — free official tool documentation.
- Biopython SeqIO tutorial: https://biopython.org/wiki/SeqIO — free project documentation.
- EMBL-EBI training, sequencing and variant analysis: https://www.ebi.ac.uk/training/ — free educational materials.
- NCBI SRA: https://www.ncbi.nlm.nih.gov/sra — public sequence archive; dataset-specific terms and human-data controls apply.

## Day 3: Nextflow and Snakemake — reproducible workflow orchestration

**Study time:** 110–140 minutes  
**Prerequisites:** Linux command line, shell scripting, file formats, containers and dependency management.  
**Tools:** Nextflow or Snakemake, Python, a container runtime and a small synthetic dataset.

### Learning outcomes
1. Model a workflow as tasks with explicit inputs and outputs.
2. Explain dependency graphs, parallel execution and caching.
3. Build a small reproducible workflow with pinned software versions.
4. Handle failures, retries and resumability.
5. Record provenance and validate workflow outputs.

### 1. Workflow as a directed acyclic graph
A scientific workflow consists of tasks connected by dependencies. A task should declare its inputs, outputs, software environment and resources. The workflow engine schedules tasks when dependencies are ready and may execute independent tasks concurrently. A correct workflow must not depend on undeclared files left behind from a previous run.

### 2. Nextflow and Snakemake concepts
Nextflow models processes connected through channels. Snakemake models rules that transform inputs into outputs. Both can execute locally or on supported compute platforms and can integrate containers. Their syntax differs, but the core principle is explicit dataflow and reproducibility.

### 3. Worked two-stage pipeline
Stage 1 validates and summarises FASTQ input, producing a QC report. Stage 2 consumes the validated read file and produces an alignment summary. The workflow should fail clearly if the input is missing or malformed, and it should not mark the downstream output as successful when the upstream stage fails.

### 4. Caching and resumability
Caching can avoid recomputing tasks when inputs and execution context match the cache key. A cache is not proof that the underlying data is correct. Record tool versions, parameters, container digests and input checksums. Avoid mutable tags such as latest for reproducible pipelines.

### 5. Guided lab
1. Create a workflow with two tasks and explicit input/output contracts.
2. Add a parameter file and sample manifest.
3. Pin tool versions or container digests.
4. Run the workflow locally and inspect task logs.
5. Change one input and verify only dependent tasks rerun.
6. Force a task failure and verify downstream tasks do not consume incomplete outputs.
7. Resume the workflow and document which tasks were reused.
8. Export a provenance summary containing code revision, parameters, software versions and input checksums.

### 6. Independent practice
Extend the workflow with parallel processing of multiple samples and a final aggregation task. Define resource requests and concurrency limits. Add a validation step that checks output schema and expected sample count. Test duplicate sample IDs, missing input, corrupted input and interrupted execution.

### 7. Knowledge check
1. What does a workflow DAG represent?  
   **Answer:** Tasks and their dependency relationships.
2. Why declare outputs explicitly?  
   **Answer:** It makes dependencies reproducible and prevents hidden reliance on undeclared files.
3. Does a cache guarantee scientific correctness?  
   **Answer:** No. Correctness still depends on valid inputs, code, parameters and environment.
4. Why pin container digests or software versions?  
   **Answer:** To avoid silent changes when upstream tags or packages are updated.
5. What should provenance record?  
   **Answer:** Source revision, inputs/checksums, parameters, software versions, execution environment and outputs.

### 8. Mastery evidence
Submit workflow source, DAG diagram, sample manifest, pinned environment, successful and failed run logs, resume test and provenance report.

### 9. References
- Nextflow documentation: https://www.nextflow.io/docs/latest/ — free official documentation.
- Snakemake documentation: https://snakemake.readthedocs.io/ — free official documentation.
- nf-core guidelines: https://nf-co.re/docs — community workflow best practices.
- Workflow Description Language (WDL): https://openwdl.org/ — open specification and resources.
- GA4GH standards: https://www.ga4gh.org/ — genomics data interoperability standards.

## Day 4: RNA-seq count data and differential expression

**Study time:** 120–150 minutes  
**Prerequisites:** RNA/DNA biology, probability/statistics, experimental design, Python or R and tabular data analysis.  
**Tools:** R/Bioconductor, DESeq2 or edgeR, a small public teaching count matrix and metadata. Do not use identifiable clinical data without authorisation.

### Learning outcomes
1. Explain what an RNA-seq count matrix represents.
2. Distinguish raw counts, normalised counts and transformed values.
3. Design a differential-expression comparison with biological replicates.
4. Explain library-size normalisation, dispersion and multiple-testing correction.
5. Interpret results without treating statistical significance as biological or clinical proof.

### 1. Count matrix and sample metadata
A gene-expression count matrix has genes as rows and samples as columns. Entries are typically non-negative integer read/fragment counts generated by a documented quantification pipeline. A separate metadata table records sample IDs, conditions, batch, tissue and relevant covariates. Sample IDs must match exactly between the matrix and metadata.

Do not apply a statistical model before checking sample identity, missing values, duplicate IDs, library sizes and basic quality metrics.

### 2. Experimental design
Biological replicates capture variation between biological samples. Technical replicates measure repeated processing and are not substitutes for independent biological replicates. A design formula may include condition and known batch covariates. Confounding occurs when condition and batch are inseparable; no statistical package can recover information that the experiment did not collect.

### 3. Normalisation and dispersion
Raw counts are influenced by sequencing depth and composition. Methods such as DESeq2 size factors or edgeR normalisation adjust for systematic library differences. Count-based models estimate dispersion to represent biological variability. The exact method and assumptions must be stated.

### 4. Multiple testing
Testing thousands of genes creates many opportunities for false positives. Adjust p-values using a suitable method such as Benjamini–Hochberg false-discovery-rate control. A small adjusted p-value is not an effect-size measure; report log fold change and uncertainty as well.

### 5. Guided lab
1. Load a public teaching count matrix and metadata.
2. Verify sample IDs, conditions, replicates and count properties.
3. Plot library sizes, sample correlations and principal components.
4. Specify a design formula and justify included covariates.
5. Run a documented differential-expression method.
6. Inspect dispersion and diagnostic plots.
7. Report adjusted p-values, effect sizes and uncertainty.
8. Repeat with a batch term if the dataset supports it and explain the difference.

### 6. Independent practice
Compare two conditions in a teaching dataset. Write a short analysis plan before running the model. Include a negative-control or sensitivity analysis where appropriate. Explain how low counts, outliers, batch confounding and small sample size affect inference. Do not describe a gene as a biomarker or therapeutic target solely from a classroom differential-expression result.

### 7. Knowledge check
1. Why are biological replicates important?  
   **Answer:** They estimate biological variability and support inference beyond technical measurement noise.
2. Why are raw counts not directly comparable across libraries?  
   **Answer:** Sequencing depth and composition can differ.
3. What does FDR adjustment address?  
   **Answer:** It controls the expected proportion of false discoveries among declared findings under the method's assumptions.
4. Does statistical significance establish biological importance?  
   **Answer:** No. Effect size, context, replication and independent validation matter.
5. Can a model fix complete batch-condition confounding?  
   **Answer:** No. The experimental design lacks information to separate the effects.

### 8. Mastery evidence
Submit count/metadata validation, design formula, QC plots, normalisation and model output, adjusted results, sensitivity analysis and limitations statement. Include data provenance and licence.

### 9. References
- DESeq2 Bioconductor documentation: https://bioconductor.org/packages/DESeq2/ — free package documentation and vignette.
- edgeR Bioconductor documentation: https://bioconductor.org/packages/edgeR/ — free package documentation.
- Bioconductor workflows: https://www.bioconductor.org/help/workflows/ — free training material.
- NCBI GEO: https://www.ncbi.nlm.nih.gov/geo/ — public datasets; check each dataset's metadata and use restrictions.
- EMBL-EBI training, RNA-seq: https://www.ebi.ac.uk/training/ — free educational material.

## Day 5: Variant analysis workflow and reproducible QC

**Study time:** 120–150 minutes  
**Prerequisites:** FASTQ quality, alignment, reference genomes, VCF format and workflow orchestration.  
**Tools:** A small public benchmark dataset, samtools, a variant caller such as bcftools, workflow engine and container runtime.

### Learning outcomes
1. Explain the stages from raw reads to candidate variant calls.
2. Interpret core VCF fields and genotype/quality annotations.
3. Apply quality filters with documented thresholds.
4. Compare calls against a truth set using precision and recall.
5. Preserve provenance and avoid clinical claims from unvalidated outputs.

### 1. Variant workflow stages
A simplified short-read variant workflow includes raw-read QC, adapter/quality trimming where justified, reference alignment, alignment sorting/indexing, duplicate handling according to library design, variant calling, filtering and annotation. Each stage changes the data and must be documented. Trimming every dataset by default is not a quality strategy; first inspect the data and the aligner's requirements.

### 2. VCF concepts
A VCF record describes a variant position, reference allele, alternate allele, quality, filter status, info annotations and sample genotype fields. Coordinate conventions, reference build and normalization matter. Left-normalisation and representation of indels can affect whether two tools report equivalent variants in the same textual form.

### 3. Worked evaluation
Given a truth set and called variants:
- true positive: called and present in the truth set;
- false positive: called but absent from the truth set;
- false negative: present in truth set but not called.

Precision = TP/(TP+FP). Recall/sensitivity = TP/(TP+FN). Report denominators and matching rules. A high precision with low recall misses variants; high recall with low precision creates many false candidates. The benchmark truth set itself has limitations.

### 4. Guided lab
1. Use a small public benchmark dataset with documented provenance.
2. Validate reference build and checksums.
3. Run QC and alignment.
4. Call variants with recorded version and parameters.
5. Normalize and filter the VCF using documented criteria.
6. Compare against a compatible truth set using a benchmark tool.
7. Calculate precision/recall and inspect false positives/negatives.
8. Record runtime, memory and pipeline versions.

### 5. Independent practice
Run a sensitivity analysis by changing one quality threshold at a time. Explain how precision, recall and candidate count change. Investigate one false positive and one false negative using read-level evidence. State why the result is not a clinical interpretation and why any human genomic data requires strict privacy/governance controls.

### 6. Knowledge check
1. What does VCF represent?  
   **Answer:** Variant calls and associated annotations/genotypes in a defined reference coordinate system.
2. Why must the reference build be recorded?  
   **Answer:** Variant coordinates and interpretation depend on the reference assembly.
3. What does precision measure?  
   **Answer:** The proportion of called positives that are true positives under the benchmark.
4. What does recall measure?  
   **Answer:** The proportion of truth-set positives recovered by the caller.
5. Is a high benchmark score a clinical validation?  
   **Answer:** No. Clinical use requires validated pipelines, governance and qualified interpretation.

### 7. Mastery evidence
Submit pipeline workflow, input checksums, reference build, VCF sample records, filter rationale, benchmark report, precision/recall calculations and limitations/privacy statement.

### 8. References
- bcftools documentation: https://samtools.github.io/bcftools/bcftools.html — free official documentation.
- VCF specification: https://samtools.github.io/hts-specs/VCFv4.5.pdf — free community specification; check current version.
- GIAB benchmark resources: https://www.nist.gov/programs-projects/genome-bottle — public benchmark resources and scope notes.
- GA4GH benchmarking standards: https://www.ga4gh.org/ — interoperability and genomics standards.

## Day 6: Biopython, structural data and protein visualisation

**Study time:** 120–150 minutes  
**Prerequisites:** Python, biological sequence alphabets, file parsing and basic molecular biology.  
**Tools:** Biopython, PDB/mmCIF sample structures, PyMOL or another molecular viewer. Use public teaching structures and respect structure/data licensing and attribution.

### Learning outcomes
1. Parse FASTA, GenBank and PDB/mmCIF records with suitable libraries.
2. Explain the distinction between sequence and three-dimensional structure.
3. Inspect chain, residue, atom and coordinate information.
4. Calculate simple structural measurements with correct units and caveats.
5. Visualise a structure and communicate what the image does and does not show.

### 1. Sequence formats and metadata
FASTA is a simple sequence format with a header and sequence lines. GenBank records include richer feature annotations and metadata. PDB is a legacy coordinate format; mmCIF is a more extensible structural representation. Choose a parser that understands the format rather than using brittle fixed-column string slicing.

### 2. Structure hierarchy
A macromolecular structure may contain models, chains, residues and atoms. Coordinates are typically expressed in angstroms. A structure file may represent an experimental model with missing residues, alternate conformations, ligands, solvent and uncertainty. A rendered image is a visualisation of a model, not a direct photograph of molecular motion.

### 3. Worked distance calculation
For atoms with Cartesian coordinates p=(x1,y1,z1) and q=(x2,y2,z2), Euclidean distance is sqrt((x2−x1)^2+(y2−y1)^2+(z2−z1)^2). State units and model/chain/residue identifiers. A single distance does not establish a binding interaction or biological function.

### 4. Guided lab
1. Download a public structure from the Protein Data Bank and record its accession and metadata.
2. Parse the file using Biopython's structure parser.
3. List models, chains, residue counts and missing/hetero components where available.
4. Calculate a distance between two explicitly identified atoms.
5. Visualise the chain and one selected residue/ligand in PyMOL.
6. Compare the coordinate file with the rendered representation.
7. Record structure resolution/experimental method where applicable and relevant limitations.

### 5. Independent practice
Choose a protein with a public structure and sequence record. Compare the sequence-derived length with residues represented in the structure. Explain missing regions, alternate chains or construct differences. Produce an annotated image with accession, chain, residue range and viewer settings. Do not infer a clinical effect from a structural distance alone.

### 6. Knowledge check
1. Why use a format-aware parser?  
   **Answer:** It handles structure/record syntax, metadata and hierarchy more reliably than ad hoc string slicing.
2. What is the hierarchy of a structural model?  
   **Answer:** Commonly models, chains, residues and atoms.
3. What unit is commonly used for atomic coordinates?  
   **Answer:** Angstroms.
4. Does a structure image show a molecule moving in real time?  
   **Answer:** No. It visualises a structural model or ensemble representation.
5. Does one short interatomic distance prove binding or function?  
   **Answer:** No. Biological interpretation requires additional structural, biochemical and experimental evidence.

### 7. Mastery evidence
Submit a reproducible parser, structure accession/metadata, chain/residue inventory, distance calculation, annotated visualisation and limitations statement.

### 8. References
- Biopython structural bioinformatics tutorial: https://biopython.org/docs/latest/Tutorial/chapter_pdb.html — free official documentation.
- RCSB Protein Data Bank: https://www.rcsb.org/ — public structure archive; cite accession and metadata.
- wwPDB format documentation: https://www.wwpdb.org/documentation/file-format — official format guidance.
- PyMOL documentation: https://pymol.org/ — software documentation; check current licensing for the edition used.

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