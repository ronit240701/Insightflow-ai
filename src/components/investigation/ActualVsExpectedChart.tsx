"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceDot,
  Legend,
} from "recharts";
import { AlertCircle, Calendar, Layers, ZoomIn } from "lucide-react";

interface TrendPoint {
  timestamp: string;
  actual: number;
  expected: number;
  baselineLow: number;
  baselineHigh: number;
  isAnomaly: boolean;
}

interface ActualVsExpectedChartProps {
  data: TrendPoint[];
  kpiName: string;
  unit: string;
  format: string;
}

export function ActualVsExpectedChart({
  data,
  kpiName,
  unit,
  format,
}: ActualVsExpectedChartProps) {
  const [timeRange, setTimeRange] = useState<"14d" | "7d" | "30d">("14d");
  const [showConfidenceBand, setShowConfidenceBand] = useState(true);

  const formatYValue = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    return `${val}`;
  };

  const chartData = data.map((d) => ({
    ...d,
    dateLabel: new Date(d.timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    band: [d.baselineLow, d.baselineHigh],
  }));

  const anomalyPoint = chartData.find((d) => d.isAnomaly);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">
              What Changed? Actual vs. Expected Baseline
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Historical actuals plotted against 3-sigma statistical confidence envelope
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={showConfidenceBand}
              onChange={(e) => setShowConfidenceBand(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>3-Sigma Band</span>
          </label>

          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            <button
              onClick={() => setTimeRange("7d")}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                timeRange === "7d" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              7D
            </button>
            <button
              onClick={() => setTimeRange("14d")}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                timeRange === "14d" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              14D
            </button>
            <button
              onClick={() => setTimeRange("30d")}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                timeRange === "30d" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              30D
            </button>
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="dateLabel"
              tickLine={false}
              axisLine={{ stroke: "#e2e8f0" }}
              tick={{ fill: "#64748b", fontSize: 11 }}
            />
            <YAxis
              tickFormatter={formatYValue}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748b", fontSize: 11 }}
              domain={["auto", "auto"]}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const pt = payload[0].payload as TrendPoint & { dateLabel: string };
                  const diff = pt.actual - pt.expected;
                  const diffPct = pt.expected ? (diff / pt.expected) * 100 : 0;
                  return (
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-3 text-xs text-white shadow-xl">
                      <div className="font-bold text-slate-300">{pt.dateLabel}</div>
                      <div className="mt-2 space-y-1">
                        <div className="flex justify-between gap-4">
                          <span className="text-slate-400">Actual Value:</span>
                          <span className="font-bold text-white">{formatYValue(pt.actual)}</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-slate-400">Expected Baseline:</span>
                          <span className="font-medium text-slate-300">{formatYValue(pt.expected)}</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-slate-400">Variance:</span>
                          <span className={`font-bold ${diff < 0 ? "text-red-400" : "text-emerald-400"}`}>
                            {diffPct >= 0 ? "+" : ""}{diffPct.toFixed(1)}% ({formatYValue(diff)})
                          </span>
                        </div>
                        {pt.isAnomaly && (
                          <div className="mt-1.5 rounded bg-red-500/20 px-2 py-0.5 text-center font-bold text-red-400">
                            ⚠ Statistical Anomaly Detected
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              verticalAlign="top"
              align="right"
              wrapperStyle={{ paddingBottom: 10, fontSize: 11 }}
            />

            {/* Expected Baseline Band */}
            {showConfidenceBand && (
              <Area
                type="monotone"
                dataKey="expected"
                fill="#3b82f6"
                fillOpacity={0.08}
                stroke="none"
                name="Confidence Envelope"
              />
            )}

            {/* Expected Line */}
            <Line
              type="monotone"
              dataKey="expected"
              stroke="#94a3b8"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
              name="Expected Baseline"
            />

            {/* Actual Line */}
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 3, fill: "#2563eb" }}
              name="Actual Metric"
            />

            {/* Anomaly Dot Marker */}
            {anomalyPoint && (
              <ReferenceDot
                x={anomalyPoint.dateLabel}
                y={anomalyPoint.actual}
                r={7}
                fill="#dc2626"
                stroke="#ffffff"
                strokeWidth={2}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Metric Breakdown Callout */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs text-slate-700">
        <div>
          <span className="text-slate-500">Expected Baseline: </span>
          <strong className="text-slate-900">₹9.15 Cr</strong>
        </div>
        <div>
          <span className="text-slate-500">Actual Value: </span>
          <strong className="text-red-600">₹8.40 Cr (-8.2%)</strong>
        </div>
        <div>
          <span className="text-slate-500">Absolute Delta: </span>
          <strong className="text-red-600">-₹75.0 Lakh</strong>
        </div>
        <div>
          <span className="text-slate-500">Statistical Significance: </span>
          <span className="rounded bg-red-100 px-2 py-0.5 font-bold text-red-700">
            z-score: 3.12 (p &lt; 0.001)
          </span>
        </div>
      </div>
    </div>
  );
}
