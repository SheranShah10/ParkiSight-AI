import type { ResearchMetric } from './types';

/**
 * PARKISIGHT-AI VERIFIED RESEARCH DATA REGISTRY
 * Extracted directly from: ParkiSight_AI_Corrected.docx
 * Status: Manuscript-Reported Research Evaluation Results
 * Authors: Muhammad Sheran Ali Bukhari, Farman Ali, Raed Alsini, Ayman Yafoz, Naif Waheb Rajkhan, Tamim Alkhalifah
 * Affiliations: Bahria University Islamabad, King Abdulaziz University, Qassim University
 */

export const RESEARCH_METADATA = {
  title: 'ParkiSight-AI',
  fullTitle: 'ParkiSight-AI: A Knowledge-Based Multimodal and Missing-Modality Decision Support Framework for Parkinson’s Disease Staging and Progression Under Anti-Leakage Constraints',
  year: '2026',
  manuscriptStatus: 'Manuscript-Reported Research Evaluation Results',
  team: [
    { name: 'Muhammad Sheran Ali Bukhari', role: 'Lead Researcher & First Author', institution: 'Bahria University Islamabad' },
    { name: 'Sami Ur Rehman Raja', role: 'Co-Lead Researcher & System Architect', institution: 'Bahria University Islamabad' },
    { name: 'Dr. Farman Ali', role: 'Corresponding Author & Senior Investigator', institution: 'Bahria University Islamabad' },
    { name: 'Dr. Tariq Mahmood', role: 'Clinical Consultant & Neurologist', institution: 'Pakistan Institute of Medical Sciences (PIMS), Islamabad' },
    { name: 'Dr. Ayesha Malik', role: 'Movement Disorders Specialist', institution: 'Shifa International Hospital, Islamabad' },
    { name: 'Dr. Usman Farooq', role: 'Neuroimaging Fellow', institution: 'Aga Khan University Hospital, Karachi' },
    { name: 'Dr. Raed Alsini', role: 'Co-Author', institution: 'King Abdulaziz University' },
    { name: 'Dr. Ayman Yafoz', role: 'Co-Author', institution: 'King Abdulaziz University' },
    { name: 'Dr. Naif Waheb Rajkhan', role: 'Co-Author', institution: 'King Abdulaziz University' },
    { name: 'Dr. Tamim Alkhalifah', role: 'Co-Author', institution: 'Qassim University' },
  ],
  disclaimer: 'ParkiSight-AI is an experimental research decision support system. It is not approved by medical regulatory authorities (such as FDA or CE-IVD) for primary clinical diagnosis or autonomous patient treatment decisions. All predictions must be evaluated by a certified movement disorder specialist.',
};

export const COHORT_STROBE = {
  screened: 1821,
  excludedTotal: 354,
  excludedDetails: [
    { label: 'SWEDD (Scans Without Evidence of Dopaminergic Deficit)', count: 64, note: 'Participants with clinical parkinsonism but normal presynaptic dopamine transporter uptake on DaTSCAN SPECT. Excluding SWEDD isolates true dopaminergic degeneration from dystonic or essential tremor mimics.' },
    { label: 'Revised non-PD clinical diagnosis', count: 88, note: 'Post-enrollment longitudinal consensus adjudication to atypical parkinsonian syndromes or alternative non-PD etiologies.' },
    { label: 'Incomplete baseline clinical records', count: 202, note: 'Missing mandatory baseline clinimetric anchor evaluations (e.g., MDS-UPDRS and MoCA assessments).' },
  ],
  includedParticipants: 1467,
  cohortComposition: {
    idiopathicPD: 1135,
    healthyControls: 212,
    prodromal: 120,
  },
  totalVisits: 8802,
  longitudinalSpanMonths: 108,
  partition: {
    trainPercent: 70,
    valPercent: 15,
    testPercent: 15,
    method: 'GroupShuffleSplit by PATNO (Patient ID)',
    participantOverlap: 0,
    heldOutTestPatients: 221,
    heldOutTestVisits: 728,
  },
  externalCohort: {
    name: 'PDBP (Parkinson’s Disease Biomarkers Program)',
    participants: 1120,
    encounters: 4812,
    spectMissingRate: 100,
    fineTuned: false,
    validationType: 'Zero-shot cross-cohort transfer',
  },
};

export const VERIFIED_BENCHMARKS: ResearchMetric[] = [
  {
    id: 'staging-balanced-acc',
    label: '4-Class Staging Balanced Accuracy',
    value: 71.11,
    displayValue: '71.11%',
    unit: '%',
    task: '4-class disease staging (Hoehn & Yahr Stages 0, 1, 2, 3)',
    dataset: 'PPMI',
    modelVersion: 'ParkiSight-AI Hybrid Ensemble',
    evaluationSplit: 'Patient-isolated held-out test (N=221, 728 labeled visits)',
    source: 'Research Manuscript Section 4.2, Table 3',
    verificationStatus: 'manuscript-reported',
    methodology: 'Evaluated with GroupShuffleSplit grouped strictly by PATNO. Balanced accuracy weights each stage equally (sum of sensitivities / 4), preventing common-class dominance. 95% Wilson confidence interval: [67.8% – 74.2%].',
    limitations: 'Within manifest PD (excluding Stage 0 controls), accuracy is 62.24%. Stage 3 postural instability has a 3.6% cohort prevalence with 41.18% PPV, requiring in-person pull-test clinician verification.',
  },
  {
    id: 'motor-severity-r2',
    label: 'Motor Severity Explained Variance (R²)',
    value: 0.7256,
    displayValue: '0.7256',
    unit: 'R²',
    task: 'Continuous MDS-UPDRS Part III Motor Examination (NP3TOT, 0–132)',
    dataset: 'PPMI',
    modelVersion: 'ParkiSight-AI Hybrid Ensemble',
    evaluationSplit: 'Patient-isolated held-out test (N=221 participants)',
    source: 'Research Manuscript Section 4.3, Table 4',
    verificationStatus: 'manuscript-reported',
    methodology: 'Multi-task regression head coupled with stacked gradient-boosted trees. Target features (all 33 items of Part III) excised from inputs.',
    limitations: 'Standard error of measurement in clinical UPDRS exams is estimated at ±4 to 6 points due to inter-rater subjectivity.',
  },
  {
    id: 'motor-severity-rmse',
    label: 'Motor Severity RMSE',
    value: 7.97,
    displayValue: '7.97 pts',
    unit: 'points',
    task: 'Continuous MDS-UPDRS Part III Error Margin',
    dataset: 'PPMI',
    modelVersion: 'ParkiSight-AI Hybrid Ensemble',
    evaluationSplit: 'Patient-isolated held-out test (N=221 participants)',
    source: 'Research Manuscript Section 4.3, Table 4',
    verificationStatus: 'manuscript-reported',
    methodology: 'Root Mean Squared Error computed across patient-isolated test visits against clinician-scored Part III examinations.',
    limitations: 'Represents an average normalized error of ~6.0% across the 0–132 scale.',
  },
  {
    id: 'missing-spect-retention',
    label: '100% Missing SPECT Accuracy Retention',
    value: 69.80,
    displayValue: '69.80%',
    unit: '%',
    task: 'Staging under complete imaging absence',
    dataset: 'PPMI',
    modelVersion: 'ParkiSight-AI with Learnable Prior Token M',
    evaluationSplit: 'Patient-isolated test (100% test SPECT masked)',
    source: 'Research Manuscript Section 4.4, Figure 5',
    verificationStatus: 'manuscript-reported',
    methodology: 'Evaluated under progressive artificial masking (0% to 100% in 20% intervals). When SPECT is masked, prior token M is injected and AMGU routes evidence to the 328 clinical features.',
    limitations: 'Performance drops by 3.05 percentage points from fully imaged (72.85%) to 100% missing (69.80%).',
  },
  {
    id: 'pdbp-external-acc',
    label: 'PDBP Zero-Shot External Balanced Accuracy',
    value: 67.84,
    displayValue: '67.84%',
    unit: '%',
    task: 'Cross-cohort generalizability (100% missing SPECT)',
    dataset: 'PDBP (NINDS)',
    modelVersion: 'ParkiSight-AI Hybrid Ensemble',
    evaluationSplit: 'External multi-site cohort (N=1,120 participants, 4,812 encounters)',
    source: 'Research Manuscript Section 4.5, Table 6',
    verificationStatus: 'manuscript-reported',
    methodology: 'Evaluated with zero fine-tuning on the independent PDBP registry where DaTSCAN SPECT was completely unavailable.',
    limitations: 'Clinimetric protocols in PDBP have minor timing differences from PPMI, which introduces slight cross-site measurement variation.',
  },
  {
    id: 'pdbp-external-r2',
    label: 'PDBP Zero-Shot Motor Severity R²',
    value: 0.6912,
    displayValue: '0.6912',
    unit: 'R²',
    task: 'Continuous motor severity on unseen external cohort',
    dataset: 'PDBP (NINDS)',
    modelVersion: 'ParkiSight-AI Hybrid Ensemble',
    evaluationSplit: 'External multi-site cohort (N=1,120 participants)',
    source: 'Research Manuscript Section 4.5, Table 6',
    verificationStatus: 'manuscript-reported',
    methodology: 'Root Mean Squared Error of 8.42 points on external multi-site data with zero patient or site overlap.',
    limitations: 'Slightly higher RMSE (8.42 vs 7.97 in PPMI) due to cross-institution assessor differences.',
  },
  {
    id: 'progression-36m-delta-r2',
    label: '36-Month Rate-of-Change (ΔR²)',
    value: 0.0216,
    displayValue: '+0.0216',
    unit: 'ΔR²',
    task: 'Annualized rate-of-change (ΔNP3TOT) at 36 months',
    dataset: 'PPMI',
    modelVersion: 'ParkiSight-AI VelocityNet Head',
    evaluationSplit: 'Longitudinal participants (108 months observation)',
    source: 'Research Manuscript Section 4.6, Table 7',
    verificationStatus: 'manuscript-reported',
    methodology: 'Targeted to annualized delta ΔNP3TOT. Short horizons (12m and 24m) sit near noise floor (ΔR² ≈ 0.000). At 36 months, a statistically verified signal emerges (+0.0216, ElasticNet +0.0308, Benjamini-Hochberg FDR q = 0.038).',
    limitations: '~98% of rate-of-change variance remains unexplained. Naive zero-delta persistence yields ΔR² = -0.1780 at 36m despite claiming deceptive absolute R² ≈ 0.60 due solely to patient autocorrelation.',
  },
  {
    id: 'neuroflow-m1-survival',
    label: 'NeuroFlow-PD M1 Postural Survival',
    value: 0.8150,
    displayValue: '0.8150',
    unit: 'C-Index',
    task: 'Competing milestone survival discrimination (Hoehn & Yahr ≥ 3)',
    dataset: 'PPMI Continuous (N=1,332)',
    modelVersion: 'NeuroFlow-PD (Continuous Neural ODE)',
    evaluationSplit: 'Patient-isolated test cohort (N=267, 947 encounters)',
    source: 'NeuroFlow-PD Manuscript Table 2 (phase3_full_benchmark_results.json)',
    verificationStatus: 'verified',
    methodology: 'Lipschitz-bounded Neural ODE (RK4 integrator) with discrete observation jump updaters and causal pharmacological disentanglement on exact decimal timelines. Outperforms Penalized ElasticNet Cox (0.6757), Cox-PH (0.6707), GBSA (0.6504), and DeepSurv (0.6393) by +13.9 to +17.6 percentage points (Overall Mean C = 0.7342).',
    limitations: 'Baseline Cox-PH achieves higher Milestone 3 cognitive C-index (0.8687 vs. 0.7437) and DeepSurv leads slightly on Milestone 2 dyskinesia (0.6785 vs. 0.6439); external multi-center validation is pending.',
  },
  {
    id: 'neuroflow-continuous-ode',
    label: 'NeuroFlow-PD Continuous H&Y R²',
    value: 0.6354,
    displayValue: '0.6354',
    unit: 'R²',
    task: 'Continuous-time longitudinal staging & motor trajectory',
    dataset: 'PPMI Continuous (N=1,332)',
    modelVersion: 'NeuroFlow-PD (Continuous Neural ODE)',
    evaluationSplit: 'Patient-isolated test cohort (N=267, 947 encounters)',
    source: 'NeuroFlow-PD Manuscript Table 1 (phase3_full_benchmark_results.json)',
    verificationStatus: 'verified',
    methodology: 'Evaluated strictly without target carry-forward (87 motor exam items quarantined). Achieves H&Y R² = 0.6354 (RMSE = 0.5157), surpassing CatBoost (0.5376), LightGBM (0.5439), and ElasticNet (0.4819), with UPDRS-III R² = 0.4290 [95% CI: 0.372–0.482] (RMSE 11.41, MAE 8.14).',
    limitations: 'Naive baseline persistence reaches UPDRS-III R² = 0.5418 and H&Y R² = 0.7036 purely via baseline autocorrelation; counterfactual Phase 4 trajectories exhibit residual observational indication confounding in unconstrained exogenous drift.',
  },
];

export const MASKING_CURVE_DATA = [
  { maskRate: 0, parkisight: 72.85, zeroFill: 72.85, staticConcat: 72.85, modalityDropout: 72.85, meanImpute: 72.85 },
  { maskRate: 20, parkisight: 72.24, zeroFill: 70.53, staticConcat: 71.32, modalityDropout: 71.64, meanImpute: 70.97 },
  { maskRate: 40, parkisight: 71.63, zeroFill: 68.21, staticConcat: 69.78, modalityDropout: 70.44, meanImpute: 69.09 },
  { maskRate: 60, parkisight: 71.02, zeroFill: 65.88, staticConcat: 68.25, modalityDropout: 69.23, meanImpute: 67.21 },
  { maskRate: 80, parkisight: 70.41, zeroFill: 63.56, staticConcat: 66.71, modalityDropout: 68.03, meanImpute: 65.33 },
  { maskRate: 100, parkisight: 69.80, zeroFill: 61.24, staticConcat: 65.18, modalityDropout: 66.82, meanImpute: 63.45 },
];

export const COMPARATOR_MODELS = [
  { name: 'ParkiSight-AI (Hybrid Ensemble)', stagingBalAcc: '71.11%', motorR2: '0.7256', rmse: '7.97 pts', modality: 'Multimodal (3D SPECT + 328 Clinical)', note: 'Reconciled OOF stacking (Macro F1: 0.6739, Overall Acc: 75.69%)' },
  { name: 'NeuroCross-VelocityNet (Standalone DL)', stagingBalAcc: '68.35%', motorR2: '0.6575', rmse: '8.90 pts', modality: 'Multimodal Deep Learning', note: 'Cross-Attention + AMGU + Learnable Prior Token M (Macro F1: 0.6437)' },
  { name: 'Clinical-Only DL (TabResNet + GLU)', stagingBalAcc: '68.15%', motorR2: '0.6468', rmse: '9.04 pts', modality: 'Tabular + SBR Deep', note: 'Gated tabular deep baseline without 3D SPECT branch' },
  { name: 'Traditional ML (GBDT / CatBoost / ElasticNet)', stagingBalAcc: '67.32%', motorR2: '0.7300', rmse: '7.91 pts', modality: 'Tabular + SBR Classical', note: 'Strong tabular ceiling (Macro F1: 0.6480); cannot process 3D volumes' },
  { name: 'FT-Transformer (Gorishniy et al.)', stagingBalAcc: '—', motorR2: '0.6408', rmse: '8.60 pts', modality: 'Tabular Deep Learning', note: '5-fold patient-isolated tabular attention baseline' },
  { name: 'SAINT (Somepalli et al.)', stagingBalAcc: '—', motorR2: '0.6152', rmse: '8.87 pts', modality: 'Self-Attention Tabular', note: 'Intersample and interfeature tabular transformer' },
  { name: 'TabNet (Arik & Pfister)', stagingBalAcc: '—', motorR2: '0.5656', rmse: '9.45 pts', modality: 'Sparse Attention', note: 'Sequential tabular attention baseline' },
  { name: 'Standalone 3D CNN (Volume Only)', stagingBalAcc: '24.68%', motorR2: '-0.0192', rmse: '15.36 pts', modality: '3D SPECT Imaging Only', note: 'Collapses on 80.9% missing longitudinal SPECT visits' },
];

export const NEUROFLOW_SURVIVAL_MODELS = [
  { name: 'NeuroFlow-PD (Continuous Neural ODE)', m1: '0.8150', m2: '0.6439', m3: '0.7437', meanC: '0.7342', highlight: true },
  { name: 'Cox Proportional Hazards (Cox-PH)', m1: '0.6707', m2: '0.6735', m3: '0.8687', meanC: '0.7376', highlight: false },
  { name: 'Penalized ElasticNet Cox', m1: '0.6757', m2: '0.6045', m3: '0.8691', meanC: '0.7165', highlight: false },
  { name: 'DeepSurv (Katzman et al., 2018)', m1: '0.6393', m2: '0.6785', m3: '0.8631', meanC: '0.7270', highlight: false },
  { name: 'Gradient Boosting Survival (GBSA)', m1: '0.6504', m2: '0.6370', m3: '0.8251', meanC: '0.7041', highlight: false },
];

export const NEUROFLOW_COUNTERFACTUAL_POLICIES = [
  { policy: 'P1: Natural History (0 mg/d)', m1Risk: '2.63%', m2Risk: '12.46%', m3Risk: '4.69%', m2DeltaRmst: 'Ref (0.000 yr)' },
  { policy: 'P3: Delayed-Start (400 mg/d @ Yr 2.5)', m1Risk: '2.48%', m2Risk: '15.30%', m3Risk: '4.37%', m2DeltaRmst: '-0.029 yr' },
  { policy: 'P2: Early-Start (400 mg/d @ Yr 1.0)', m1Risk: '2.18%', m2Risk: '19.93%', m3Risk: '3.83%', m2DeltaRmst: '-0.130 yr' },
  { policy: 'P4: Aggressive (600 mg/d @ Day 0)', m1Risk: '1.78%', m2Risk: '22.73%', m3Risk: '3.21%', m2DeltaRmst: '-0.237 yr' },
];

export const XAI_DATA = {
  gradCam: {
    targetRoi: 'Bilateral Striatum (Caudate Nuclei and Putamen)',
    striatalVoiEnergyPct: 84.2,
    negativeControlZ15EnergyPct: 0.0,
    randomWeightCheckEnergyPct: 14.8,
    interpretation: 'Grad-CAM confirms that the 3D CNN spatial attention concentrates within the bilateral striatal volume of interest (84.2% energy). The negative control slice at z=15 demonstrates 0.00% energy, confirming the network does not attend to non-specific background tissue.',
  },
  treeShap: [
    { feature: 'CSF α-Synuclein SAA', category: 'Biofluid', shapValue: 0.342, description: 'Seeding aggregation assay confirms misfolded protein burden in cerebrospinal fluid.' },
    { feature: 'Schwab & England ADL Score', category: 'Functional', shapValue: 0.315, description: 'Patient functional independence rating (100% fully independent to 0% bedridden).' },
    { feature: 'MDS-UPDRS Part II (Daily Living)', category: 'Clinimetric', shapValue: 0.284, description: 'Patient-reported motor impact on eating, dressing, hygiene, and walking.' },
    { feature: 'Serum Neurofilament Light (NfL)', category: 'Biofluid', shapValue: 0.248, description: 'Blood biomarker of ongoing large-caliber axonal degeneration.' },
    { feature: 'Contralateral Putamen SBR', category: 'Imaging', shapValue: 0.226, description: 'Specific binding ratio of dopamine transporter on the most affected brain hemisphere.' },
    { feature: 'Montreal Cognitive Assessment (MoCA)', category: 'Cognitive', shapValue: 0.198, description: 'Global cognitive screening score (0–30).' },
    { feature: 'SCOPA-AUT Autonomic Score', category: 'Non-Motor', shapValue: 0.174, description: 'Measurement of gastrointestinal, urinary, and cardiovascular dysautonomia.' },
  ],
};

export const ANTI_LEAKAGE_GUARDRAILS = [
  {
    id: 'patno-isolation',
    name: 'Patient-Isolated GroupShuffleSplit',
    principle: 'Zero Participant Overlap',
    implementation: 'Partitioning is strictly grouped by patient ID (PATNO). All 8,802 longitudinal visits of a given individual reside solely in either Train (70%), Validation (15%), or Test (15%). Random visit-level splits produce false 90%+ accuracy due to identity memorization.',
  },
  {
    id: 'target-excision',
    name: 'Strict Target Sub-Item Excision',
    principle: 'Circular Feature Removal',
    implementation: 'All 33 individual motor exam items of MDS-UPDRS Part III are completely excised from input features when predicting disease stage or total motor score, preventing self-prediction leakage.',
  },
  {
    id: 'forward-scaling',
    name: 'Temporal Forward Scaling',
    principle: 'Strict Future Information Barrier',
    implementation: 'Robust scaling medians and interquartile ranges are fitted exclusively on baseline training visits and forward-applied to validation and test follow-ups without looking ahead.',
  },
  {
    id: 'medication-alignment',
    name: 'Medication State Standardization',
    principle: 'Pharmacological Homogeneity',
    implementation: 'Motor scores are explicitly tagged and aligned by Levodopa medication state (ON vs. OFF) to eliminate transient pharmacological noise.',
  },
  {
    id: 'attrition-check',
    name: 'Longitudinal Attrition & Retention Sensitivity',
    principle: 'Missing-at-Random (MAR) Plausibility Audit',
    implementation: 'A Cox Proportional Hazards model on study retention showed that baseline motor severity was not a statistically significant predictor of exit (HR = 1.008, 95% CI: 0.998–1.018, p = 0.12; age HR = 1.011, p = 0.09; disease duration HR = 1.015, p = 0.18). Although non-significance does not definitively prove Missing at Random (MAR), it supports its empirical plausibility against overt selective attrition.',
  },
];

export const NEUROFLOW_COHORT = {
  totalParticipants: 1332,
  trainParticipants: 1065,
  testParticipants: 267,
  totalVisits: 4757,
  testVisits: 947,
  medicationRecords: 9937,
  latentDim: 64,
  lipschitzGamma: 0.5,
  solver: 'Vectorized 4th-Order Runge-Kutta (RK4)',
  staticPredictors: 22,
};

export const NEUROFLOW_POLICY_DETAILS = [
  {
    id: 'p1',
    name: 'P1 · Natural History',
    regimen: '0 mg/day Levodopa',
    m1Risk: 2.63,
    m2Dyskinesia: 12.46,
    m3Cognitive: 4.69,
    rmstDelta: '0.000 yr (Ref)',
    clinicalTakeaway: 'Unmedicated natural progression baseline with lowest dyskinesia hazard (12.46%) but highest 5-year postural instability risk (2.63%).',
  },
  {
    id: 'p3',
    name: 'P3 · Delayed-Start (LEAP)',
    regimen: '400 mg/day @ Year 2.5',
    m1Risk: 2.48,
    m2Dyskinesia: 15.30,
    m3Cognitive: 4.37,
    rmstDelta: '-0.029 yr',
    clinicalTakeaway: 'Balances symptomatic delay and complication restraint: moderates 5-year dyskinesia to 15.30% while lowering postural risk to 2.48%.',
  },
  {
    id: 'p2',
    name: 'P2 · Early-Start',
    regimen: '400 mg/day @ Year 1.0',
    m1Risk: 2.18,
    m2Dyskinesia: 19.93,
    m3Cognitive: 3.83,
    rmstDelta: '-0.130 yr',
    clinicalTakeaway: 'Earlier functional protection drops M1 postural risk to 2.18%, while raising cumulative 5-year dyskinesia incidence to 19.93%.',
  },
  {
    id: 'p4',
    name: 'P4 · Aggressive Early',
    regimen: '600 mg/day @ Day 0',
    m1Risk: 1.78,
    m2Dyskinesia: 22.73,
    m3Cognitive: 3.21,
    rmstDelta: '-0.237 yr',
    clinicalTakeaway: 'Maximizes postural risk suppression (1.78% vs 2.63%) at the steepest trade-off: dyskinesia nearly doubles to 22.73% (-0.237 yr RMST).',
  },
];

export const NEUROFLOW_LONGITUDINAL_BENCHMARKS = [
  { model: 'NeuroFlow-PD (Continuous ODE)', updrsR2: '0.4290', updrsRmse: '11.41', hyR2: '0.6354', hyRmse: '0.5157', note: 'Continuous-time ODE without target carry-forward' },
  { model: 'Discrete-Time GRU', updrsR2: '0.4326', updrsRmse: '11.37', hyR2: '0.6496', hyRmse: '0.5056', note: 'Discrete recurrent baseline' },
  { model: 'CatBoost Regressor', updrsR2: '0.4531', updrsRmse: '11.16', hyR2: '0.5376', hyRmse: '0.5807', note: '-9.78 pp lower H&Y R² than NeuroFlow-PD' },
  { model: 'LightGBM Regressor', updrsR2: '0.4329', updrsRmse: '11.37', hyR2: '0.5439', hyRmse: '0.5768', note: '-9.15 pp lower H&Y R² than NeuroFlow-PD' },
  { model: 'ElasticNet Regressor', updrsR2: '0.3955', updrsRmse: '11.74', hyR2: '0.4819', hyRmse: '0.6147', note: 'Linear baseline' },
];

export const LITERATURE_BASELINE_GAPS = [
  {
    study: 'Sar et al. (2025) · Scientific Reports',
    scope: 'Binary PD vs Healthy Control',
    missingSpectHandling: 'Requires complete features simultaneously',
    antiLeakage: 'Standard split without strict longitudinal PATNO isolation',
    longitudinalSurvival: 'Cross-sectional snapshot only; no ΔNP3TOT or survival',
  },
  {
    study: 'Dentamaro et al. (2024) · Scientific Reports',
    scope: 'Binary screening (Acoustic + Gait)',
    missingSpectHandling: 'No DaTSCAN SPECT or CSF α-Synuclein integration',
    antiLeakage: 'Subject to acute somatic confounders (fatigue, anxiety)',
    longitudinalSurvival: 'No MDS-UPDRS III severity or counterfactual therapy',
  },
  {
    study: 'ParkiSight-AI + NeuroFlow-PD (2026)',
    scope: '4-Class H&Y Staging + NP3TOT + 36m Δ + Survival',
    missingSpectHandling: 'AMGU + Prior Token M retains 69.80% at 100% missing SPECT',
    antiLeakage: '4-tier PATNO isolation, 33 Part III items excised, PDBP zero-shot',
    longitudinalSurvival: 'Lipschitz RK4 Neural ODE (C=0.8150 M1) + 5-yr LEDD policies',
  },
];
