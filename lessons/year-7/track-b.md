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

## Day 4: RNA-Seq analysis and Bioconductor foundations

**Study time:** 120–150 minutes  
**Prerequisites:** FASTQ quality control, workflow engines, count data, probability and basic statistical testing.  
**Tools:** R 4.x, Bioconductor, a small public teaching count matrix or synthetic counts. Do not use identifiable human expression data without the required approvals.

### Learning outcomes
1. Explain the purpose of RNA sequencing and the distinction between raw reads and gene-level counts.
2. Describe the high-level steps from FASTQ reads to a count matrix.
3. Explain library-size normalization and why raw counts are not directly comparable.
4. Interpret a differential-expression analysis design matrix at a conceptual level.
5. Identify confounding, batch effects and multiple-testing risks.

### 1. From reads to gene counts
RNA-Seq estimates transcript abundance by sequencing RNA-derived fragments. A typical analysis includes sample and metadata validation, read quality control, alignment or pseudo-alignment, gene-level quantification, count-matrix construction and statistical analysis.

A count matrix has genes as rows and samples as columns. Counts are not automatically normalized expression values. Sequencing depth, RNA composition, gene length and experimental design affect interpretation. The analysis method must match the data representation and question.

### 2. Experimental design comes first
Before running software, define:
- biological question and primary contrast;
- biological replicates and sample groups;
- sample metadata and covariates;
- batch, lane or processing effects;
- exclusion criteria and missing-data rules.

Technical replicates are not interchangeable with independent biological replicates. Treating repeated measurements from the same biological sample as independent observations can inflate apparent evidence.

### 3. Worked example: count interpretation
Suppose gene G has counts 100 and 200 in two control samples and 300 and 600 in two treatment samples. The treatment counts are larger, but this alone does not establish threefold biological upregulation: the libraries may differ in sequencing depth, sample composition or batch. First inspect library sizes and quality, then use a model and normalization appropriate to the count data.

Do not normalize by simply dividing every gene by total counts and then treating the result as a final inferential model. Differential-expression methods such as DESeq2 estimate size factors and dispersion under their statistical assumptions.

### 4. Guided Bioconductor lab
Use a documented Bioconductor example dataset or a synthetic count matrix:
1. Record R and Bioconductor versions.
2. Validate that counts are non-negative integers and sample names match metadata.
3. Create a sample table with group and batch fields.
4. Construct a DESeq2 dataset using a design such as `~ batch + condition` only if the experimental design supports estimating both effects.
5. Run the package workflow and inspect size factors, dispersion estimates and normalized counts.
6. Review log2 fold changes, p-values and adjusted p-values.
7. Plot sample-level quality and principal-component patterns.
8. Record all parameters and package versions.

The design formula must reflect the experiment. If batch and condition are perfectly confounded, the model cannot reliably separate their effects; no software command can repair a flawed design.

### 5. Independent practice
Write a short analysis plan for a hypothetical two-condition experiment with at least three biological replicates per group. Identify the primary contrast, possible confounders, quality checks and multiple-testing correction. Explain why statistical significance is not the same as biological importance.

### 6. Knowledge check
1. What does an RNA-Seq count matrix contain?  
   **Answer:** Gene or feature counts across samples, with rows representing features and columns representing samples.
2. Why are raw counts not directly comparable?  
   **Answer:** Library sizes and composition can differ between samples.
3. Why are biological replicates important?  
   **Answer:** They estimate biological variability and support inference beyond technical repeatability.
4. What does a batch term in a design formula represent?  
   **Answer:** A measured source of systematic variation that may need to be accounted for, if the design allows it.
5. Does an adjusted p-value measure effect size?  
   **Answer:** No. It addresses multiple testing; effect size is represented separately, for example by a log2 fold change.

### 7. Mastery evidence
Submit the data provenance, metadata table, design formula rationale, analysis script, QC plots, results table and limitations. Label synthetic data clearly and do not make clinical claims.

### 8. References
- Bioconductor documentation: https://www.bioconductor.org/help/ — free official resources.
- DESeq2 vignette: https://bioconductor.org/packages/release/bioc/vignettes/DESeq2/inst/doc/DESeq2.html — free package documentation.
- Love, Huber and Anders, *Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2*: https://doi.org/10.1186/s13059-014-0550-8 — open-access research article.
- RNA-Seq course materials, Harvard Chan Bioinformatics Core: https://hbctraining.github.io/main/ — free training material; check each module's current status.

## Day 5: Variant analysis pipeline lab — reproducibility and quality review

**Study time:** 120–150 minutes  
**Prerequisites:** FASTQ quality, mapping, BAM/VCF concepts and workflow reproducibility.  
**Tools:** A small synthetic or public teaching dataset, FastQC, BWA, SAMtools, a variant caller and a workflow engine. Use a controlled local environment.

### Learning outcomes
1. Assemble the stages of a small variant-analysis workflow.
2. Validate sample, reference and file provenance before computation.
3. Interpret mapping, depth, allele balance and filtering metrics.
4. Distinguish candidate variant calls from validated biological conclusions.
5. Produce a reproducible report with explicit limitations and no unsupported clinical interpretation.

### 1. Define the analysis question
A variant pipeline is only meaningful relative to an assay and reference. Record organism, genome build/accession, sample type, sequencing platform, read layout, expected ploidy and analysis objective. A human variant workflow requires appropriate governance, consent and privacy controls; this lesson uses synthetic or approved non-identifiable data only.

### 2. Pipeline stages
A simplified short-read workflow:
1. verify checksums and sample metadata;
2. inspect FASTQ quality;
3. decide whether adapter/quality trimming is justified;
4. align reads to a named reference;
5. sort and index alignments;
6. assess mapping quality, coverage and duplicates;
7. call candidate variants;
8. filter and annotate according to the stated research question;
9. review candidate sites and record provenance.

Each stage can introduce bias. Reference choice, mapping ambiguity, low coverage, sequencing errors and contamination can all affect results.

### 3. Worked interpretation: allele fraction
At a diploid heterozygous site with balanced sampling, one might expect roughly half the reads to support each allele. If 18 of 40 reads support the alternate allele, the observed alternate allele fraction is 18/40 = 0.45. This is compatible with a heterozygous call under some contexts, but the fraction alone does not prove genotype. Mapping bias, copy-number variation, contamination, strand bias and sampling variation matter.

### 4. Guided lab
1. Use a supplied small synthetic FASTQ and reference.
2. Verify SHA-256 checksums and record the reference build.
3. Run FastQC and save the report.
4. Align with the documented BWA command.
5. Sort/index with SAMtools and inspect alignment statistics.
6. Run the teaching variant caller if the dataset is designed for it; otherwise analyze a supplied synthetic VCF.
7. Inspect depth, allele fraction, quality and filter fields for three sites.
8. Write a report that separates raw observations from interpretation.

### 5. Quality and reproducibility review
A valid run record includes tool versions, parameters, reference checksum, input checksum, sample sheet, workflow commit, output checksums and warnings. If the pipeline fails, preserve the log and explain the failure rather than manually editing output files to make the report appear complete.

### 6. Independent practice
Create a small automated quality gate that fails when required inputs are missing, the reference checksum differs, the sample identifier is duplicated or the output VCF has no header. Add tests using intentionally malformed files. Do not write a gate that silently drops unexpected records.

### 7. Knowledge check
1. Why record the reference genome build?  
   **Answer:** Coordinates and sequence content differ between builds; variant positions are not meaningful without reference context.
2. What does alternate allele fraction measure?  
   **Answer:** The fraction of reads at a site supporting the alternate allele under the caller's definitions.
3. Does an allele fraction near 0.5 prove heterozygosity?  
   **Answer:** No. Other biological and technical explanations must be considered.
4. Why preserve pipeline logs?  
   **Answer:** They support reproducibility, debugging and provenance.
5. Is a candidate VCF call a clinical diagnosis?  
   **Answer:** No. Clinical interpretation requires validated methods, qualified review and appropriate evidence.

### 8. Mastery evidence
Submit a reproducible pipeline or documented analysis of supplied synthetic outputs, checksums, QC report, alignment metrics, variant review table and limitations. Explicitly state whether the variant caller was executed or the VCF was supplied.

### 9. References
- SAMtools documentation: https://www.htslib.org/doc/samtools.html — free tool reference.
- BWA source and documentation: https://github.com/lh3/bwa — open-source project; verify version and licence.
- VCF specification: https://samtools.github.io/hts-specs/VCFv4.3.pdf — free technical specification.
- GATK documentation: https://gatk.broadinstitute.org/hc/en-us — free technical documentation.
- GA4GH standards: https://ga4gh.org/our-products — open standards and specifications; review individual terms.

## Day 6: Biopython and structural bioinformatics data

**Study time:** 110–140 minutes  
**Prerequisites:** Python, FASTA/FASTQ, sequence alignment and basic protein structure concepts.  
**Tools:** Python 3.11+, Biopython, small public protein structures from the Protein Data Bank, and optional molecular visualization software.

### Learning outcomes
1. Parse FASTA and sequence records with Biopython.
2. Retrieve and validate metadata for a protein structure file.
3. Distinguish residues, atoms, chains, models and alternate locations.
4. Calculate a simple sequence or structural summary reproducibly.
5. Identify limitations in structure resolution, missing residues and predicted versus experimental models.

### 1. Sequence and structure are different representations
A protein sequence is a linear chain of amino-acid residues. A structural model describes three-dimensional coordinates for atoms or representative residues. A structure may be incomplete: flexible regions, unresolved residues, alternate conformations or experimental limitations can create gaps. A coordinate file is not necessarily a complete representation of the protein in solution.

### 2. Parse FASTA with Biopython
```python
from Bio import SeqIO

for record in SeqIO.parse("proteins.fasta", "fasta"):
    print(record.id, len(record.seq), record.seq[:20])
```

The parser returns sequence records with identifiers, descriptions and sequence data. Validate the identifiers and alphabet for your analysis rather than assuming every FASTA file follows the same header convention.

### 3. Parse a structure
Biopython's PDB parser can read a PDB-format file. Iterate over models, chains, residues and atoms. Be aware that structures may contain multiple models (for example, NMR ensembles), hetero-residues, alternate atom locations and missing coordinates. Select a model and chain deliberately and record that selection.

### 4. Worked structural summary
For a selected chain, count standard amino-acid residues and identify residues with CA atoms. The number of CA coordinates may be smaller than the expected sequence length because unresolved residues may be absent. Do not silently treat a missing coordinate as a deletion in the biological sequence.

### 5. Guided lab
1. Download a small structure with a known PDB identifier from the RCSB PDB.
2. Record its accession, release date, experimental method and resolution where applicable.
3. Parse the structure using Biopython.
4. List model IDs, chain IDs and residue counts.
5. Identify missing residues or chain breaks using metadata where available.
6. Compare the chain sequence extracted from coordinates with the deposited polymer sequence.
7. Save the exact code, file checksum and package version.

### 6. Independent practice
Choose one non-clinical teaching protein and produce a short structural data dossier. Include accession, organism, chain, sequence length, coordinate coverage, experimental/prediction status and caveats. Compare one structural observation with a sequence-based hypothesis, but do not claim function from a visual impression alone.

### 7. Knowledge check
1. What is a FASTA record?  
   **Answer:** A sequence entry with a header and sequence text.
2. What is a chain in a protein structure file?  
   **Answer:** A polymer chain represented by residues and atoms within a model.
3. Why can coordinate-derived sequence be shorter than the deposited sequence?  
   **Answer:** Some residues may be unresolved or absent from the coordinate model.
4. What does experimental resolution describe?  
   **Answer:** A measure of the detail of an experimental structure determination; lower Å values generally indicate finer resolution for crystallographic structures.
5. Is a structure prediction equivalent to an experimentally solved structure?  
   **Answer:** No. They have different evidence, uncertainty and validation characteristics.

### 8. Mastery evidence
Submit code, accession and file checksum, parser output, chain/residue summary, sequence comparison and a limitations note. Cite the data source and do not redistribute files without checking their terms.

### 9. References
- Biopython Tutorial and Cookbook: https://biopython.org/DIST/docs/tutorial/Tutorial.html — free documentation.
- RCSB Protein Data Bank: https://www.rcsb.org/ — public structural data; check each entry's data and attribution terms.
- wwPDB documentation: https://www.wwpdb.org/documentation — free data-format and validation guidance.
- PDBx/mmCIF resources: https://mmcif.wwpdb.org/ — free format documentation.
- Biopython PDB module: https://biopython.org/docs/latest/api/Bio.PDB.html — free API documentation.

## Day 7: Machine learning for structural biology — datasets, evaluation and uncertainty

**Study time:** 120–150 minutes  
**Prerequisites:** Python, basic machine learning, sequence/structure data, train/test splits and classification/regression metrics.  
**Tools:** Python, scikit-learn or PyTorch, a small public non-sensitive dataset and a notebook environment.

### Learning outcomes
1. Define a structural-biology prediction task with a measurable target.
2. Identify data leakage risks caused by related sequences or structures across splits.
3. Build a simple baseline before a more complex model.
4. Evaluate predictions with metrics appropriate to the task.
5. Report uncertainty and avoid interpreting a model score as biological proof.

### 1. Define the prediction task
Machine learning in structural biology may predict properties such as secondary structure, residue contacts, binding affinity proxies or structural similarity. These tasks have different labels, loss functions and evaluation protocols. Define the unit of prediction (residue, sequence, protein pair or structure) and the target before selecting a model.

A common failure is data leakage: highly similar proteins or homologous structures appear in both training and test sets. The model may memorize family-specific patterns and appear to generalize better than it does to genuinely novel proteins.

### 2. Worked evaluation example
For a binary residue-level classification task, suppose the model produces:
- true positives = 80;
- false positives = 20;
- false negatives = 40;
- true negatives = 860.

Precision = 80/(80+20)=0.80. Recall = 80/(80+40)=0.667. Accuracy = (80+860)/1000=0.94. High accuracy is partly driven by the large negative class; precision and recall reveal the minority-class behaviour. Report class balance and the confusion matrix rather than accuracy alone.

### 3. Baseline and split strategy
Start with a simple baseline such as majority class or a sequence-derived feature model. Split by protein or sequence cluster rather than randomly splitting individual residues from the same protein across train and test. If the task is to generalize to new protein families, use a family-aware or identity-threshold split and explain the threshold.

### 4. Guided lab
1. Select a small public dataset with a documented target and licence.
2. Inspect class balance, missing values and duplicate records.
3. Group highly similar sequences or structures before splitting.
4. Train a baseline.
5. Train a small model using the same split.
6. Report precision, recall, F1, ROC-AUC or PR-AUC as appropriate.
7. Compare results across at least three random seeds or a defined cross-validation design.
8. Inspect errors and report whether the split tests the intended form of generalization.

### 5. Independent practice
Prepare an ML evaluation dossier containing the biological question, data provenance, target definition, split strategy, baseline, model, hyperparameters, metrics, confidence/uncertainty discussion and failure cases. Include a statement explaining why the model cannot establish a clinical or mechanistic conclusion on its own.

### 6. Knowledge check
1. What is data leakage?  
   **Answer:** Information from the evaluation set or related entities improperly influences training or model selection.
2. Why split by sequence family in some tasks?  
   **Answer:** To test generalization beyond close homologues rather than memorization of related proteins.
3. Why can accuracy be misleading on imbalanced data?  
   **Answer:** A model can perform well on the majority class while failing to identify the minority class.
4. What does a baseline provide?  
   **Answer:** A simple reference performance against which model complexity must justify itself.
5. Does high predictive performance prove a biological mechanism?  
   **Answer:** No. It supports a prediction under a particular dataset and evaluation design; mechanism needs independent evidence.

### 7. Mastery evidence
Submit dataset provenance, split code, baseline, model training code, metrics, error analysis and a limitations section. A reviewer must be able to reproduce the split and scores.

### 8. References
- scikit-learn model evaluation: https://scikit-learn.org/stable/modules/model_evaluation.html — free documentation.
- PDB data resources: https://www.rcsb.org/ — public structural data; terms vary by entry.
- AlphaFold Protein Structure Database: https://alphafold.ebi.ac.uk/ — public predicted structures; review database terms and confidence fields.
- Jumper et al., *Highly accurate protein structure prediction with AlphaFold*: https://doi.org/10.1038/s41586-021-03819-2 — open-access research article.
- Data leakage guidance, scikit-learn: https://scikit-learn.org/stable/common_pitfalls.html — free documentation.

## Day 8: GxP concepts, data integrity, privacy and research governance

**Study time:** 100–130 minutes  
**Prerequisites:** Bioinformatics workflow provenance, file permissions, metadata and basic research ethics.  
**Tools:** Local synthetic sample records, a spreadsheet or database and a workflow log. No real patient data is required or permitted for this exercise.

### Learning outcomes
1. Explain the purpose of good practice frameworks such as GCP, GLP and GMP at a high level.
2. Apply ALCOA+ data-integrity concepts to computational records.
3. Identify personal and sensitive genomic data risks.
4. Design role-based access, audit trails and retention rules for a teaching workflow.
5. Distinguish research-use software from validated systems used in regulated environments.

### 1. GxP is context-dependent
GxP is a family of good-practice frameworks, not one universal checklist. Good Clinical Practice concerns clinical trials; Good Laboratory Practice concerns non-clinical laboratory studies; Good Manufacturing Practice concerns manufacturing quality. Applicable regulations and guidance depend on jurisdiction, study type, product and organization.

A classroom pipeline is not automatically validated for regulated use because it runs reproducibly. Validation requires documented intended use, risk assessment, controlled change, qualification, traceability, review and organization-specific procedures.

### 2. ALCOA+ data integrity
Data should be attributable, legible, contemporaneous, original and accurate, with additional expectations often summarized as complete, consistent, enduring and available. For computational work, this means recording who performed an action, when it occurred, what source data and software versions were used, what transformations were applied and whether records were altered.

A checksum can detect a changed file but cannot prove that the file was correct or legitimately collected.

### 3. Genomic privacy
Genomic data can be identifying even after names are removed because sequence information may be linked with relatives, public databases or other metadata. Data minimization, purpose limitation, access control, encryption, retention limits and documented consent/governance are essential. Do not upload identifiable genomic files to public notebooks or AI services without explicit institutional authorization and appropriate safeguards.

### 4. Worked example: provenance record
A pipeline record might contain:
- study/sample pseudonym;
- source dataset and authorization reference;
- file checksum;
- collection/processing timestamp;
- workflow commit and container digest;
- parameter file checksum;
- operator identity;
- output checksum and review status.

The sample pseudonym is not automatically anonymous. Keep any re-identification key separate with restricted access.

### 5. Guided lab
Use synthetic sample IDs and dummy FASTQ files:
1. Create a manifest with unique pseudonyms and file checksums.
2. Define learner, analyst and reviewer roles.
3. Record an immutable run log with tool version and parameters.
4. Add an audit entry for a corrected metadata field rather than silently overwriting it.
5. Define a retention schedule and a deletion procedure for the teaching data.
6. Review what information would be exposed if the manifest were published publicly.

### 6. Independent practice
Write a one-page governance plan for a hypothetical research workflow. Include data classification, lawful basis/consent assumptions, access roles, encryption, audit trail, retention, incident reporting, sharing and deletion. State that legal and institutional review must confirm requirements before real human data is used.

### 7. Knowledge check
1. Does pseudonymization guarantee genomic anonymity?  
   **Answer:** No. Genomic information may remain linkable to individuals and relatives.
2. What does attributable mean in ALCOA?  
   **Answer:** It is possible to identify who performed or recorded an action.
3. Does a checksum prove data accuracy?  
   **Answer:** No. It detects changes relative to a known checksum.
4. Is a student pipeline automatically GxP validated?  
   **Answer:** No. Validation depends on intended use, applicable rules and documented controls.
5. Why separate the re-identification key?  
   **Answer:** To reduce exposure and restrict access to the information that links pseudonyms to individuals.

### 8. Mastery evidence
Submit the synthetic manifest, role matrix, audit-log example, retention plan and governance note. Do not include real personal or genomic data.

### 9. References
- FDA, 21 CFR Part 11 overview: https://www.fda.gov/regulatory-information/search-fda-guidance-documents/part-11-electronic-records-electronic-signatures-scope-and-application — official US guidance; applicability depends on context.
- ICH E6(R3) Good Clinical Practice: https://www.ich.org/page/efficacy-guidelines — official international guideline; consult current adopted version.
- OECD Principles of Good Laboratory Practice: https://www.oecd.org/chemicalsafety/testing/good-laboratory-practiceglp.htm — free guidance.
- GDPR text: https://eur-lex.europa.eu/eli/reg/2016/679/oj — official EU regulation; jurisdictional applicability requires legal review.
- GA4GH data privacy and security resources: https://www.ga4gh.org/ — open standards and guidance.

## Day 9: Parquet, metadata and scientific data engineering

**Study time:** 110–140 minutes  
**Prerequisites:** Python, tabular data, CSV, SQL basics, data provenance and workflow execution.  
**Tools:** Python, pandas or PyArrow, Parquet files and a local file system. Cloud storage is optional.

### Learning outcomes
1. Explain the difference between row-oriented CSV and columnar Parquet storage.
2. Describe schema, data types, compression and metadata in scientific datasets.
3. Read and write Parquet with PyArrow or pandas.
4. Validate schema and data quality before downstream analysis.
5. Design partitioning and file-size choices that avoid small-file and skew problems.

### 1. Why columnar formats?
CSV is human-readable and convenient for simple interchange, but it stores values as text and has weak type metadata. Parquet is a columnar binary format designed for efficient analytical workloads. It stores schema and supports compression and column-level reads, so queries that use only a few columns may avoid reading the entire dataset.

Parquet does not automatically make every workload faster. Small files, poor partitioning, schema drift and expensive metadata operations can make a dataset difficult to query.

### 2. Worked comparison
Suppose a table has columns sample_id, gene_id, count, condition and batch. A report needs only gene_id and count. A columnar reader can often read those columns without loading every field. CSV readers typically parse the row text and may need to process all fields depending on the implementation.

The key distinction is physical layout and typed metadata, not a guarantee that every Parquet query is faster.

### 3. Guided implementation
```python
import pandas as pd

frame = pd.DataFrame({
    "sample_id": ["S01", "S02", "S03"],
    "gene_id": ["G1", "G1", "G2"],
    "count": [120, 98, 45],
    "condition": ["control", "treated", "control"],
})
frame.to_parquet("counts.parquet", index=False)

loaded = pd.read_parquet("counts.parquet", columns=["gene_id", "count"])
print(loaded)
```

Install an appropriate Parquet engine such as PyArrow or fastparquet. Record the library version and preserve the schema. The example is synthetic and deliberately small.

### 4. Data quality and schema
Before writing:
- validate required columns;
- reject null sample identifiers;
- validate count types and non-negative values;
- define categorical values;
- check uniqueness constraints where required;
- record dataset version and source checksums.

When reading datasets from different batches, schema evolution must be explicit. Do not silently coerce incompatible fields without documenting the transformation.

### 5. Guided lab
1. Generate a synthetic count table with at least 10,000 rows.
2. Write CSV and Parquet copies.
3. Compare file size and read time under the same environment.
4. Read only two columns from Parquet and compare memory use if measurable.
5. Partition by a useful field such as study or batch, then test a filtered query.
6. Create a schema validation script that rejects invalid count values and missing sample IDs.

### 6. Independent practice
Prepare a reproducible data package containing Parquet output, schema description, input checksum, transformation code, package versions, row count and data dictionary. Compare one unpartitioned and one partitioned layout. Explain why excessive partitioning can create many tiny files and degrade performance.

### 7. Knowledge check
1. What is the main physical-layout difference between Parquet and CSV?  
   **Answer:** Parquet is columnar and typed; CSV is a text-based row representation.
2. Why can Parquet read fewer columns efficiently?  
   **Answer:** Columnar storage allows readers to skip unrelated column chunks.
3. Does Parquet guarantee faster reads for every dataset?  
   **Answer:** No. File size, layout, query, storage and implementation matter.
4. Why validate a schema?  
   **Answer:** To prevent silent type and structure changes from corrupting downstream analysis.
5. What is a small-file problem?  
   **Answer:** Many tiny files can create metadata and scheduling overhead that reduces analytical efficiency.

### 8. Mastery evidence
Submit code, schema, synthetic dataset, CSV/Parquet comparison, validation tests and a reproducibility manifest. State machine and package versions.

### 9. References
- Apache Parquet documentation: https://parquet.apache.org/docs/ — free format documentation.
- Apache Arrow / PyArrow documentation: https://arrow.apache.org/docs/python/ — free API documentation.
- pandas IO documentation: https://pandas.pydata.org/docs/user_guide/io.html — free documentation.
- Apache Parquet format specification: https://github.com/apache/parquet-format — open-source specification; inspect licence.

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