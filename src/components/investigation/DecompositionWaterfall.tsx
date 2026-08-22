"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import { Layers, PieChart, ArrowDownRight, Target, Filter } from "lucide-react";
import { DimensionDecomposition } from "@/lib/types";

interface DecompositionWaterfallProps {
  decompositions: Record<string, DimensionDecomposition>;
}

export function DecompositionWaterfall({
  decompositions,
}: DecompositionWaterfallProps) {
  const dimensionKeys = Object.keys(decompositions);
  const [selectedDimension, setSelectedDimension] = useState<string>(
    dimensionKeys[0] || "Region"
  );

  const activeDecomp = decompositions[selectedDimension];
  if (!activeDecomp) return null;

  const chartData = activeDecomp.slices.map((s) => ({
    name: s.sliceName,
    contribution: s.contributionPercent,
    actual: s.actualValue,
    baseline: s.baselineValue,
    diff: s.differenceValue,
    isPrimary: s.isPrimaryContributor,
  }));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Where Did It Change? Dimensional Decomposition
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Isolating net contribution percentages across enterprise dimensions
          </p>
        </div>

        {/* Dimension Selector Tabs */}
        <div className="flex flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
          {dimensionKeys.map((dimKey) => (
            <button
              key={dimKey}
              onClick={() => setSelectedDimension(dimKey)}
              className={`rounded-lg px-3 py-1.5 font-medium transition ${
                selectedDimension === dimKey
                  ? "bg-white text-indigo-700 shadow-sm font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {dimKey}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Contributor Callout */}
      <div className="mt-4 flex items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/50 p-3.5 text-xs text-indigo-950">
        <div className="flex items-center gap-2.5">
          <Target className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>
            Primary Contributing Segment in <strong>{selectedDimension}</strong>:{" "}
            <span className="font-bold text-red-600">
              {activeDecomp.primaryContributor}
            </span>{" "}
            (Accounted for <strong>{activeDecomp.primaryImpact.toFixed(1)}%</strong> of net revenue variance)
          </span>
        </div>
        <span className="rounded bg-indigo-600/10 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
          Waterfall Isolated
        </span>
      </div>

      {/* Contribution Bar Chart */}
      <div className="mt-6 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={{ stroke: "#e2e8f0" }}
              tick={{ fill: "#475569", fontSize: 11 }}
            />
            <YAxis
              tickFormatter={(v) => `${v.toFixed(1)}%`}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748b", fontSize: 11 }}
            />
            <ReferenceLine y={0} stroke="#cbd5e1" strokeWidth={1} />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-3 text-xs text-white shadow-xl">
                      <div className="font-bold text-slate-200">{d.name}</div>
                      <div className="mt-2 space-y-1">
                        <div className="flex justify-between gap-4">
                          <span className="text-slate-400">Contribution to Drop:</span>
                          <span className="font-bold text-red-400">
                            {d.contribution.toFixed(2)}%
                          </span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-slate-400">Actual Revenue:</span>
                          <span className="font-medium text-white">₹{d.actual.toFixed(2)} Cr</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-slate-400">Expected Baseline:</span>
                          <span className="font-medium text-slate-300">₹{d.baseline.toFixed(2)} Cr</span>
                        </div>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="contribution" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    entry.isPrimary
                      ? "#dc2626"
                      : entry.contribution < 0
                      ? "#f87171"
                      : "#10b981"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Slices Table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500">
              <th className="py-2.5 px-3 font-semibold">Dimension Slice</th>
              <th className="py-2.5 px-3 font-semibold">Actual</th>
              <th className="py-2.5 px-3 font-semibold">Baseline</th>
              <th className="py-2.5 px-3 font-semibold">Variance</th>
              <th className="py-2.5 px-3 font-semibold">Contribution %</th>
              <th className="py-2.5 px-3 font-semibold">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {activeDecomp.slices.map((slice) => (
              <tr
                key={slice.sliceName}
                className={
                  slice.isPrimaryContributor
                    ? "bg-red-50/50 font-medium text-slate-900"
                    : "hover:bg-slate-50"
                }
              >
                <td className="py-2.5 px-3 flex items-center gap-1.5">
                  {slice.isPrimaryContributor && (
                    <span className="h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                  )}
                  <span>{slice.sliceName}</span>
                </td>
                <td className="py-2.5 px-3">₹{slice.actualValue.toFixed(2)} Cr</td>
                <td className="py-2.5 px-3 text-slate-500">
                  ₹{slice.baselineValue.toFixed(2)} Cr
                </td>
                <td
                  className={`py-2.5 px-3 font-semibold ${
                    slice.differenceValue < 0 ? "text-red-600" : "text-emerald-600"
                  }`}
                >
                  {slice.differenceValue >= 0 ? "+" : ""}
                  {slice.differencePercent.toFixed(1)}%
                </td>
                <td className="py-2.5 px-3 font-bold">
                  {slice.contributionPercent.toFixed(2)}%
                </td>
                <td className="py-2.5 px-3">
                  {slice.isPrimaryContributor ? (
                    <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      Primary Driver
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400">Secondary</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
