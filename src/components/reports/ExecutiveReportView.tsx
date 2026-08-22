"use client";

import React from "react";
import {
  Printer,
  Download,
  ShieldCheck,
  Sparkles,
  Building2,
  Calendar,
  Layers,
  FileText,
  AlertTriangle,
  TrendingDown,
  CheckCircle2,
} from "lucide-react";
import { InvestigationDetail } from "@/lib/types";

interface ExecutiveReportViewProps {
  investigation: InvestigationDetail;
}

export function ExecutiveReportView({ investigation }: ExecutiveReportViewProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        ["KPI Incident Report", "InsightFlow AI Executive Summary"],
        ["Incident Title", investigation.title],
        ["KPI", investigation.kpiName],
        ["Actual Value", `₹${(investigation.anomaly.actualValue / 10000000).toFixed(2)} Cr`],
        ["Expected Baseline", `₹${(investigation.anomaly.baselineValue / 10000000).toFixed(2)} Cr`],
        ["Variance", `${investigation.anomaly.differencePercent.toFixed(1)}%`],
        ["Anomaly Score", `${investigation.anomaly.anomalyScore}/100`],
        ["Leading Cause", investigation.leadingCause],
        ["Confidence", `${investigation.confidenceScore}%`],
        ["Recommended Action", investigation.recommendations[0]?.title || ""],
        ["Estimated Impact", investigation.recommendations[0]?.estimatedImpact || ""],
      ]
        .map((e) => e.map((x) => `"${x}"`).join(","))
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `InsightFlow_Executive_Report_${investigation.kpiCode}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const leadHypothesis = investigation.hypotheses[0];

  return (
    <div className="space-y-6">
      {/* Action Header Controls (Hidden on Print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4.5 shadow-sm">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Executive Briefing & Governance Report
          </h2>
          <p className="text-xs text-slate-500">
            One-page C-level briefing document with verified evidence citations and action rationale
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Executive Report Card */}
      <div className="rounded-3xl border border-slate-300 bg-white p-8 shadow-md text-slate-900 print:border-none print:shadow-none print:p-0">
        {/* Document Header */}
        <div className="flex items-start justify-between border-b-2 border-slate-900 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                INSIGHTFLOW AI
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Accenture Enterprise Decision Support
              </span>
            </div>
            <h1 className="mt-2 text-xl font-black tracking-tight text-slate-900">
              Executive Incident Brief: {investigation.kpiName} Variance
            </h1>
            <p className="text-xs text-slate-600">
              Incident Ref: {investigation.id} • Generated: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
            </p>
          </div>

          <div className="text-right space-y-1">
            <div className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-black text-red-800 border border-red-200">
              SEVERITY: {investigation.anomaly.severity}
            </div>
            <div className="text-xs text-slate-500">
              Lead Analyst: <strong className="text-slate-800">{investigation.analystName}</strong>
            </div>
          </div>
        </div>

        {/* 4 Summary Stat Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Reported Impact
            </span>
            <div className="mt-1 text-lg font-black text-red-600">
              {investigation.anomaly.differencePercent.toFixed(1)}% Decline
            </div>
            <div className="text-[11px] text-slate-500">
              Actual: ₹{(investigation.anomaly.actualValue / 10000000).toFixed(2)} Cr vs ₹{(investigation.anomaly.baselineValue / 10000000).toFixed(2)} Cr
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Leading Cause
            </span>
            <div className="mt-1 text-xs font-bold text-slate-900 leading-snug">
              Checkout Release v4.2.0
            </div>
            <div className="text-[11px] text-slate-500">
              Mobile 3DS2 Tokenizer Error
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Confidence Score
            </span>
            <div className="mt-1 text-lg font-black text-blue-600">
              {investigation.confidenceScore}%
            </div>
            <div className="text-[11px] text-slate-500">
              5 Independent Signals
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              Projected Recovery
            </span>
            <div className="mt-1 text-lg font-black text-emerald-700">
              +₹38.4 Lakh / wk
            </div>
            <div className="text-[11px] text-emerald-800">
              Upon Gateway Fallback
            </div>
          </div>
        </div>

        {/* Executive Summary Narrative */}
        <div className="mt-6 space-y-2 rounded-2xl border border-slate-200 bg-slate-50/40 p-5">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Executive Summary
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            {investigation.summary}
          </p>
        </div>

        {/* Two Columns: Evidence & Recommended Actions */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: Corroborating Signals */}
          <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Key Corroborating Evidence</span>
            </h3>

            <div className="space-y-2 text-xs text-slate-700">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <strong className="text-slate-900">[Product Analytics]</strong> Mobile payment failure rate surged from 3.1% to 12.8% (+41% relative error surge).
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <strong className="text-slate-900">[Deploy Log]</strong> Checkout Service v4.2.0 deployed at 08:15 UTC, exactly 15 minutes before the anomaly.
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <strong className="text-slate-900">[Zendesk Support]</strong> 10+ critical tickets logged reporting ERR_3DS2_TOKEN_INVALID on iOS Safari.
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <strong className="text-slate-900">[Salesforce CRM]</strong> Apex Global Tech & Zenith Logistics renewals failed; ₹1.02 Cr at risk.
              </div>
            </div>
          </div>

          {/* Right: Prescribed Actions */}
          <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              <span>Prescribed Interventions</span>
            </h3>

            <div className="space-y-2.5 text-xs">
              {investigation.recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-lg border border-slate-200 p-3 bg-white space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{rec.title}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-700">
                      {rec.suggestedOwner}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">{rec.description}</p>
                  <div className="text-[10px] font-bold text-emerald-700">
                    Impact: {rec.estimatedImpact}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Known Boundaries & Uncertainties */}
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/40 p-4.5">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-950">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <span>Boundaries & Known Uncertainties (Enterprise Governance)</span>
          </div>
          <p className="mt-1.5 text-xs text-amber-900 leading-relaxed">
            {investigation.uncertaintyNotes}
          </p>
        </div>

        {/* Sign-off & Signatures Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between border-t border-slate-200 pt-6 text-xs text-slate-500">
          <div>
            <div>System: <strong>InsightFlow AI Reasoning Engine v1.0</strong></div>
            <div>Verification: <strong>Hash #9f82c40-enterprise-verified</strong></div>
          </div>
          <div className="text-right">
            <div>Executive Sign-off: ___________________________</div>
            <div className="text-[10px] mt-0.5">Marcus Vance, SVP Enterprise Operations</div>
          </div>
        </div>
      </div>
    </div>
  );
}
