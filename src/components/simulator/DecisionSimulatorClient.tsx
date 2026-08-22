"use client";

import React, { useState, useEffect } from "react";
import {
  SlidersHorizontal,
  TrendingUp,
  RotateCcw,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  PieChart as PieIcon,
  HelpCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
} from "recharts";
import {
  DEFAULT_SIMULATOR_INPUTS,
  runWhatIfSimulation,
} from "@/lib/engine/simulator";
import { SimulatorInputs, SimulatorOutputs } from "@/lib/types";

export function DecisionSimulatorClient() {
  const [inputs, setInputs] = useState<SimulatorInputs>({
    ...DEFAULT_SIMULATOR_INPUTS,
  });
  const [simOutputs, setSimOutputs] = useState<SimulatorOutputs>(() =>
    runWhatIfSimulation(DEFAULT_SIMULATOR_INPUTS, { paymentFailureRate: 3.2 })
  );

  const [simulatedValues, setSimulatedValues] = useState<{
    paymentFailureRate: number;
    conversionRate: number;
    trafficSessions: number;
    averageOrderValue: number;
    discountPercent: number;
    churnRatePercent: number;
  }>({
    paymentFailureRate: 3.2, // Target normal payment failure rate
    conversionRate: 3.52, // Target normal conversion rate
    trafficSessions: DEFAULT_SIMULATOR_INPUTS.trafficSessions,
    averageOrderValue: DEFAULT_SIMULATOR_INPUTS.averageOrderValue,
    discountPercent: DEFAULT_SIMULATOR_INPUTS.discountPercent,
    churnRatePercent: 1.8,
  });

  useEffect(() => {
    const res = runWhatIfSimulation(inputs, simulatedValues);
    setSimOutputs(res);
  }, [inputs, simulatedValues]);

  const handleResetToBaseline = () => {
    setSimulatedValues({
      paymentFailureRate: 3.2,
      conversionRate: 3.52,
      trafficSessions: DEFAULT_SIMULATOR_INPUTS.trafficSessions,
      averageOrderValue: DEFAULT_SIMULATOR_INPUTS.averageOrderValue,
      discountPercent: DEFAULT_SIMULATOR_INPUTS.discountPercent,
      churnRatePercent: 1.8,
    });
  };

  const handleSetHotfixScenario = () => {
    // Quick preset: Hotfix deployed, payment failures restored to 3.2%
    setSimulatedValues((prev) => ({
      ...prev,
      paymentFailureRate: 3.2,
      conversionRate: 3.45,
    }));
  };

  const comparisonChartData = [
    {
      name: "Current Impacted",
      revenue: simOutputs.currentRevenue,
      fill: "#ef4444",
    },
    {
      name: "Simulated Recovery",
      revenue: simOutputs.simulatedRevenue,
      fill: "#16a34a",
    },
  ];

  const breakdownData = [
    {
      name: "Payment Fix",
      gain: simOutputs.breakdown.paymentOptimizationGain,
      fill: "#3b82f6",
    },
    {
      name: "Conversion Uplift",
      gain: simOutputs.breakdown.conversionUpliftGain,
      fill: "#8b5cf6",
    },
    {
      name: "Churn Mitigation",
      gain: simOutputs.breakdown.churnMitigationGain,
      fill: "#10b981",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner & Scenario Presets */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-900 to-slate-900 p-6 text-white shadow-lg md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-400">
              Interactive Decision Engine
            </span>
          </div>
          <h2 className="mt-1 text-lg font-bold text-white">
            What-If Revenue Recovery Simulator
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Model business levers in real time to quantify expected ROI before authorizing engineering hotfixes
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSetHotfixScenario}
            className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-500"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Preset: Hotfix Rollback (+₹38.4L/wk)</span>
          </button>
          <button
            onClick={handleResetToBaseline}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-700 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 5 Cols: Sliders & Controls */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <SlidersHorizontal className="h-4 w-4 text-blue-600" />
              <span>Simulate Operational Levers</span>
            </div>
            <span className="text-[10px] text-slate-400">Drag to test scenarios</span>
          </div>

          {/* Slider 1: Payment Failure Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Payment Failure Rate</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-400 line-through">12.8%</span>
                <span className="rounded bg-blue-100 px-2 py-0.5 font-bold text-blue-700">
                  {simulatedValues.paymentFailureRate.toFixed(1)}%
                </span>
              </div>
            </div>
            <input
              type="range"
              min="1.0"
              max="20.0"
              step="0.1"
              value={simulatedValues.paymentFailureRate}
              onChange={(e) =>
                setSimulatedValues((prev) => ({
                  ...prev,
                  paymentFailureRate: parseFloat(e.target.value),
                }))
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1.0% (Zero Error)</span>
              <span>Baseline: 3.2%</span>
              <span>20.0% (Outage)</span>
            </div>
          </div>

          {/* Slider 2: Conversion Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Funnel Conversion Rate</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-400 line-through">2.65%</span>
                <span className="rounded bg-indigo-100 px-2 py-0.5 font-bold text-indigo-700">
                  {simulatedValues.conversionRate.toFixed(2)}%
                </span>
              </div>
            </div>
            <input
              type="range"
              min="1.5"
              max="5.0"
              step="0.05"
              value={simulatedValues.conversionRate}
              onChange={(e) =>
                setSimulatedValues((prev) => ({
                  ...prev,
                  conversionRate: parseFloat(e.target.value),
                }))
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1.5%</span>
              <span>Target: 3.52%</span>
              <span>5.0%</span>
            </div>
          </div>

          {/* Slider 3: Traffic Sessions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Daily Traffic Sessions</span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-800">
                {simulatedValues.trafficSessions.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="100000"
              max="300000"
              step="5000"
              value={simulatedValues.trafficSessions}
              onChange={(e) =>
                setSimulatedValues((prev) => ({
                  ...prev,
                  trafficSessions: parseInt(e.target.value),
                }))
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-700"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>100k</span>
              <span>Current: 177.4k</span>
              <span>300k</span>
            </div>
          </div>

          {/* Slider 4: Average Order Value */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Average Order Value (AOV)</span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-800">
                ₹{simulatedValues.averageOrderValue.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="1500"
              max="4000"
              step="50"
              value={simulatedValues.averageOrderValue}
              onChange={(e) =>
                setSimulatedValues((prev) => ({
                  ...prev,
                  averageOrderValue: parseInt(e.target.value),
                }))
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-700"
            />
          </div>

          {/* Slider 5: Enterprise Churn Risk */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Account Churn Risk</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-400 line-through">4.2%</span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 font-bold text-emerald-700">
                  {simulatedValues.churnRatePercent.toFixed(1)}%
                </span>
              </div>
            </div>
            <input
              type="range"
              min="0.5"
              max="8.0"
              step="0.1"
              value={simulatedValues.churnRatePercent}
              onChange={(e) =>
                setSimulatedValues((prev) => ({
                  ...prev,
                  churnRatePercent: parseFloat(e.target.value),
                }))
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-emerald-600"
            />
          </div>
        </div>

        {/* Right 7 Cols: Real-Time Results & Visualization */}
        <div className="space-y-5 lg:col-span-7">
          {/* Recovery Hero Metric Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider">
                Current Impacted Daily Revenue
              </span>
              <div className="mt-2 text-2xl font-black text-slate-900">
                ₹{(simOutputs.currentRevenue / 100000).toFixed(2)} Lakh
              </div>
              <p className="mt-1 text-xs text-red-600 font-medium">
                -₹{(simOutputs.recoveredRevenue / 100000).toFixed(2)} Lakh / day below baseline
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 to-white p-5 shadow-sm">
              <span className="text-[11px] font-semibold uppercase text-emerald-700 tracking-wider">
                Projected Simulated Revenue
              </span>
              <div className="mt-2 text-2xl font-black text-emerald-700">
                ₹{(simOutputs.simulatedRevenue / 100000).toFixed(2)} Lakh
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>+₹{(simOutputs.recoveredRevenue / 100000).toFixed(1)} Lakh / day Recovery</span>
                <span className="text-[10px] text-emerald-600 font-normal">
                  (~₹{((simOutputs.recoveredRevenue * 7) / 100000).toFixed(1)}L / wk)
                </span>
              </div>
            </div>
          </div>

          {/* Breakdown by Intervention */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Simulated Value Uplift Breakdown
            </h4>

            <div className="mt-4 h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={breakdownData} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={{ stroke: "#e2e8f0" }}
                    tick={{ fill: "#475569", fontSize: 11 }}
                  />
                  <YAxis
                    tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#64748b", fontSize: 11 }}
                  />
                  <Tooltip
                    formatter={(val: number) => [`₹${(val / 100000).toFixed(2)} Lakh`, "Gain"]}
                  />
                  <Bar dataKey="gain" radius={[4, 4, 0, 0]}>
                    {breakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-3 text-xs text-blue-900">
              <div className="flex items-center gap-2 font-bold">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                <span>Simulation Recommendation:</span>
              </div>
              <p className="mt-0.5 text-[11px] text-blue-800">
                {simOutputs.recommendationSummary}
              </p>
            </div>
          </div>

          {/* Disclaimer Note */}
          <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-500">
            <HelpCircle className="h-3.5 w-3.5 shrink-0 text-slate-400 mt-0.5" />
            <span>
              <strong>Enterprise Notice:</strong> Decision simulation projections are calculated using statistical econometric funnel models and should be evaluated alongside engineering validations.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
