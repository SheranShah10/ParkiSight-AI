export type SliceMode = 'axial' | 'coronal' | 'sagittal';
export type AnatomyFocus = 'overview' | 'striatum' | 'caudate' | 'putamen' | 'compare' | 'cross-section';

export type ResearchMetric = {
  id: string;
  label: string;
  value: number | null;
  displayValue: string;
  unit: string;
  task: string;
  dataset: string;
  modelVersion: string;
  evaluationSplit: string;
  source: string;
  verificationStatus: 'verified' | 'manuscript-reported' | 'provisional' | 'illustrative';
  limitations?: string;
  methodology?: string;
};

export type CohortFlowStep = {
  step: string;
  count: number;
  label: string;
  detail: string;
  excludedCount?: number;
  excludedNote?: string;
};

export type InferenceInputs = {
  updrs1: number;
  updrs2: number;
  moca: number;
  adl: number;
  epworth: number;
  scopa: number;
  spectAvailable: boolean;
  nfL: number;
  saa: 'Positive' | 'Negative' | 'Not tested';
  lrrk2: boolean;
  gba: boolean;
  apoe: boolean;
  uploadedScanName?: string;
  scanAsymmetryPct?: number;
  scanSbrProxy?: number;
};

export type DemoInferenceResult = {
  stageProbabilities: [number, number, number, number];
  motorScore: number;
  gateWeight: number;
  latencyMs: number;
  activeRoute: 'multimodal' | 'prior-token';
  scanSummary?: string;
  predictedStage?: number;
  stageName?: string;
  progressionDeltas?: {
    '12Month': number;
    '24Month': number;
    '36Month': number;
  };
  topBiomarkers?: Array<{
    feature: string;
    impact: number;
  }>;
  modelVersion?: string;
  modelConnection?: string;
  validationMetrics?: {
    stageF1: number;
    balancedAccuracy: number;
    motorR2: number;
    motorRMSE: number;
  };
};

export type ModelInferenceResult = DemoInferenceResult;
