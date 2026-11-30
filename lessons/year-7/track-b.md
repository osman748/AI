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

## Day 7: Machine learning for structural biology — features, leakage and evaluation

**Study time:** 120–150 minutes  
**Prerequisites:** Python, statistics, supervised learning, sequence/structure data and train/test methodology.  
**Tools:** Python, scikit-learn, Biopython, public non-sensitive benchmark data and a reproducible notebook/environment.

### Learning outcomes
1. Distinguish training, validation and inference in a structural-biology ML workflow.
2. Construct sequence- or structure-derived features with documented provenance.
3. Prevent data leakage across related proteins, homologues or experimental groups.
4. Evaluate classification/regression with metrics appropriate to class balance and use case.
5. Explain why model predictions are hypotheses rather than biological validation.

### 1. Define the prediction task
Specify the target label, unit of analysis, prediction time and intended use. A model that predicts a protein property from sequence is different from a model that predicts a residue-level label from structural context. Define whether the task is classification, regression, ranking or representation learning. Ensure labels are based on independent evidence and not derived from the same features used as predictors.

### 2. Feature and data leakage
Features may include amino-acid composition, sequence embeddings, structural descriptors or graph representations. Related sequences can appear in both training and test sets, allowing a model to memorise family-specific patterns rather than generalise. Split by homology cluster, protein family, experiment or another appropriate grouping when the scientific question requires generalisation to unseen groups.

### 3. Worked evaluation
For imbalanced labels, accuracy can be misleading. Report precision, recall, F1 and ROC-AUC/PR-AUC as appropriate, plus calibration and confidence intervals where feasible. If positive cases are rare, PR-AUC can be more informative than ROC-AUC. Define the positive class and threshold before interpreting metrics.

### 4. Guided lab
1. Select a public benchmark with clear labels and licence.
2. Build a simple baseline using sequence-derived features.
3. Create a random split and record metrics.
4. Create a grouped split that prevents related sequences crossing train/test boundaries.
5. Compare performance and investigate the difference.
6. Tune hyperparameters using training/validation data only.
7. Evaluate once on a held-out test set.
8. Record seed, package versions, data checksum and model parameters.

### 5. Independent practice
Compare a sequence-only model with a simple structure-derived feature model. Define a fair split, baseline and metric. Perform an ablation study and explain which feature group contributes. Include uncertainty and limitations; do not present a classroom model as a clinically validated predictor.

### 6. Knowledge check
1. What is data leakage?  
   **Answer:** Information from outside the permitted training process influences model fitting or evaluation, inflating apparent performance.
2. Why split by homology group in some protein tasks?  
   **Answer:** To test generalisation beyond closely related sequences rather than memorisation.
3. Why can accuracy be misleading on imbalanced data?  
   **Answer:** A model can achieve high accuracy by predicting the majority class while missing rare positives.
4. Does a high benchmark score prove biological mechanism?  
   **Answer:** No. It demonstrates performance under a specific dataset/split/metric, not causal mechanism.
5. Why keep a final test set untouched during tuning?  
   **Answer:** Repeated tuning against it leaks information and makes the reported result optimistic.

### 7. Mastery evidence
Submit task definition, data card, feature pipeline, grouped split rationale, baseline and final metrics, ablation results, reproducibility manifest and limitations statement.

### 8. References
- scikit-learn model evaluation: https://scikit-learn.org/stable/modules/model_evaluation.html — free official documentation.
- Biopython documentation: https://biopython.org/docs/latest/ — free official documentation.
- Hugging Face datasets documentation: https://huggingface.co/docs/datasets — free documentation; check dataset-specific licences.
- PLOS Computational Biology reproducibility guidance: https://journals.plos.org/ploscompbiol/ — open-access journal; check individual article licences.
- GA4GH standards: https://www.ga4gh.org/ — genomics data interoperability guidance.

## Day 8: GxP concepts, data integrity, audit trails and privacy

**Study time:** 120–150 minutes  
**Prerequisites:** Database transactions, identity/access control, secure software development, scientific data lifecycle and privacy fundamentals.  
**Tools:** Policy templates, data-flow diagrams, audit-log examples and a non-production validation environment.

### Learning outcomes
1. Explain the purpose of Good Laboratory/Clinical/Manufacturing Practice concepts at a high level.
2. Identify data-integrity principles such as attributable, legible, contemporaneous, original and accurate records.
3. Design audit trails and role-based access for scientific records.
4. Create a validation plan with intended use, requirements, tests and traceability.
5. Identify privacy and governance risks without claiming legal or regulatory certification.

### 1. GxP is a regulated quality system
GxP is a family of regulated good-practice frameworks used in contexts such as laboratories, clinical trials and manufacturing. Applicability depends on jurisdiction, activity, product and intended use. A software engineering exercise can teach validation concepts but cannot certify a system as GxP-compliant or replace qualified regulatory/legal advice.

### 2. Data integrity
A common data-integrity framework asks whether records are attributable, legible, contemporaneous, original and accurate (ALCOA), with additional expectations such as complete, consistent, enduring and available. Systems should record who performed an action, what changed, when it changed and why where required. Audit trails must be protected from unauthorised modification and retained according to policy.

### 3. Validation lifecycle
A risk-based validation plan begins with intended use and user requirements. It identifies system boundaries, critical functions, risks, controls, test evidence, change management, access roles, backup/recovery and periodic review. Traceability links requirements to risks, controls and tests. Validation is not a one-time screenshot; it is maintained through change control and operational evidence.

### 4. Worked scenario: genomic sample result
A lab user imports a sequencing result. The system records sample identifier, operator, source file checksum, pipeline version, reference build, parameters and processing time. A reviewer approves the result. A later correction creates a new version and audit entry rather than silently overwriting the original. Access to identifiable donor data is restricted and separated from analysis identifiers where feasible.

### 5. Guided lab
1. Draw a data-flow diagram for sample receipt, sequencing, analysis, review, reporting and retention.
2. Identify personal, sensitive and research data fields.
3. Define roles for operator, reviewer, administrator and auditor.
4. Specify audit events for create, modify, approve, export and delete actions.
5. Write a validation plan with requirements, risks, controls and test cases.
6. Create a sample audit log and verify it is append-only under the designed threat model.
7. Define backup, retention, access review and incident response.
8. Identify which obligations require specialist regulatory/privacy review.

### 6. Independent practice
Perform a privacy impact assessment for a research dataset containing human genomic information. Identify lawful basis/consent and governance questions for the relevant jurisdiction, data minimisation, pseudonymisation limits, access control, retention, sharing and cross-border transfer. Do not upload real identifiable data into public notebooks or model services.

### 7. Knowledge check
1. What does ALCOA stand for?  
   **Answer:** Attributable, legible, contemporaneous, original and accurate.
2. Is a classroom validation plan proof of GxP compliance?  
   **Answer:** No. Compliance requires applicable regulatory interpretation, qualified governance and evidence in the real operating context.
3. Why preserve audit trails?  
   **Answer:** To reconstruct who did what, when and why and to detect unauthorised changes.
4. Does pseudonymised genomic data necessarily become anonymous?  
   **Answer:** No. Genomic information can remain identifying or linkable.
5. Why is intended use central to validation?  
   **Answer:** It defines the requirements, risks and evidence needed to show the system is fit for its purpose.

### 7. Mastery evidence
Submit data-flow and trust-boundary diagrams, role matrix, audit event specification, risk-based validation plan, traceability matrix, privacy assessment and explicit limitations/legal-review note.

### 8. References
- FDA, Data Integrity and Compliance With Drug CGMP: https://www.fda.gov/regulatory-information/search-fda-guidance-documents/data-integrity-and-compliance-drug-cgmp-questions-and-answers-guidance-industry — free guidance; scope-specific.
- MHRA GxP data integrity guidance: https://www.gov.uk/government/publications/gxp-data-integrity-guidance-and-definitions — free official guidance; jurisdiction-specific.
- OECD Good Laboratory Practice: https://www.oecd.org/chemicalsafety/testing/good-laboratory-practiceglp.htm — free international guidance.
- NIST Privacy Framework: https://www.nist.gov/privacy-framework — free framework.
- GA4GH data privacy and security resources: https://www.ga4gh.org/ — standards and guidance.

## Day 9: Parquet, columnar storage and scientific data engineering

**Study time:** 100–130 minutes  
**Prerequisites:** Python, tabular data, SQL, storage formats, compression and data modelling.  
**Tools:** Python, pandas or Polars, PyArrow, DuckDB and a public non-sensitive dataset.

### Learning outcomes
1. Explain row-oriented versus column-oriented storage.
2. Describe Parquet files, row groups, column chunks and metadata.
3. Design partitioning that supports common query predicates.
4. Compare compression, scan cost and small-file overhead.
5. Build a reproducible data-conversion and validation pipeline.

### 1. Columnar storage
Parquet stores data by column within row groups, enabling analytical engines to read only required columns and use statistics for predicate pruning. It is suited to analytical workloads with repeated scans over subsets of columns. It is not automatically the best format for transactional point updates or every small dataset.

### 2. Partitioning trade-offs
Partitioning by a frequently filtered low/medium-cardinality attribute can reduce scanned data. Excessive partitioning creates many small files and metadata overhead. Partitioning on high-cardinality identifiers can produce poor layouts and expensive directory listings. Choose based on measured query patterns and data growth.

### 3. Worked design
A dataset stores sample_id, collection_date, gene_id, count and condition. A researcher frequently filters by collection month and condition and selects only gene_id/count. Partitioning by month may support pruning; condition may be a useful additional partition only if cardinality and file sizes justify it. Do not partition by sample_id if it creates thousands of tiny partitions.

### 4. Guided lab
1. Select a public non-sensitive dataset and record source/licence.
2. Validate schema, nulls, data types and duplicate keys.
3. Convert to Parquet with PyArrow.
4. Inspect row groups, column statistics and compression.
5. Compare CSV and Parquet file size and scan time.
6. Create one partitioned layout and measure query performance in DuckDB.
7. Create an intentionally over-partitioned layout and explain the small-file cost.
8. Verify round-trip row counts, schema and key aggregates.

### 5. Independent practice
Design a Parquet lake layout for multi-year sequence QC metrics. Define partition keys, file-size targets, schema evolution, metadata catalogue, retention and access policy. Benchmark representative queries and report bytes scanned, runtime and storage size. Explain why a faster local benchmark may not predict cloud object-store performance.

### 6. Knowledge check
1. Why is Parquet columnar?  
   **Answer:** It stores values by column within row groups, allowing column projection and analytical compression.
2. What is a row group?  
   **Answer:** A horizontal group of rows whose columns are stored in column chunks.
3. Why can too many partitions hurt?  
   **Answer:** They create small-file and metadata overhead.
4. Why validate a round-trip conversion?  
   **Answer:** To detect schema, type, null and data-loss errors.
5. Is Parquet always better than CSV?  
   **Answer:** No. It depends on workload, tooling, interoperability and data size.

### 7. Mastery evidence
Submit conversion code, schema, source provenance/licence, file metadata, CSV-versus-Parquet measurements, partition comparison, round-trip validation and data-lake design.

### 8. References
- Apache Parquet documentation: https://parquet.apache.org/docs/ — free official documentation.
- Apache Arrow/PyArrow documentation: https://arrow.apache.org/docs/python/ — free official documentation.
- DuckDB Parquet documentation: https://duckdb.org/docs/stable/data/parquet/overview — free official documentation.
- Polars documentation: https://docs.pola.rs/ — free official documentation.
- FAIR data principles: https://www.go-fair.org/fair-principles/ — data stewardship guidance.

## Day 10: Secure computational biology capstone and defense

**Study time:** 2–4 study sessions plus a 15–20 minute technical defense  
**Prerequisites:** Track B Days 1–9 or an approved equivalent portfolio.  
**Tools:** Version-controlled workflow, public teaching dataset, environment lock file/container, test framework and report editor. Do not use identifiable clinical data without formal authorisation and governance.

### Learning outcomes
1. Integrate sequence processing, alignment, statistical analysis and workflow orchestration.
2. Produce a reproducible computational biology artefact with provenance.
3. Apply privacy, security and licensing controls to research data.
4. Evaluate results using appropriate metrics and independent validation.
5. Defend biological and computational limitations without overstating conclusions.

### 1. Capstone brief
Build a reproducible workflow around a public, non-sensitive dataset. Choose one scope: sequence alignment comparison, RNA-seq differential expression, benchmark variant evaluation, protein structure analysis or ML-based sequence classification. The project must state the scientific question and avoid claims beyond the evidence.

### 2. Required artefact
Include:
- research question and intended use;
- data source, licence, access model and checksum;
- workflow DAG and pinned software versions;
- code, parameters and environment;
- QC and validation report;
- statistical/benchmark method;
- raw and processed outputs;
- data card and privacy/security review;
- known limitations and reproducibility instructions.

### 3. Worked capstone example
A sequence-alignment study compares two scoring models on a small public protein set. The workflow downloads permitted records, validates sequence identifiers, aligns each pair with recorded parameters, stores scores and alignments, and compares results against a baseline implementation. A report discusses scoring assumptions and cases where the alignments differ. It does not claim that the highest score proves functional equivalence.

### 4. Guided capstone workshop
1. Write the research question, hypothesis and acceptance criteria.
2. Select a dataset with documented provenance and licence.
3. Build a workflow with explicit inputs, outputs and pinned tools.
4. Add QC, validation and a baseline.
5. Run the workflow and record raw results.
6. Perform a sensitivity analysis or independent benchmark.
7. Write a data card, threat model and privacy assessment.
8. Ask a peer to reproduce one result from the README.
9. Resolve one reproducibility or correctness defect.
10. Prepare the technical defense.

### 5. Independent practice
Add one extension such as parallel sample processing, a schema-validated Parquet output, a containerised workflow or an independent validation dataset. Define the acceptance criteria and compare the extension with the baseline.

### 6. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Scientific question and biological reasoning | 20% | Research question, assumptions and interpretation |
| Computational correctness | 20% | Tests, QC and validated outputs |
| Reproducibility and provenance | 20% | Workflow, pinned environment and reproduction |
| Privacy, security and responsible use | 20% | Data card, access controls and risk review |
| Communication and defense | 20% | Report, diagrams, limitations and oral defense |

A project cannot pass if the dataset licence/provenance is unknown, the workflow cannot be reproduced or the biological claim exceeds the evidence.

### 7. Knowledge check and oral defense
1. Why record a dataset checksum?  
   **Answer:** It identifies the exact input version used in the analysis.
2. Why is an independent validation dataset valuable?  
   **Answer:** It tests whether findings generalise beyond the data used to build or tune the method.
3. Does a high sequence similarity prove identical biological function?  
   **Answer:** No. It is evidence that must be interpreted with additional biological context.
4. Why avoid identifiable genomic data in public notebooks?  
   **Answer:** Genomic data can be identifying and may be subject to consent, privacy and governance requirements.
5. What must a reproducible workflow record?  
   **Answer:** Inputs, provenance, code revision, parameters, software versions, environment, outputs and validation.

### 8. Mastery evidence
Submit the repository, workflow DAG, data card, QC/validation report, environment lock, raw outputs, independent test, privacy/security assessment, report and oral-defense notes. Label all simulated or unavailable steps explicitly.

### 9. References
- Bioconductor workflows: https://www.bioconductor.org/help/workflows/ — free educational materials.
- Nextflow documentation: https://www.nextflow.io/docs/latest/ — free official documentation.
- GA4GH standards: https://www.ga4gh.org/ — genomics interoperability standards.
- FAIR principles: https://www.go-fair.org/fair-principles/ — data stewardship guidance.
- NIST Privacy Framework: https://www.nist.gov/privacy-framework — free privacy risk-management framework.

## Track assessment
Submit source, test evidence, architecture diagrams, reproducibility notes, cost/safety considerations and an oral defense.