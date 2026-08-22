import { HypothesisResult, EvidenceSignal } from "../types";

export interface HypothesisScoringInput {
  title: string;
  description: string;
  evidenceStrength: number; // 0 to 100
  temporalAlignment: number; // 0 to 100 (proximity in time)
  metricCorrelation: number; // 0 to 100 (statistical r or magnitude)
  crossSourceScore: number; // 0 to 100 (multiple data sources confirming)
  contradictoryPenalty: number; // 1.0 (no contradiction) to 2.0 (high contradiction)
  contradictorySignals?: string;
  affectedDimensions: string[];
  evidence: EvidenceSignal[];
  whyRanksFirst?: string;
}

/**
 * Calculates normalized hypothesis confidence score (0 to 100)
 */
export function calculateHypothesisScore(input: HypothesisScoringInput): number {
  const {
    evidenceStrength,
    temporalAlignment,
    metricCorrelation,
    crossSourceScore,
    contradictoryPenalty = 1.0,
  } = input;

  // Weighted composite score
  const rawScore =
    (evidenceStrength * 0.30 +
      temporalAlignment * 0.25 +
      metricCorrelation * 0.25 +
      crossSourceScore * 0.20) /
    Math.max(1.0, contradictoryPenalty);

  return Math.min(99, Math.max(5, Math.round(rawScore)));
}

/**
 * Generates and ranks standard hypotheses for the KPI incident
 */
export function generateAndRankHypotheses(
  evidenceList: EvidenceSignal[]
): HypothesisResult[] {
  const h1Evidence = evidenceList.filter((e) =>
    ["ev-prod-1", "ev-prod-2", "ev-rel-1", "ev-tck-1", "ev-crm-1", "ev-wh-1"].includes(
      e.id
    )
  );

  const h2Evidence = evidenceList.filter((e) =>
    ["ev-prod-2", "ev-prod-1"].includes(e.id)
  );

  const h3Evidence = evidenceList.filter((e) =>
    ["ev-alt-1"].includes(e.id)
  );

  const rawHypotheses: (HypothesisScoringInput & { rank: number })[] = [
    {
      rank: 1,
      title: "Checkout Release v4.2.0 Triggered Mobile Payment Gateway Failures",
      description:
        "The deployment of Checkout Service v4.2.0 at 08:15 UTC introduced an invalid 3DS2 tokenization handshake on mobile web clients, causing mobile payment errors to surge +41% and direct revenue loss in West region.",
      evidenceStrength: 95,
      temporalAlignment: 96,
      metricCorrelation: 94,
      crossSourceScore: 92,
      contradictoryPenalty: 1.05,
      contradictorySignals:
        "Desktop web transactions were unaffected because desktop uses a legacy v3.9 direct gateway connector.",
      affectedDimensions: ["Region (West)", "Device (Mobile)", "Payment (Credit Card)"],
      evidence: h1Evidence,
      whyRanksFirst:
        "Ranked #1 because 5 independent enterprise sources (Product Analytics, CI/CD Deploy Logs, Zendesk Support, CRM Risk, and Warehouse Failures) align both temporally and dimensionally.",
    },
    {
      rank: 2,
      title: "Mobile Funnel Conversion Rate Deterioration",
      description:
        "Conversion rate on mobile traffic fell by 24.7% (from 3.52% to 2.65%), leading to an estimated 480 dropped completed transactions across iOS and Android.",
      evidenceStrength: 86,
      temporalAlignment: 82,
      metricCorrelation: 88,
      crossSourceScore: 75,
      contradictoryPenalty: 1.15,
      contradictorySignals:
        "Explains the symptom (lost orders), but does not independently explain why users failed specifically at the OTP / payment confirmation modal.",
      affectedDimensions: ["Device (Mobile)", "Customer Segment (Enterprise & Mid-Market)"],
      evidence: h2Evidence,
    },
    {
      rank: 3,
      title: "Traffic Mix Shift From Paid High-Value Campaigns",
      description:
        "Possibility that incoming traffic shifted to lower-intent marketing channels with inherently lower conversion power.",
      evidenceStrength: 62,
      temporalAlignment: 55,
      metricCorrelation: 58,
      crossSourceScore: 50,
      contradictoryPenalty: 1.35,
      contradictorySignals:
        "Marketing analytics showed aggregate traffic volume and acquisition channels remained constant at 177.4k sessions.",
      affectedDimensions: ["Marketing Source", "Customer Segment"],
      evidence: h3Evidence,
    },
    {
      rank: 4,
      title: "Normal Intra-Week Seasonal Variation",
      description:
        "Random day-of-week fluctuation within standard historical standard deviation bands.",
      evidenceStrength: 25,
      temporalAlignment: 20,
      metricCorrelation: 30,
      crossSourceScore: 25,
      contradictoryPenalty: 1.60,
      contradictorySignals:
        "An 8.2% drop violates the 3-sigma historical threshold (z-score = 3.12, Anomaly Score = 78), making normal variance statistically improbable.",
      affectedDimensions: ["Date / Time"],
      evidence: [],
    },
  ];

  const ranked: HypothesisResult[] = rawHypotheses.map((h, idx) => {
    const confidenceScore = calculateHypothesisScore(h);
    return {
      id: `hyp-${idx + 1}`,
      rank: idx + 1,
      title: h.title,
      description: h.description,
      confidenceScore,
      evidenceStrength: h.evidenceStrength,
      temporalAlignment: h.temporalAlignment,
      metricCorrelation: h.metricCorrelation,
      crossSourceScore: h.crossSourceScore,
      contradictorySignals: h.contradictorySignals,
      affectedDimensions: h.affectedDimensions,
      status: idx === 0 ? "VALIDATED" : idx === 1 ? "PLAUSIBLE" : "REJECTED",
      evidence: h.evidence,
      whyRanksFirst: h.whyRanksFirst,
    };
  });

  return ranked.sort((a, b) => b.confidenceScore - a.confidenceScore);
}
