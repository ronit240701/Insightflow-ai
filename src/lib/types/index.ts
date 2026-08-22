export type SeverityLevel = "NORMAL" | "WATCH" | "SIGNIFICANT" | "CRITICAL";

export type InvestigationStatus =
  | "STARTED"
  | "ANALYZING"
  | "COMPLETED"
  | "APPROVED"
  | "REJECTED";

export type ActionStatus =
  | "PROPOSED"
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "REJECTED";

export type ActionPriority = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export type EvidenceSourceType =
  | "WAREHOUSE"
  | "PRODUCT_ANALYTICS"
  | "SUPPORT_TICKETS"
  | "CRM"
  | "RELEASES"
  | "DOCUMENTS";

export interface KpiSummary {
  id: string;
  name: string;
  code: string;
  description: string;
  unit: string;
  format: "currency" | "percentage" | "number";
  category: string;
  currentValue: number;
  previousValue: number;
  changePercent: number;
  currentAnomalyScore: number;
  status: SeverityLevel;
  sparklineData: { time: string; value: number }[];
}

export interface AnomalyRecord {
  id: string;
  kpiId: string;
  kpiName: string;
  detectedAt: string;
  title: string;
  description: string;
  baselineValue: number;
  actualValue: number;
  differenceValue: number;
  differencePercent: number;
  severity: SeverityLevel;
  anomalyScore: number;
  status: "ACTIVE" | "INVESTIGATING" | "RESOLVED" | "IGNORED";
}

export interface DecompositionSlice {
  dimension: string;
  sliceName: string;
  actualValue: number;
  baselineValue: number;
  differenceValue: number;
  differencePercent: number;
  contributionPercent: number; // e.g. -4.2% out of total -8.2%
  isPrimaryContributor: boolean;
}

export interface DimensionDecomposition {
  dimensionName: string;
  slices: DecompositionSlice[];
  primaryContributor: string;
  primaryImpact: number;
}

export interface EvidenceSignal {
  id: string;
  source: EvidenceSourceType;
  title: string;
  metricName?: string;
  metricChange?: string;
  deltaPercent?: number;
  confidence: number;
  timestamp?: string;
  citationRef: string;
  rawData?: Record<string, unknown>;
  description?: string;
}

export interface HypothesisResult {
  id: string;
  rank: number;
  title: string;
  description: string;
  confidenceScore: number;
  evidenceStrength: number;
  temporalAlignment: number;
  metricCorrelation: number;
  crossSourceScore: number;
  contradictorySignals?: string;
  affectedDimensions: string[];
  status: "VALIDATED" | "PLAUSIBLE" | "REJECTED";
  evidence: EvidenceSignal[];
  whyRanksFirst?: string;
}

export interface RecommendationPlan {
  id: string;
  hypothesisId?: string;
  title: string;
  description: string;
  priority: ActionPriority;
  suggestedOwner: string;
  status: ActionStatus;
  rationale: string;
  estimatedImpact: string;
  estimatedValue: number;
  approvedBy?: string;
  approvedAt?: string;
}

export interface ActionItemRecord {
  id: string;
  recommendationId?: string;
  title: string;
  description: string;
  priority: ActionPriority;
  ownerTeam: string;
  assignee?: string;
  status: ActionStatus;
  dueDate?: string;
  kpiAffected: string;
  resolutionNotes?: string;
  createdAt: string;
}

export interface InvestigationDetail {
  id: string;
  kpiId: string;
  kpiName: string;
  kpiCode: string;
  kpiUnit: string;
  kpiFormat: string;
  anomaly: AnomalyRecord;
  title: string;
  status: InvestigationStatus;
  summary: string;
  leadingCause: string;
  confidenceScore: number;
  uncertaintyNotes: string;
  causalAssessment: string;
  startedAt: string;
  completedAt?: string;
  analystName: string;
  actualVsExpectedTrend: {
    timestamp: string;
    actual: number;
    expected: number;
    baselineLow: number;
    baselineHigh: number;
    isAnomaly: boolean;
  }[];
  decompositions: Record<string, DimensionDecomposition>;
  hypotheses: HypothesisResult[];
  allEvidence: EvidenceSignal[];
  recommendations: RecommendationPlan[];
  auditTimeline: {
    id: string;
    actionType: string;
    actor: string;
    timestamp: string;
    description: string;
  }[];
}

export interface SimulatorInputs {
  paymentFailureRate: number; // e.g. 12.8% -> target 4.0%
  conversionRate: number; // e.g. 2.65% -> target 3.5%
  trafficSessions: number; // e.g. 177,400 sessions
  averageOrderValue: number; // e.g. ₹2,450
  discountPercent: number; // e.g. 5.0%
  churnRatePercent: number; // e.g. 4.2%
}

export interface SimulatorOutputs {
  currentRevenue: number;
  simulatedRevenue: number;
  recoveredRevenue: number;
  percentageRecovery: number;
  breakdown: {
    paymentOptimizationGain: number;
    conversionUpliftGain: number;
    trafficRetentionGain: number;
    churnMitigationGain: number;
  };
  recommendationSummary: string;
}
