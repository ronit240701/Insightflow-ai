"use client";

import React, { useState } from "react";
import {
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertOctagon,
  ShieldCheck,
  TrendingDown,
  Clock,
  Network,
  Info,
} from "lucide-react";
import { HypothesisResult } from "@/lib/types";

interface HypothesisListProps {
  hypotheses: HypothesisResult[];
}

export function HypothesisList({ hypotheses }: HypothesisListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    hypotheses[0]?.id || null
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-amber-500" />
            <h3 className="text-sm font-bold text-slate-900">
              Why Did It Change? Ranked Hypotheses
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Multi-signal scoring combining temporal proximity, metric correlations, and cross-source confirmation
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {hypotheses.length} Candidate Causes
        </span>
      </div>

      {/* List */}
      <div className="mt-5 space-y-4">
        {hypotheses.map((h) => {
          const isExpanded = expandedId === h.id;
          const isTopRank = h.rank === 1;

          return (
            <div
              key={h.id}
              className={`overflow-hidden rounded-xl border transition-all ${
                isTopRank
                  ? "border-blue-200 bg-gradient-to-b from-blue-50/40 to-white shadow-sm"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              {/* Card Header Row */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : h.id)}
                className="flex cursor-pointer items-start justify-between p-4.5 gap-4"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      isTopRank
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    #{h.rank}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900">{h.title}</h4>
                      {isTopRank && (
                        <span className="rounded bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                          Leading Cause
                        </span>
                      )}
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                          h.status === "VALIDATED"
                            ? "bg-emerald-100 text-emerald-800"
                            : h.status === "PLAUSIBLE"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {h.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {h.description}
                    </p>
                  </div>
                </div>

                {/* Right: Confidence Score */}
                <div className="flex shrink-0 items-center gap-4">
                  <div className="text-right">
                    <div className="text-[10px] font-semibold uppercase text-slate-400">
                      Confidence
                    </div>
                    <div
                      className={`text-lg font-black ${
                        h.confidenceScore >= 80
                          ? "text-blue-600"
                          : h.confidenceScore >= 60
                          ? "text-indigo-600"
                          : "text-slate-400"
                      }`}
                    >
                      {h.confidenceScore}%
                    </div>
                  </div>

                  <button className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded Detailed Reasoning & Sub-scores */}
              {isExpanded && (
                <div className="border-t border-slate-100 bg-slate-50/60 p-4.5 space-y-4">
                  {/* Why Ranks First */}
                  {h.whyRanksFirst && (
                    <div className="rounded-xl border border-blue-100 bg-blue-50/80 p-3 text-xs text-blue-900">
                      <div className="flex items-center gap-2 font-bold">
                        <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                        <span>Why This Hypothesis Ranks #1:</span>
                      </div>
                      <p className="mt-1 text-[11px] text-blue-800 leading-relaxed">
                        {h.whyRanksFirst}
                      </p>
                    </div>
                  )}

                  {/* Multi-Signal Mathematical Sub-scores */}
                  <div>
                    <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Scoring Dimensions Breakdown
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                        <div className="text-[10px] text-slate-400">Evidence Strength</div>
                        <div className="mt-0.5 text-xs font-bold text-slate-900">
                          {h.evidenceStrength}/100
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${h.evidenceStrength}%` }}
                          />
                        </div>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                        <div className="text-[10px] text-slate-400">Temporal Alignment</div>
                        <div className="mt-0.5 text-xs font-bold text-slate-900">
                          {h.temporalAlignment}/100
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: `${h.temporalAlignment}%` }}
                          />
                        </div>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                        <div className="text-[10px] text-slate-400">Metric Correlation</div>
                        <div className="mt-0.5 text-xs font-bold text-slate-900">
                          {h.metricCorrelation}/100
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: `${h.metricCorrelation}%` }}
                          />
                        </div>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                        <div className="text-[10px] text-slate-400">Cross-Source Validation</div>
                        <div className="mt-0.5 text-xs font-bold text-slate-900">
                          {h.crossSourceScore}/100
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-purple-500 rounded-full"
                            style={{ width: `${h.crossSourceScore}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contradictory Evidence & Edge checks */}
                  {h.contradictorySignals && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs text-amber-900">
                      <div className="flex items-center gap-1.5 font-bold">
                        <AlertOctagon className="h-3.5 w-3.5 text-amber-600" />
                        <span>Contradictory Signals / Edge Boundary:</span>
                      </div>
                      <p className="mt-1 text-[11px] text-amber-800 leading-relaxed">
                        {h.contradictorySignals}
                      </p>
                    </div>
                  )}

                  {/* Affected Dimensions */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                    <span className="text-[11px] font-semibold text-slate-500">
                      Affected Dimensions:
                    </span>
                    {h.affectedDimensions.map((dim) => (
                      <span
                        key={dim}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 shadow-2xs"
                      >
                        {dim}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
