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
- RNA-Seq course materials, Harvard Chan Bioinformatics Core: https://hbctraining.github.io/ — free training material; check each module's current status.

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
- GA4GH standards: https://www.ga4gh.org/product/ — open standards and specifications; review individual terms.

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