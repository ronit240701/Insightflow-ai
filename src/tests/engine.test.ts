import { describe, it, expect } from "vitest";
import {
  detectAnomaly,
  calculateMean,
  calculateStdDev,
  calculateIQR,
  calculateEWMA,
} from "../lib/engine/anomalyDetection";
import { decomposeKPI, buildMultiDimensionalDecomposition } from "../lib/engine/decomposition";
import { calculateHypothesisScore, generateAndRankHypotheses } from "../lib/engine/hypothesisScoring";
import { runWhatIfSimulation, DEFAULT_SIMULATOR_INPUTS } from "../lib/engine/simulator";
import { correlateCrossSourceEvidence } from "../lib/engine/evidenceCorrelator";

describe("Anomaly Detection Engine", () => {
  it("calculates accurate baseline metrics", () => {
    const values = [9.0, 9.1, 9.2, 9.1, 9.0, 9.2, 9.1];
    const mean = calculateMean(values);
    expect(mean).toBeCloseTo(9.1, 1);

    const stdDev = calculateStdDev(values, mean);
    expect(stdDev).toBeGreaterThan(0);
    expect(stdDev).toBeLessThan(0.2);

    const iqr = calculateIQR(values);
    expect(iqr.iqr).toBeGreaterThanOrEqual(0);

    const ewma = calculateEWMA(values, 0.3);
    expect(ewma).toBeGreaterThan(8.9);
  });

  it("detects severe revenue drop as CRITICAL anomaly", () => {
    const historical = [9.1, 9.2, 9.15, 9.22, 9.18, 9.2, 9.15, 9.17, 9.21, 9.16];
    const dropValue = 8.4; // ~8.2% drop

    const result = detectAnomaly(historical, dropValue);

    expect(result.isAnomaly).toBe(true);
    expect(result.anomalyScore).toBeGreaterThanOrEqual(60);
    expect(["CRITICAL", "SIGNIFICANT"]).toContain(result.severity);
    expect(result.percentDeviation).toBeLessThan(-5);
  });

  it("classifies normal variations within bounds as NORMAL", () => {
    const historical = [9.1, 9.15, 9.12, 9.18, 9.14, 9.16, 9.15];
    const normalValue = 9.14;

    const result = detectAnomaly(historical, normalValue);

    expect(result.isAnomaly).toBe(false);
    expect(result.severity).toBe("NORMAL");
    expect(result.anomalyScore).toBeLessThan(30);
  });
});

describe("Dimensional Decomposition Engine", () => {
  it("correctly identifies primary negative contributor and waterfall contribution", () => {
    const regions = [
      { sliceName: "West Region", actual: 2.85, baseline: 3.23 },
      { sliceName: "North Region", actual: 2.45, baseline: 2.61 },
      { sliceName: "South Region", actual: 1.85, baseline: 1.91 },
      { sliceName: "East Region", actual: 1.25, baseline: 1.40 },
    ];
    const totalBaseline = 9.15;

    const decomp = decomposeKPI("Region", regions, totalBaseline);

    expect(decomp.primaryContributor).toBe("West Region");
    expect(decomp.primaryImpact).toBeLessThan(-3.5); // -4.15% contribution
    expect(decomp.slices[0].isPrimaryContributor).toBe(true);
    expect(decomp.slices[0].sliceName).toBe("West Region");
  });

  it("builds multi-dimensional decomposition across 5 enterprise axes", () => {
    const totalActual = 8.4;
    const totalBaseline = 9.15;
    const multi = buildMultiDimensionalDecomposition(totalActual, totalBaseline);

    expect(multi.Region).toBeDefined();
    expect(multi.Device).toBeDefined();
    expect(multi.Product).toBeDefined();
    expect(multi["Customer Segment"]).toBeDefined();
    expect(multi["Payment Method"]).toBeDefined();

    expect(multi.Region.primaryContributor).toBe("West Region");
    expect(multi.Device.primaryContributor).toContain("Mobile");
  });
});

describe("Cross-Source Evidence & Hypothesis Scoring", () => {
  it("correlates cross-source signals across analytics, releases, support and CRM", () => {
    const evidence = correlateCrossSourceEvidence({
      kpiCode: "REVENUE",
      anomalyTimestamp: "2026-08-22T08:45:00Z",
      primaryDimension: "Region",
      primarySlice: "West Region",
    });

    expect(evidence.directEvidence.length).toBeGreaterThan(0);
    expect(evidence.temporalEvidence.length).toBeGreaterThan(0);
    expect(evidence.crossSourceSignals.length).toBeGreaterThan(0);
    expect(evidence.contradictorySignals.length).toBeGreaterThan(0);

    const allSignals = [
      ...evidence.directEvidence,
      ...evidence.temporalEvidence,
      ...evidence.crossSourceSignals,
      ...evidence.contradictorySignals,
    ];

    const ranked = generateAndRankHypotheses(allSignals);
    expect(ranked.length).toBe(4);
    expect(ranked[0].rank).toBe(1);
    expect(ranked[0].title).toContain("Checkout Release");
    expect(ranked[0].confidenceScore).toBeGreaterThan(80);
    expect(ranked[0].status).toBe("VALIDATED");
    expect(ranked[0].whyRanksFirst).toBeDefined();
  });

  it("scores hypotheses with proper penalty for contradictory evidence", () => {
    const highConfidence = calculateHypothesisScore({
      title: "Strong hypothesis",
      description: "Well supported",
      evidenceStrength: 95,
      temporalAlignment: 95,
      metricCorrelation: 95,
      crossSourceScore: 90,
      contradictoryPenalty: 1.0,
      affectedDimensions: [],
      evidence: [],
    });

    const weakHypothesis = calculateHypothesisScore({
      title: "Weak hypothesis",
      description: "Contradicted",
      evidenceStrength: 40,
      temporalAlignment: 30,
      metricCorrelation: 30,
      crossSourceScore: 20,
      contradictoryPenalty: 1.8,
      affectedDimensions: [],
      evidence: [],
    });

    expect(highConfidence).toBeGreaterThan(85);
    expect(weakHypothesis).toBeLessThan(40);
  });
});

describe("What-If Decision Simulator Engine", () => {
  it("calculates realistic revenue recovery when payment failures return to normal", () => {
    const simResult = runWhatIfSimulation(DEFAULT_SIMULATOR_INPUTS, {
      paymentFailureRate: 3.2, // normal baseline
    });

    expect(simResult.simulatedRevenue).toBeGreaterThan(simResult.currentRevenue);
    expect(simResult.recoveredRevenue).toBeGreaterThan(900000); // > ₹9 Lakh daily recovery
    expect(simResult.breakdown.paymentOptimizationGain).toBeGreaterThan(0);
    expect(simResult.recommendationSummary).toContain("payment gateway");
  });
});
