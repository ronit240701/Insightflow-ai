import { SeverityLevel } from "../types";

export interface AnomalyDetectionConfig {
  rollingWindowSize?: number;
  zScoreThreshold?: number;
  percentageThreshold?: number;
  sensitivity?: "low" | "medium" | "high";
  ewmaAlpha?: number;
}

export interface StatisticalMetricResult {
  actual: number;
  expected: number;
  rollingMean: number;
  rollingStdDev: number;
  zScore: number;
  percentDeviation: number;
  ewma: number;
  iqrLow: number;
  iqrHigh: number;
  anomalyScore: number; // 0 to 100
  severity: SeverityLevel;
  isAnomaly: boolean;
}

/**
 * Calculates mean of an array of numbers
 */
export function calculateMean(values: number[]): number {
  if (!values.length) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return sum / values.length;
}

/**
 * Calculates sample standard deviation
 */
export function calculateStdDev(values: number[], mean?: number): number {
  if (values.length <= 1) return 0;
  const avg = mean ?? calculateMean(values);
  const variance =
    values.reduce((acc, v) => acc + Math.pow(v - avg, 2), 0) / (values.length - 1);
  return Math.sqrt(variance);
}

/**
 * Calculates IQR (Interquartile Range)
 */
export function calculateIQR(values: number[]): { q1: number; q3: number; iqr: number } {
  if (!values.length) return { q1: 0, q3: 0, iqr: 0 };
  const sorted = [...values].sort((a, b) => a - b);
  const q1Index = Math.floor(sorted.length * 0.25);
  const q3Index = Math.floor(sorted.length * 0.75);
  const q1 = sorted[q1Index] ?? sorted[0];
  const q3 = sorted[q3Index] ?? sorted[sorted.length - 1];
  return { q1, q3, iqr: Math.max(0, q3 - q1) };
}

/**
 * Calculates Exponentially Weighted Moving Average
 */
export function calculateEWMA(values: number[], alpha = 0.3): number {
  if (!values.length) return 0;
  let ewma = values[0];
  for (let i = 1; i < values.length; i++) {
    ewma = alpha * values[i] + (1 - alpha) * ewma;
  }
  return ewma;
}

/**
 * Core Anomaly Detection Engine
 */
export function detectAnomaly(
  historicalValues: number[],
  currentValue: number,
  config: AnomalyDetectionConfig = {}
): StatisticalMetricResult {
  const {
    rollingWindowSize = 14,
    sensitivity = "medium",
    ewmaAlpha = 0.3,
  } = config;

  const window =
    historicalValues.length > rollingWindowSize
      ? historicalValues.slice(-rollingWindowSize)
      : historicalValues;

  const rollingMean = calculateMean(window);
  const rollingStdDev = calculateStdDev(window, rollingMean);
  const ewma = calculateEWMA([...window, currentValue], ewmaAlpha);
  const { q1, q3, iqr } = calculateIQR(window);

  // Expected baseline is weighted blend of rolling mean and EWMA
  const expected = rollingStdDev > 0 ? 0.7 * rollingMean + 0.3 * ewma : rollingMean;

  const diff = currentValue - expected;
  const percentDeviation = expected !== 0 ? (diff / expected) * 100 : 0;

  // Safe z-score with epsilon to prevent divide-by-zero
  const zScore = rollingStdDev > 0.0001 ? Math.abs(diff) / rollingStdDev : Math.abs(percentDeviation) / 5;

  // Sensitivity multiplier
  const sensitivityMultiplier =
    sensitivity === "high" ? 1.25 : sensitivity === "low" ? 0.8 : 1.0;

  // Anomaly score calculation: 0 - 100
  // Scaled from z-score (0-3.5 sigma) and percent deviation (0-15%)
  const zComponent = Math.min(100, (zScore / 3.0) * 100);
  const pctComponent = Math.min(100, (Math.abs(percentDeviation) / 10.0) * 100);
  const rawScore = (zComponent * 0.55 + pctComponent * 0.45) * sensitivityMultiplier;
  const anomalyScore = Math.round(Math.min(100, Math.max(0, rawScore)));

  // Severity classification
  let severity: SeverityLevel = "NORMAL";
  let isAnomaly = false;

  if (anomalyScore >= 75 || Math.abs(percentDeviation) >= 8 || zScore >= 3.0) {
    severity = "CRITICAL";
    isAnomaly = true;
  } else if (anomalyScore >= 50 || Math.abs(percentDeviation) >= 4 || zScore >= 2.0) {
    severity = "SIGNIFICANT";
    isAnomaly = true;
  } else if (anomalyScore >= 25 || Math.abs(percentDeviation) >= 2 || zScore >= 1.2) {
    severity = "WATCH";
    isAnomaly = false;
  } else {
    severity = "NORMAL";
    isAnomaly = false;
  }

  const iqrLow = Math.max(0, q1 - 1.5 * iqr);
  const iqrHigh = q3 + 1.5 * iqr;

  return {
    actual: currentValue,
    expected: Number(expected.toFixed(2)),
    rollingMean: Number(rollingMean.toFixed(2)),
    rollingStdDev: Number(rollingStdDev.toFixed(2)),
    zScore: Number(zScore.toFixed(2)),
    percentDeviation: Number(percentDeviation.toFixed(2)),
    ewma: Number(ewma.toFixed(2)),
    iqrLow: Number(iqrLow.toFixed(2)),
    iqrHigh: Number(iqrHigh.toFixed(2)),
    anomalyScore,
    severity,
    isAnomaly,
  };
}
