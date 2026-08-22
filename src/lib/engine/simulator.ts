import { SimulatorInputs, SimulatorOutputs } from "../types";

export const DEFAULT_SIMULATOR_INPUTS: SimulatorInputs = {
  paymentFailureRate: 12.8, // Current %
  conversionRate: 2.65, // Current %
  trafficSessions: 177400, // Sessions / day
  averageOrderValue: 2450, // ₹ per order
  discountPercent: 5.0, // %
  churnRatePercent: 4.2, // %
};

export const BASELINE_BENCHMARK_INPUTS: SimulatorInputs = {
  paymentFailureRate: 3.2,
  conversionRate: 3.52,
  trafficSessions: 177400,
  averageOrderValue: 2450,
  discountPercent: 5.0,
  churnRatePercent: 1.8,
};

/**
 * Calculates What-If Revenue Scenario Simulation
 */
export function runWhatIfSimulation(
  current: SimulatorInputs,
  simulated: Partial<SimulatorInputs>
): SimulatorOutputs {
  const target: SimulatorInputs = { ...current, ...simulated };

  // Current calculation
  // Gross orders attempted = traffic * (conversionRate / 100)
  const currentOrdersAttempted =
    current.trafficSessions * (current.conversionRate / 100);
  const currentSuccessfulOrders =
    currentOrdersAttempted * (1 - current.paymentFailureRate / 100);
  const currentEffectiveAOV =
    current.averageOrderValue * (1 - current.discountPercent / 100);
  const currentGrossRevenue = currentSuccessfulOrders * currentEffectiveAOV;
  const currentNetRevenue =
    currentGrossRevenue * (1 - (current.churnRatePercent / 100) * 0.15);

  // Simulated calculation
  const simOrdersAttempted =
    target.trafficSessions * (target.conversionRate / 100);
  const simSuccessfulOrders =
    simOrdersAttempted * (1 - target.paymentFailureRate / 100);
  const simEffectiveAOV =
    target.averageOrderValue * (1 - target.discountPercent / 100);
  const simGrossRevenue = simSuccessfulOrders * simEffectiveAOV;
  const simNetRevenue =
    simGrossRevenue * (1 - (target.churnRatePercent / 100) * 0.15);

  const recoveredRevenue = Math.max(0, simNetRevenue - currentNetRevenue);
  const percentageRecovery =
    currentNetRevenue > 0 ? (recoveredRevenue / currentNetRevenue) * 100 : 0;

  // Breakdown analysis
  // 1. Payment failure reduction impact
  const paymentDeltaRate = Math.max(
    0,
    (current.paymentFailureRate - target.paymentFailureRate) / 100
  );
  const paymentGain =
    currentOrdersAttempted * paymentDeltaRate * currentEffectiveAOV;

  // 2. Conversion rate uplift impact
  const convDeltaRate = Math.max(
    0,
    (target.conversionRate - current.conversionRate) / 100
  );
  const convGain =
    current.trafficSessions *
    convDeltaRate *
    (1 - target.paymentFailureRate / 100) *
    currentEffectiveAOV;

  // 3. Traffic scale impact
  const trafficDelta = Math.max(
    0,
    target.trafficSessions - current.trafficSessions
  );
  const trafficGain =
    trafficDelta *
    (target.conversionRate / 100) *
    (1 - target.paymentFailureRate / 100) *
    simEffectiveAOV;

  // 4. Churn mitigation impact
  const churnDelta = Math.max(
    0,
    (current.churnRatePercent - target.churnRatePercent) / 100
  );
  const churnGain = simGrossRevenue * (churnDelta * 0.15);

  let recommendationSummary = "Baseline operational target";
  if (paymentGain > convGain && paymentGain > 0) {
    recommendationSummary = `Prioritize payment gateway fallback. Payment error recovery accounts for ${Math.round(
      (paymentGain / (recoveredRevenue || 1)) * 100
    )}% of total potential upside (₹${(paymentGain / 100000).toFixed(1)} Lakh).`;
  } else if (convGain > 0) {
    recommendationSummary = `Checkout UX optimization yields ₹${(
      convGain / 100000
    ).toFixed(1)} Lakh upside.`;
  }

  return {
    currentRevenue: Math.round(currentNetRevenue),
    simulatedRevenue: Math.round(simNetRevenue),
    recoveredRevenue: Math.round(recoveredRevenue),
    percentageRecovery: Number(percentageRecovery.toFixed(2)),
    breakdown: {
      paymentOptimizationGain: Math.round(paymentGain),
      conversionUpliftGain: Math.round(convGain),
      trafficRetentionGain: Math.round(trafficGain),
      churnMitigationGain: Math.round(churnGain),
    },
    recommendationSummary,
  };
}
