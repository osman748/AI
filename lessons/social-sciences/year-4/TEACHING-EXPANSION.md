# Social Sciences — Year 4: Causal Inference, Policy Evaluation and Comparative Research
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 4.  
**Status:** Nova-authored instructional draft; not an accredited social-science degree or substitute for institutional ethics review.  
**Expected workload:** 90–120 minutes per day, including quantitative analysis, source evaluation and independent writing.  
**Prerequisites:** Year 3 social theory, research design, statistics, measurement, qualitative methods and academic writing.

## Research ethics and inference standards

Every study must define its target population, unit of analysis, time period, estimand and data provenance. Distinguish descriptive, predictive and causal claims; association from intervention effects; statistical significance from practical importance; and outputs from outcomes or impacts. Human-participant or sensitive-data research requires appropriate ethics review, informed consent, secure handling and local legal compliance. Use public or synthetic data unless approval and secure facilities are in place.

## Daily teaching sequence

## Day 01: Causal questions, counterfactuals and identification

**Learning outcomes:** Distinguish descriptive, predictive and causal questions; define treatment, outcome, unit and estimand.

**Core study:** Causal inference asks what would have happened to the same unit under an alternative condition. The fundamental problem is that both potential outcomes cannot be observed for the same unit at the same time. Identification requires assumptions such as exchangeability, positivity and consistency. A causal diagram makes assumptions and confounding pathways explicit; statistical adjustment cannot repair every design flaw.

**Worked example:** A study of a job-training programme must define whether the estimand is an average treatment effect for all eligible people or only participants.

**Guided practice:** Draw a directed acyclic graph for training, prior education, employment and earnings; identify confounders and mediators.

**Independent work:** Write a one-page analysis plan with target population, treatment, outcome, time horizon and identifying assumptions.

**Check:** Why does an observed difference between participants and non-participants not automatically estimate a treatment effect?

**Self-check answer:** Participation may be associated with prior motivation, resources or eligibility; observed groups may differ in potential outcomes even without the programme.

**Study references:** Hernán and Robins, Causal Inference: What If: https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/; DAGitty: https://www.dagitty.net/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — counterfactual reasoning:** Define a treatment, outcome, unit and time horizon for a policy question. Draw a causal diagram and explain the unobserved counterfactual that prevents direct comparison of treated and untreated outcomes. Compare selection bias with a genuine treatment effect and state which assumptions make the proposed estimate credible. **Validation:** A before/after difference is not automatically causal; define the target population and explain what evidence would challenge the identification strategy.

**Evidence and critique:** Submit the causal diagram, target estimand and identification assumptions. Explain the unobserved counterfactual and one plausible threat.

**Identification check:** State the estimand and the assumptions needed to identify it from observed data. Explain which variables are pre-treatment confounders and why a post-treatment variable should not be added automatically.

**Further inquiry:** Identify one alternative identification strategy and explain which assumption it would replace or add.

**Reporting note:** Label the estimand and target population in the first paragraph of any result summary.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 02: Regression, confounding and model specification

**Learning outcomes:** Interpret linear regression; distinguish confounding from mediation; evaluate functional form and omitted-variable bias.

**Core study:** Regression estimates conditional associations under a specified model. A coefficient is interpreted relative to units, reference categories and included covariates. Omitted variables, measurement error, selection and functional-form errors can bias estimates. Conditioning on colliders can create spurious associations. Statistical significance does not establish causal identification or practical importance.

**Worked example:** A coefficient of 2.5 in a model of monthly earnings in GHS per additional year of schooling is a conditional association; its causal interpretation needs further assumptions.

**Guided practice:** Interpret a regression table and translate a coefficient into units and uncertainty.

**Independent work:** Compare models with and without a plausible confounder; explain why coefficient movement alone does not prove successful adjustment.

**Check:** Why can adding more control variables make a causal estimate worse?

**Self-check answer:** Some controls may be mediators, colliders or measured with error; adjustment must follow a defensible causal model, not a rule to include every available variable.

**Study references:** OpenIntro Statistics: https://www.openintro.org/book/os/; UCLA Statistical Methods and Data Analytics: https://stats.oarc.ucla.edu/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — regression specification:** Use a small synthetic dataset to compare a bivariate regression with a model that includes a plausible confounder. Interpret the coefficient change, standard error and residual pattern, then explain why adding variables can introduce post-treatment or collider bias. **Validation:** State the unit of analysis, functional form and uncertainty estimator; a statistically significant coefficient is not proof of a causal mechanism.

**Evidence and critique:** Submit both model specifications, coefficient comparison and residual check. Explain the risk of omitted-variable and post-treatment bias.

**Specification check:** Compare the coefficient interpretation across models and explain whether the functional form is justified. Report robust or clustered uncertainty only when the sampling and dependence structure support it.

**Further inquiry:** Re-estimate with a defensible alternative specification and explain whether the substantive conclusion changes.

**Reporting note:** Include the unit of analysis and uncertainty estimate beside every coefficient.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 03: Randomised experiments and field-trial design

**Learning outcomes:** Explain random assignment, allocation concealment and intention-to-treat; assess compliance, attrition and spillovers.

**Core study:** Randomisation can balance measured and unmeasured baseline causes in expectation, but finite samples can still differ. Intention-to-treat estimates the effect of assignment; treatment-on-treated requires additional assumptions. Attrition, non-compliance, contamination, spillovers and outcome switching threaten validity. Ethical review and informed consent are required for human-participant research.

**Worked example:** A school programme randomly assigns schools rather than pupils; clustering must be reflected in design and standard errors.

**Guided practice:** Calculate an intention-to-treat difference from a supplied trial table and state the unit of assignment.

**Independent work:** Prepare a field-trial protocol with eligibility, randomisation, primary outcome, power rationale, attrition plan and ethics safeguards.

**Check:** Does random assignment guarantee that every baseline characteristic is identical across groups?

**Self-check answer:** No. It balances factors in expectation; chance imbalance remains possible, especially in small samples or clustered designs.

**Study references:** J-PAL evaluation resources: https://www.povertyactionlab.org/research-resources; CONSORT: https://www.consort-statement.org/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — randomised trial:** Design a hypothetical low-risk evaluation with a clear assignment unit, treatment, comparison group and pre-specified outcome. Explain randomisation, allocation concealment, attrition and intention-to-treat analysis. Use a simple difference in means to estimate the assignment effect. **Validation:** Randomisation supports internal validity only when implementation and follow-up are credible; consider spillovers, non-compliance, ethics and external validity.

**Evidence and critique:** Submit the trial protocol, randomisation plan and intention-to-treat calculation. Include attrition, spillover and ethics considerations.

**Trial-quality check:** Explain how assignment was generated and concealed, whether treatment was delivered as planned and how attrition was handled. Do not confuse random assignment with random sampling from the wider population.

**Further inquiry:** Identify one implementation failure that would make the intention-to-treat estimate difficult to interpret.

**Reporting note:** Report assignment, attrition and deviations from the pre-specified protocol.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 04: Quasi-experiments: difference-in-differences and event studies

**Learning outcomes:** Explain difference-in-differences; state parallel-trends assumptions; interpret event-study coefficients cautiously.

**Core study:** Difference-in-differences compares changes in treated and comparison groups. Its causal interpretation requires a credible counterfactual trend, no differential concurrent shocks, stable composition and appropriate treatment timing assumptions. Event studies visualise pre/post patterns but low power can make pre-trend tests uninformative. Staggered adoption requires estimators that handle heterogeneous effects.

**Worked example:** If treatment group outcomes rise from 50 to 60 and comparison outcomes from 48 to 53, the difference-in-differences estimate is (60−50)−(53−48)=5 units.

**Guided practice:** Calculate a two-period estimate and identify what the parallel-trends assumption means substantively.

**Independent work:** Design falsification and sensitivity checks for a policy evaluation using public regional data.

**Check:** Does a non-significant pre-trend test prove parallel trends?

**Self-check answer:** No. The test may have low power; design knowledge, graphical patterns, alternative comparison groups and sensitivity analysis are also needed.

**Study references:** World Bank impact evaluation resources: https://www.worldbank.org/en/topic/impactevaluation; Callaway and Sant'Anna resources: https://bcallaway11.github.io/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — difference-in-differences:** Construct a two-group, two-period table and calculate the difference-in-differences estimate. Plot pre-treatment trends and explain the parallel-trends assumption, anticipation and concurrent policy changes. Discuss why more time periods and event-study plots can reveal, but cannot automatically eliminate, threats. **Validation:** State the treatment timing and comparison group; do not claim parallel trends merely because a pre-trend test is statistically insignificant.

**Evidence and critique:** Submit the two-period table, DiD calculation and pre-trend plot. State the parallel-trends assumption and one threat to it.

**Identification check:** Explain why treated and comparison groups would have followed parallel trends without the policy. A short pre-period or non-significant test cannot establish this counterfactual assumption.

**Further inquiry:** Compare a second comparison group and explain whether it makes the parallel-trends assumption more plausible.

**Reporting note:** Display the pre-period evidence and identify the comparison group explicitly.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 05: Instrumental variables, regression discontinuity and natural experiments

**Learning outcomes:** Explain instrument relevance and exclusion; analyse regression-discontinuity continuity assumptions; identify local estimands.

**Core study:** An instrumental variable changes treatment but affects the outcome only through treatment under the exclusion restriction, alongside relevance and independence assumptions. Regression discontinuity uses a threshold assignment rule; causal interpretation requires continuity of potential outcomes and no precise manipulation. These designs often identify local effects, not universal population effects.

**Worked example:** A scholarship cutoff score may support a regression-discontinuity design if applicants cannot precisely manipulate scores and other determinants vary smoothly at the threshold.

**Guided practice:** Evaluate a proposed instrument using relevance, exclusion and independence questions.

**Independent work:** Assess a scholarship-threshold design for sorting, bandwidth choice, covariate continuity and local interpretation.

**Check:** Why does an instrument that predicts treatment not automatically identify a causal effect?

**Self-check answer:** It may directly affect the outcome or share causes with the outcome; exclusion and independence are substantive assumptions, not statistical facts.

**Study references:** Causal Inference: What If: https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/; World Bank impact evaluation resources: https://www.worldbank.org/en/topic/impactevaluation. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — instruments and discontinuities:** Compare an instrumental-variable design with a regression-discontinuity design. For an instrument, explain relevance, exclusion and independence; for a cutoff design, assess manipulation and continuity near the threshold. Use a hypothetical example to identify the local population to which the estimate applies. **Validation:** A strong first stage does not prove exclusion, and a visible cutoff pattern does not prove the assignment rule was unmanipulated.

**Evidence and critique:** Submit the IV/RD comparison and assumption checklist. Identify the local population and the evidence needed to support identification.

**Identification check:** State the exclusion restriction or continuity assumption in substantive terms. Identify the institutional process that could violate it and explain how sensitivity analysis would be reported.

**Further inquiry:** Identify an observable implication of the exclusion or continuity assumption and a limitation of that diagnostic.

**Reporting note:** State the local nature of the estimate and the assumptions behind it.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 06: Survey sampling, weighting and measurement error

**Learning outcomes:** Distinguish probability and non-probability samples; calculate basic weights; assess nonresponse and measurement error.

**Core study:** Survey inference depends on the target population, sampling frame, selection probabilities, response patterns and measurement quality. Design weights reflect unequal selection; nonresponse and calibration adjustments add assumptions. A large convenience sample can remain biased. Question wording, translation, mode and interviewer effects influence responses.

**Worked example:** If a stratum has 1,000 population members and 100 sampled, its base design weight is 10 before nonresponse or calibration adjustments.

**Guided practice:** Calculate stratum weights and a weighted mean from a supplied table.

**Independent work:** Review a questionnaire for leading wording, recall period, sensitive questions, translation and accessibility.

**Check:** Does increasing a convenience sample from 500 to 50,000 remove selection bias?

**Self-check answer:** No. Larger samples reduce random error but do not correct systematic selection or measurement bias.

**Study references:** UN Statistics survey guidance: https://unstats.un.org/; World Bank LSMS: https://www.worldbank.org/en/programs/lsms. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — survey inference:** Draw a sampling frame and compare simple random sampling with stratified sampling. Calculate a weighted estimate from a small synthetic sample and explain how non-response and coverage error can bias results. **Validation:** State the target population, field dates, response rate, weighting variables and design effect; a large unweighted sample can still be unrepresentative.

**Evidence and critique:** Submit the sampling design, weighted estimate and non-response note. State the population coverage and design limitations.

**Sampling check:** Distinguish sampling error from coverage, non-response and measurement error. Weighting corrects only the imbalances addressed by its model and cannot repair every missing group.

**Further inquiry:** Identify a population missing from the frame and explain how its exclusion changes the target of inference.

**Reporting note:** Report the sampling frame, weights and field dates with the estimate.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 07: Qualitative research, ethnography and interpretive validity

**Learning outcomes:** Compare interviews, observation and document analysis; explain sampling, reflexivity and triangulation.

**Core study:** Qualitative research examines meaning, practice and process in context. Purposive sampling selects information-rich cases; saturation is a reasoned judgement, not a universal numerical rule. Reflexivity documents how researcher position shapes access and interpretation. Triangulation can reveal convergence and disagreement; it does not mechanically guarantee truth. Consent and confidentiality require context-sensitive planning.

**Worked example:** An ethnography of a market association combines observation, interviews and meeting records; the researcher documents access, role and changing relationships.

**Guided practice:** Develop an interview guide with open questions and non-leading probes.

**Independent work:** Create a reflexive memo and coding framework for a short anonymised transcript.

**Check:** Why is researcher reflexivity part of methodological rigour rather than a personal aside?

**Self-check answer:** It makes the researcher's influence, assumptions and relationship to participants visible so readers can evaluate how interpretations were produced.

**Study references:** SAGE Research Methods open resources: https://methods.sagepub.com/; UK Data Service qualitative resources: https://ukdataservice.ac.uk/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — ethnographic validity:** Develop a field-note template that separates observed actions, participant accounts and researcher interpretation. Compare a short interview excerpt with an observation record and identify how researcher position and access shape the evidence. **Ethics boundary:** Use fictional or published excerpts; real recruitment and fieldwork require appropriate ethics approval and informed consent.

**Evidence and critique:** Submit the observation/interview template and reflexivity note. Do not present fictional excerpts as real fieldwork.

**Reflexivity check:** Record the researcher's role, access conditions and how notes were produced. Protect identities and avoid presenting interpretation as a participant's direct statement.

**Further inquiry:** Explain how a different researcher relationship could change the interview or observation record.

**Reporting note:** Separate participant words, field observation and researcher interpretation.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 08: Mixed methods and integration

**Learning outcomes:** Distinguish convergent, explanatory sequential and exploratory sequential designs; plan how qualitative and quantitative evidence will be integrated.

**Core study:** Mixed-methods research deliberately combines forms of evidence to answer a question neither can address alone. Integration can occur in sampling, data collection, analysis or interpretation. Merely placing a survey and interviews in one report does not create a coherent mixed-methods design. Divergent findings should be explained, not hidden.

**Worked example:** A survey finds low trust in a service; follow-up interviews explore how access, language and prior experience shape the pattern.

**Guided practice:** Match a research question to a mixed-methods design and identify the integration point.

**Independent work:** Build a joint display linking quantitative patterns to qualitative themes and discrepant cases.

**Check:** Why should contradictory qualitative and quantitative findings not simply be averaged?

**Self-check answer:** They may measure different constructs or reveal heterogeneity; integration requires interpretation of the disagreement and the assumptions behind each method.

**Study references:** NIH Best Practices for Mixed Methods Research: https://obssr.od.nih.gov/training/mixed-methods-research; UK Data Service. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — mixed-method integration:** Build a joint display that aligns a quantitative pattern with qualitative themes. Identify convergence, complementarity and contradiction, then explain how a follow-up sample or interview question could investigate a discrepancy. **Validation:** Integration is more than placing two result summaries side by side; explain how each method changes the interpretation of the other.

**Evidence and critique:** Submit the joint display and explain one convergence and one contradiction between methods.

**Integration check:** Explain why the methods are complementary and how contradictory findings change the research question. A joint display should preserve each method's distinct evidence standard.

**Further inquiry:** Identify a discrepancy that should lead to revising the research question rather than selecting only the preferred result.

**Reporting note:** Explain how each method changes the interpretation of the other.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 09: Measurement, construct validity and scale development

**Learning outcomes:** Operationalise latent constructs; distinguish reliability from validity; assess invariance and response bias.

**Core study:** Constructs such as trust, wellbeing or political efficacy are not directly observed. Measurement uses indicators and scales. Reliability concerns consistency; validity concerns whether the instrument supports the intended interpretation. Factor structure, criterion evidence, content coverage and measurement invariance matter. A reliable scale can measure the wrong construct consistently.

**Worked example:** A five-item trust scale may have high internal consistency but omit trust in local authorities or informal institutions.

**Guided practice:** Critique a scale for content coverage, response options and cultural/linguistic validity.

**Independent work:** Design a cognitive-interview plan to test how respondents interpret survey questions across languages and groups.

**Check:** Does a high Cronbach's alpha prove that a scale is valid?

**Self-check answer:** No. It may reflect redundant items; validity requires evidence that the measure represents the intended construct and works across relevant groups.

**Study references:** COSMIN methodology: https://www.cosmin.nl/; OpenIntro Statistics. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — construct validity:** Define an abstract concept such as trust, political participation or wellbeing and propose indicators. Compare face, content, convergent, discriminant and criterion validity, then identify measurement invariance issues across groups. **Validation:** Reliability is not validity; a consistent measure may systematically capture the wrong construct.

**Evidence and critique:** Submit the construct/indicator table and validity argument. Explain why reliability alone is insufficient.

**Measurement check:** Explain whether the indicator captures the intended construct across groups and time. Check for response-style, translation and measurement-invariance problems.

**Further inquiry:** Test whether the indicator has the same meaning across two groups and identify the evidence needed for invariance.

**Reporting note:** State the indicator definition and its cross-group limitations.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 10: Social stratification, inequality and intersectionality

**Learning outcomes:** Compare income, wealth and multidimensional inequality; explain intersectionality and limits of aggregate indicators.

**Core study:** Inequality can concern income, wealth, education, health, political voice and exposure to risk. Gini coefficients summarise distribution but do not reveal every dimension or subgroup. Intersectionality examines how social positions and institutions interact; it should not be reduced to adding demographic categories. Measurement choices determine which inequalities become visible.

**Worked example:** Two regions can have the same Gini coefficient but different poverty rates, wealth concentration and access to services.

**Guided practice:** Interpret Lorenz curves and compare inequality measures with poverty and subgroup indicators.

**Independent work:** Write a multidimensional inequality brief using public data and identify groups hidden by national averages.

**Check:** Can a single inequality statistic describe fairness across all dimensions?

**Self-check answer:** No. It summarises one distribution under specific definitions and misses other resources, capabilities, power and group differences.

**Study references:** World Inequality Database: https://wid.world/; World Bank Poverty and Inequality Platform: https://pip.worldbank.org/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — intersectional analysis:** Compare a group-level inequality table across two intersecting dimensions, such as gender and income or disability and location. Explain why a single average can hide within-group variation and how small cell sizes create disclosure risk. **Validation:** Avoid treating identity categories as fixed or exhaustive; define how categories were measured and whose experiences may be excluded.

**Evidence and critique:** Submit the intersectional table and disclosure-risk note. Explain the limitations of category definitions and small cells.

**Equity check:** Define the categories with participants' context in mind and avoid treating them as natural or exhaustive. Suppress small cells where disclosure could identify individuals.

**Further inquiry:** Explain how a different category definition could alter the observed intersectional pattern.

**Reporting note:** Protect identities where small-cell combinations could reveal a person.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 11: Migration, urbanisation and population change

**Learning outcomes:** Interpret demographic transition, migration selectivity and urban systems; distinguish stocks, flows and rates.

**Core study:** Population change reflects fertility, mortality and migration. Migration is selective by age, education, resources and networks; observed migrant outcomes cannot be generalised to all residents. Urbanisation includes spatial expansion, labour-market change and service demands. Rates require correct denominators and time periods; administrative boundaries can distort comparisons.

**Worked example:** A city's population rises 10% while its boundary expands; distinguish demographic growth from reclassification and annexation.

**Guided practice:** Calculate a crude migration rate from supplied flows and population at risk.

**Independent work:** Analyse an urban service-planning case using population projections, uncertainty and spatial inequality.

**Check:** Why can a population count increase without equivalent natural population growth?

**Self-check answer:** Migration and boundary changes can raise counts; births and deaths are only part of population change.

**Study references:** UN DESA World Population Prospects: https://population.un.org/wpp/; World Bank Data. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — migration and urban change:** Interpret a migration-flow table with origin, destination, time period and population denominator. Distinguish net migration from gross flows and explain how housing, labour markets and services may respond differently across neighbourhoods. **Validation:** Do not infer individual motives from aggregate flows or assume that correlation between migration and local change establishes causation.

**Evidence and critique:** Submit the migration-flow calculation and neighbourhood analysis. State the denominator and avoid ecological inference.

**Inference check:** Use a clear population denominator and time window. Aggregate movement patterns cannot establish an individual's motive or the causal effect of migration.

**Further inquiry:** Identify one additional denominator or contextual variable needed to interpret the migration flow responsibly.

**Reporting note:** Keep aggregate patterns separate from claims about individuals.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 12: Political economy, institutions and development

**Learning outcomes:** Analyse institutions, incentives and power in development; distinguish growth, structural transformation and human development.

**Core study:** Political economy studies how institutions and power shape production, distribution and policy. GDP growth is not equivalent to inclusive development. Structural transformation changes sectoral composition and productivity; human development considers health, education and capabilities. Institutional explanations must avoid treating broad labels as causal mechanisms without evidence.

**Worked example:** A commodity-exporting economy may grow during a price boom while remaining vulnerable to volatility and limited employment diversification.

**Guided practice:** Map actors, incentives, rents and accountability in a public procurement or resource-governance case.

**Independent work:** Compare growth and human-development indicators for two countries and discuss measurement and historical context.

**Check:** Does GDP per capita measure the distribution of wellbeing?

**Self-check answer:** No. It is an average economic output measure and does not show inequality, unpaid work, health, rights or environmental costs.

**Study references:** UNDP Human Development Reports: https://hdr.undp.org/; World Bank Data. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — political economy:** Map the actors, resources, institutions and incentives involved in a development or labour-market policy. Compare who gains, who bears costs and which groups can influence implementation. **Validation:** Separate stated policy objectives from distributional outcomes and identify the evidence needed to test claims about capture or exclusion.

**Evidence and critique:** Submit the actor/incentive map and distributional analysis. Identify which claims are documented and which remain hypotheses.

**Political-economy check:** Identify the evidence supporting each actor's incentive and influence. A distributional hypothesis should not be presented as a verified account of intent.

**Further inquiry:** Identify a source that could challenge the assumed incentive or influence of one actor.

**Reporting note:** Attribute claims about interests and incentives to the supporting evidence.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 13: Public policy design, implementation and evaluation

**Learning outcomes:** Map the policy cycle; distinguish outputs, outcomes and impacts; analyse implementation gaps and unintended effects.

**Core study:** Policy design connects problem definition, instruments, implementation capacity, political incentives and evaluation. Outputs are services delivered; outcomes are changes in behaviour or conditions; impacts are longer-term effects attributable to intervention under a causal design. Implementation varies across frontline settings. Evaluation should consider distributional effects, cost, feasibility and unintended consequences.

**Worked example:** A training programme may deliver 1,000 course places (output) without improving employment (outcome); follow-up and comparison are required.

**Guided practice:** Construct a logic model with inputs, activities, outputs, outcomes and assumptions.

**Independent work:** Prepare a policy options matrix for a local public-service problem with equity, cost and implementation risks.

**Check:** Why is the number of services delivered not enough to demonstrate policy impact?

**Self-check answer:** Outputs record activity, not whether conditions changed or whether the policy caused that change.

**Study references:** OECD policy evaluation: https://www.oecd.org/gov/policy-evaluation/; World Bank impact evaluation. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — policy evaluation:** Build a theory of change linking inputs, activities, outputs, outcomes and long-term impacts. Choose indicators for each stage and identify a plausible comparison strategy, implementation risks and unintended consequences. **Validation:** An output count is not an outcome measure; explain how timing and context affect attribution.

**Evidence and critique:** Submit the theory of change, indicator table and evaluation strategy. Distinguish outputs from outcomes.

**Evaluation check:** Explain the causal link from activity to outcome and identify external factors that could affect the result. Report implementation fidelity and unintended effects.

**Further inquiry:** Propose a follow-up measure that tests whether the observed output led to a meaningful outcome.

**Reporting note:** Report outcomes and unintended consequences, not output counts alone.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 14: Governance, accountability and corruption research

**Learning outcomes:** Compare vertical, horizontal and social accountability; analyse corruption risks without assuming every irregularity has the same cause.

**Core study:** Governance concerns how authority is exercised and held accountable. Horizontal accountability includes oversight institutions; vertical accountability includes elections; social accountability includes citizen monitoring and public scrutiny. Corruption research must distinguish petty, grand, political and administrative forms and avoid unsupported accusations. Measurement relies on multiple indicators, not perception scores alone.

**Worked example:** A procurement red flag may indicate weak competition but does not prove bribery; audit trails and due process are required.

**Guided practice:** Map accountability relationships for a municipal procurement process.

**Independent work:** Design a transparent monitoring framework with public data, grievance channels and safeguards against retaliation.

**Check:** Why should a perception index not be treated as a direct count of corruption events?

**Self-check answer:** It measures perceptions under a specific survey design and may reflect visibility, trust and expectations rather than verified incidence.

**Study references:** Transparency International: https://www.transparency.org/; Open Contracting Partnership: https://www.open-contracting.org/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — governance and corruption research:** Analyse a public procurement or service-delivery case using documented process indicators, audit findings and institutional safeguards. Distinguish an allegation, a verified irregularity and a legal finding. **Ethics boundary:** Use public records and published cases; do not publish unverified allegations about identifiable individuals.

**Evidence and critique:** Submit the public-record analysis and evidence classification. Avoid unverified allegations about identifiable people.

**Integrity check:** Separate public documentation, audit findings, allegations and legal determinations. Use neutral language and cite the exact record.

**Further inquiry:** Identify a public record that could resolve an ambiguity without repeating an unverified allegation.

**Reporting note:** Use neutral language and link each conclusion to a verifiable record.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 15: Social movements, collective action and civil society

**Learning outcomes:** Compare resource mobilisation, political opportunity and framing; explain collective-action problems and civic organisation.

**Core study:** Collective action faces free-riding, coordination costs and unequal risks. Social movements mobilise resources, build identities and frame public claims. Political-opportunity approaches examine institutional openings and constraints; framing approaches analyse how problems and solutions are communicated. Digital platforms lower coordination costs but create surveillance, misinformation and unequal visibility.

**Worked example:** A community water campaign may combine neighbourhood associations, traditional authorities, civil-society groups and media; success depends on coalition structure and evidence as well as participation.

**Guided practice:** Compare a protest movement and policy-advocacy coalition using actors, resources, framing and opportunities.

**Independent work:** Analyse a documented Ghanaian or regional civic campaign using public records and scholarly sources; avoid treating media visibility as representativeness.

**Check:** Why can a large group with a shared interest still fail to organise?

**Self-check answer:** Members may free-ride, face coordination costs or unequal risks, lack resources or disagree about strategy and leadership.

**Study references:** OpenStax Introduction to Sociology 3e: https://openstax.org/books/introduction-sociology-3e/pages/21-introduction-to-social-movements-and-social-change; International IDEA: https://www.idea.int/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — collective action:** Compare mobilisation resources, framing, networks, political opportunity and repression in two social-movement cases. Identify how digital communication changes coordination without assuming that online visibility equals durable organisation. **Validation:** Explain whose participation is counted and how informal, local or risky forms of action may be missing from public data.

**Evidence and critique:** Submit the case comparison and participation-measure note. Explain the limits of public visibility as a proxy for mobilisation.

**Movement-analysis check:** Explain how case selection and participation measures affect the comparison. Do not equate social-media activity with membership, leadership or sustained collective action.

**Further inquiry:** Compare offline participation data with online visibility and explain how each misses different forms of action.

**Reporting note:** State what the participation measure does not capture.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 16: Computational social science and digital trace data

**Learning outcomes:** Assess digital trace data; explain platform selection bias, privacy and algorithmic mediation; distinguish prediction from explanation.

**Core study:** Digital trace data record platform-mediated activity, not society as a whole. Access is shaped by platform rules, algorithms, bots, language and user demographics. API changes and deletion affect reproducibility. Prediction can be accurate without identifying causal mechanisms. Privacy and terms of service constrain collection and publication.

**Worked example:** A social-media trend analysis may overrepresent urban, connected and politically vocal users; it cannot be treated as a national opinion poll.

**Guided practice:** Audit a hypothetical social-media dataset for coverage, bot activity, language and missingness.

**Independent work:** Design an ethical digital-trace study with data minimisation, consent/expectation analysis and a publication risk assessment.

**Check:** Why is a large social-media dataset not automatically representative of a population?

**Self-check answer:** Platform participation is selective and mediated by access, algorithms and user behaviour; sample size does not remove coverage bias.

**Study references:** Oxford Internet Institute: https://www.oii.ox.ac.uk/; Association of Internet Researchers ethics: https://aoir.org/ethics/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — digital trace data:** Define a platform population and construct a sampling strategy for public posts or network records. Discuss bots, deleted content, algorithmic ranking, platform access and demographic under-coverage. **Privacy boundary:** Use public, lawfully accessible or synthetic data; do not deanonymise users or collect sensitive personal information.

**Evidence and critique:** Submit the data-sampling plan and privacy assessment. State the platform coverage and re-identification safeguards.

**Privacy check:** Public accessibility does not remove privacy obligations. Minimise collection, avoid user-level profiling and explain how platform algorithms shape the available sample.

**Further inquiry:** Identify a privacy-preserving aggregation level that still answers the research question.

**Reporting note:** Describe the privacy risk and the chosen aggregation level.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 17: Statistics, uncertainty and transparent inference

**Learning outcomes:** Interpret confidence intervals, p-values and effect sizes; address multiple testing and researcher degrees of freedom.

**Core study:** A confidence interval describes long-run properties of a procedure under assumptions; it is not a probability statement about a fixed parameter in the frequentist framework. A p-value is the probability of data at least as extreme under a specified null model, not the probability the null is true. Effect sizes, uncertainty, model fit and design matter more than threshold-based significance.

**Worked example:** A 95% confidence interval for a mean difference of 2.0 with interval [0.3,3.7] indicates uncertainty under the sampling model; assess practical importance and assumptions.

**Guided practice:** Interpret a confidence interval and distinguish statistical from substantive significance.

**Independent work:** Prepare a transparent analysis plan specifying primary outcomes, exclusions, multiple-testing strategy and robustness checks.

**Check:** Does p<0.05 mean there is a 95% probability that the research hypothesis is true?

**Self-check answer:** No. It is a conditional probability under the null model and assumptions; it does not give the posterior probability that a hypothesis is true.

**Study references:** ASA Statement on P-values: https://www.amstat.org/asa/files/pdfs/P-ValueStatement.pdf; OpenIntro Statistics. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — uncertainty and inference:** Calculate a confidence interval for a sample estimate and compare it with a practical effect-size threshold. Explain multiple testing, model uncertainty and the difference between statistical and substantive significance. **Validation:** Report the estimator, sampling design and uncertainty method; a p-value is not the probability that a hypothesis is true.

**Evidence and critique:** Submit the interval calculation, effect-size comparison and uncertainty statement. Explain the difference between statistical and substantive significance.

**Inference check:** Distinguish a confidence interval from a prediction interval and a statistical threshold from a policy-relevant effect. Report all tested outcomes and model choices transparently.

**Further inquiry:** Explain how the result changes under a different reasonable confidence level or effect-size threshold.

**Reporting note:** Report uncertainty and practical significance together.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 18: Research ethics, privacy and community accountability

**Learning outcomes:** Apply informed consent, confidentiality, data minimisation and risk-benefit review; explain power and reciprocity in community research.

**Core study:** Ethical social research requires respect, beneficence, justice and accountability. Consent must be understandable and voluntary; confidentiality can be compromised by indirect identifiers. Data minimisation, access control, retention limits and secure publication reduce risk. Community-engaged research requires transparent governance, fair credit and feedback. Ethical review is not a one-time formality.

**Worked example:** A dataset without names may still identify a small village household through combinations of age, occupation and location.

**Guided practice:** Assess a fictional research protocol for consent, re-identification, coercion and community harm.

**Independent work:** Prepare a data-management plan with collection purpose, access roles, retention, deletion and publication safeguards.

**Check:** Does removing names guarantee anonymity?

**Self-check answer:** No. Combinations of indirect identifiers can re-identify people, particularly in small or distinctive populations.

**Study references:** UK Data Service ethics: https://ukdataservice.ac.uk/; AoIR ethics; Ghana Data Protection Commission: https://dataprotection.org.gh/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.

**Extended worked application — research ethics and privacy:** Conduct a data-protection review of a hypothetical social-science dataset. Identify direct and indirect identifiers, consent limits, retention, access control and re-identification risks, then propose a proportionate minimisation plan. **Release gate:** Real human-participant research requires prior institutional ethics review and consent where applicable.

**Evidence and critique:** Submit the data-protection review and minimisation plan. Identify approvals and consent required before real participant data are collected.

**Ethics check:** Consider deductive disclosure, consent scope, withdrawal, data retention and secondary use. A de-identified dataset may still expose participants through combinations of attributes.

**Further inquiry:** Identify the point at which a secondary use of the dataset would require new consent or ethics review.

**Reporting note:** Document consent scope, retention and secondary-use restrictions.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 19: Comparative politics, institutions and policy implementation

**Learning outcomes:** Compare political institutions across cases; distinguish most-similar and most-different case designs; analyse policy implementation and institutional variation.

**Core study:** Comparative politics explains similarities and differences across political systems, institutions and policy outcomes. Case selection shapes inference: most-similar designs hold some conditions relatively constant while examining differences; most-different designs seek common mechanisms across varied contexts. Neither design automatically controls confounding. Institutional rules interact with informal norms, state capacity, political coalitions and historical trajectories. Policy implementation varies across levels of government and frontline organisations.

**Worked example:** Two districts adopt the same decentralised education policy but show different outcomes. Compare staffing, fiscal capacity, local accountability, population distribution and implementation incentives before attributing the difference to one institution.

**Guided practice:** Build a comparison table for two countries or districts with outcome definitions, institutional features and contextual differences.

**Independent work:** Write a case-selection memo for a comparative public-policy question; identify what evidence could support or challenge the proposed mechanism.

**Check:** Why can comparing two countries with different outcomes fail to identify the causal effect of one institutional difference?

**Self-check answer:** Other historical, economic, demographic and political conditions may differ too; case selection and process evidence must address rival explanations.

**Study references:** OpenStax Introduction to Political Science: https://openstax.org/details/books/introduction-political-science; International IDEA: https://www.idea.int/; World Bank governance resources: https://www.worldbank.org/en/topic/governance.

**Evidence:** Submit a comparative case matrix, a mechanism diagram and a short rival-explanation note.

**Extended worked application — comparative institutions:** Compare two policy systems using a common analytical framework while preserving their different histories and institutional contexts. Identify case-selection logic and explain whether the comparison is most-similar, most-different or process-tracing oriented. **Validation:** Avoid ranking institutions without a defensible outcome measure and contextual explanation.

**Evidence and critique:** Submit the comparative framework and case-selection rationale. Explain the limits of cross-context ranking.

**Comparison check:** Explain how historical and institutional context affects the meaning of each indicator. Comparable labels do not guarantee equivalent constructs or policy environments.

**Further inquiry:** Identify a historical difference that limits the comparability of the two cases.

**Reporting note:** State the contextual limits of the comparison.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.

## Day 20: Integrated causal policy and social-research capstone

**Learning outcomes:** Integrate causal design, measurement, qualitative evidence, policy analysis and ethics; defend a proportionate conclusion.

**Core study:** A defensible social-science study aligns its question, estimand, theory, design, measurement and analysis. Quantitative estimates require identification assumptions; qualitative evidence explains process and meaning; mixed-methods integration must be planned. Conclusions should match the population, period and evidence. Public recommendations must consider distribution, implementation and unintended effects.

**Worked example:** A study of a youth-employment programme combines administrative outcomes, a comparison design and interviews; each strand answers different questions and has distinct limitations.

**Guided practice:** Build a causal diagram, measurement table and qualitative sampling plan for a defined policy question.

**Independent work:** Submit a 2,000-word research report with reproducible analysis, methods appendix, ethics/data plan, policy implications and a five-minute defence.

**Check:** What makes a social-science capstone's conclusion proportionate to its evidence?

**Self-check answer:** It states the target population and estimand, justifies assumptions and methods, reports uncertainty and alternative explanations, and avoids claims beyond the data.

**Study references:** Causal Inference: What If: https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/; World Bank impact evaluation: https://www.worldbank.org/en/topic/impactevaluation; UK Data Service: https://ukdataservice.ac.uk/; OpenIntro Statistics: https://www.openintro.org/book/os/. Verify dataset definitions, methods, editions, access terms and item-level reuse licences.

**Evidence:** Submit an analysis, source memo or research artefact with assumptions, uncertainty and ethical limitations.


## Integrated capstone

Select a bounded Ghanaian or comparative policy question. Define the target population and estimand; construct a causal diagram; justify quantitative and qualitative methods; specify sampling and measurement; analyse public or approved data reproducibly; assess alternative explanations, uncertainty and distributional effects; and include an ethics/data-management plan. Submit a 2,000-word report and defend the strength and limits of the evidence.

## Assessment rubric

| Criterion | Weight | Evidence |
|---|---:|---|
| Theory and causal identification | 20% | Clear estimand, assumptions and design |
| Quantitative and qualitative methods | 20% | Appropriate analysis, sampling and integration |
| Evidence and measurement | 20% | Valid constructs, data quality and uncertainty |
| Policy and comparative interpretation | 20% | Context, implementation and distributional analysis |
| Ethics and communication | 20% | Consent, privacy, reproducibility and defensible reporting |

## Faculty release checklist

- Quantitative-methods faculty verify statistical calculations, identification assumptions and inference.
- Qualitative-methods faculty verify sampling, reflexivity, coding and interpretation.
- Political science, economics and sociology faculty verify disciplinary scope and case framing.
- Research ethics and data-governance reviewers verify consent, privacy, security and local compliance.
- Check accessibility, source provenance, dataset licences and reproducibility.

## References and access notes

Hernán and Robins' Causal Inference: What If is freely available online. OpenIntro provides free statistics texts. World Bank, UN DESA, UNDP, J-PAL, UK Data Service and NCBI-style institutional portals provide datasets and methods resources; access and reuse terms vary. Ghanaian datasets and laws must be checked for current definitions and permissions.

**Extended worked application — capstone synthesis:** Develop a policy-research question, causal or interpretive framework, public-data plan and stakeholder communication strategy. Present the strongest alternative explanation and identify what evidence would change the conclusion. **Release gate:** Clearly separate observed results, model-based estimates, normative recommendations and claims requiring further ethical or field review.

**Evidence and critique:** Submit the capstone question, method, alternative explanation and public brief. Separate empirical results from normative recommendations.

**Synthesis check:** Mark which conclusions depend on assumptions and which are directly observed. Recommendations should be proportionate to evidence quality and disclose unresolved uncertainty.

**Further inquiry:** State one recommendation that should be deferred until the missing evidence is obtained.

**Reporting note:** Distinguish evidence-based recommendation from provisional proposal.

**Reproducibility note:** Preserve a reproducible record of the analytic decisions and the evidence that supports the final interpretation.
