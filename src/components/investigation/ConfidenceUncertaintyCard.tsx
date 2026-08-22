"use client";

import React from "react";
import { ShieldAlert, CheckCircle, AlertTriangle, HelpCircle, Info } from "lucide-react";

interface ConfidenceUncertaintyCardProps {
  confidenceScore: number;
  uncertaintyNotes: string;
  causalAssessment: string;
}

export function ConfidenceUncertaintyCard({
  confidenceScore,
  uncertaintyNotes,
  causalAssessment,
}: ConfidenceUncertaintyCardProps) {
  const uncertaintyItems = uncertaintyNotes
    .split("\n")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Confidence & Known Uncertainties
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Enterprise trust framework: Distinguishing probabilistic confidence from empirical certainty
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Composite Confidence:</span>
          <span className="rounded-full bg-blue-600 px-3 py-0.5 text-xs font-bold text-white shadow-sm shadow-blue-500/20">
            {confidenceScore}%
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Left: What the AI Knows & Causal Assessment */}
        <div className="space-y-4 rounded-xl border border-emerald-100 bg-emerald-50/40 p-4.5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
            <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>Multi-Signal Corroboration (What We Know)</span>
          </div>

          <p className="text-xs text-emerald-950 leading-relaxed">
            {causalAssessment}
          </p>

          <div className="space-y-2 border-t border-emerald-200/60 pt-3 text-[11px] text-emerald-900">
            <div className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
              <span>
                <strong>Temporal Alignment:</strong> Failure spike occurred within 15 mins of Release v4.2.0.
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
              <span>
                <strong>Dimensional Specificity:</strong> Disproportionately concentrated on Mobile Credit Card flows in West Region.
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
              <span>
                <strong>Cross-System Match:</strong> Support ticket error codes (ERR_3DS2_TOKEN_INVALID) match tokenizer adapter changes.
              </span>
            </div>
          </div>
        </div>

        {/* Right: Known Uncertainties & Missing Data */}
        <div className="space-y-4 rounded-xl border border-amber-100 bg-amber-50/40 p-4.5">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <span>Boundaries & Remaining Uncertainties (What We Don't Know)</span>
          </div>

          <div className="space-y-2.5 text-xs text-amber-950">
            {uncertaintyItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-[11px] leading-relaxed">
                <span className="mt-0.5 font-bold text-amber-700 shrink-0">#{idx + 1}</span>
                <span>{item.replace(/^[0-9]+\.\s*/, "")}</span>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-amber-200 bg-white p-3 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <Info className="h-3.5 w-3.5 text-amber-600" />
              <span>Governance Principle:</span>
            </div>
            <p className="mt-0.5 leading-relaxed text-slate-500">
              AI suggests remediation hypotheses. Final operational action requires human approval and engineering verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
