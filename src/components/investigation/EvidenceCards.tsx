"use client";

import React, { useState } from "react";
import {
  FileText,
  Activity,
  GitCommit,
  MessageSquare,
  Building2,
  Database,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { EvidenceSignal, EvidenceSourceType } from "@/lib/types";

interface EvidenceCardsProps {
  evidenceList: EvidenceSignal[];
}

export function EvidenceCards({ evidenceList }: EvidenceCardsProps) {
  const [expandedRawId, setExpandedRawId] = useState<string | null>(null);

  const getSourceIcon = (source: EvidenceSourceType) => {
    switch (source) {
      case "PRODUCT_ANALYTICS":
        return <Activity className="h-4 w-4 text-red-500" />;
      case "RELEASES":
        return <GitCommit className="h-4 w-4 text-purple-500" />;
      case "SUPPORT_TICKETS":
        return <MessageSquare className="h-4 w-4 text-blue-500" />;
      case "CRM":
        return <Building2 className="h-4 w-4 text-cyan-500" />;
      case "WAREHOUSE":
        return <Database className="h-4 w-4 text-amber-500" />;
      default:
        return <FileText className="h-4 w-4 text-slate-500" />;
    }
  };

  const getSourceBadge = (source: EvidenceSourceType) => {
    switch (source) {
      case "PRODUCT_ANALYTICS":
        return "bg-red-50 text-red-700 border-red-200";
      case "RELEASES":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "SUPPORT_TICKETS":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "CRM":
        return "bg-cyan-50 text-cyan-700 border-cyan-200";
      case "WAREHOUSE":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <h3 className="text-sm font-bold text-slate-900">
              Evidence-First AI Proof & Citations
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Every conclusion backed by auditable data warehouse records and enterprise telemetry
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
          {evidenceList.length} Verified Sources
        </span>
      </div>

      {/* Cards Grid */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {evidenceList.map((ev, index) => {
          const isRawOpen = expandedRawId === ev.id;

          return (
            <div
              key={ev.id || index}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4.5 transition-all hover:border-slate-300 hover:shadow-sm"
            >
              <div>
                {/* Top Source Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getSourceIcon(ev.source)}
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${getSourceBadge(
                        ev.source
                      )}`}
                    >
                      {ev.source.replace("_", " ")}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">
                    Confidence: <strong className="text-slate-700">{ev.confidence}%</strong>
                  </span>
                </div>

                {/* Evidence Title */}
                <h4 className="mt-3 text-xs font-bold text-slate-900 leading-snug">
                  {ev.title}
                </h4>

                {/* Metric Delta Badge if exists */}
                {ev.metricChange && (
                  <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-1 text-xs">
                    <span className="text-slate-500">{ev.metricName}:</span>
                    <strong
                      className={
                        ev.deltaPercent && ev.deltaPercent > 0
                          ? "text-red-600 font-bold"
                          : "text-blue-600 font-bold"
                      }
                    >
                      {ev.metricChange}
                    </strong>
                  </div>
                )}

                {/* Description */}
                {ev.description && (
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {ev.description}
                  </p>
                )}
              </div>

              {/* Footer Citation & Raw Toggle */}
              <div className="mt-4 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-500 font-mono">
                    <Tag className="h-3 w-3 text-slate-400 shrink-0" />
                    <span className="truncate max-w-[200px]" title={ev.citationRef}>
                      {ev.citationRef}
                    </span>
                  </div>

                  <button
                    onClick={() => setExpandedRawId(isRawOpen ? null : ev.id)}
                    className="flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>{isRawOpen ? "Hide Record" : "View Record"}</span>
                    {isRawOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </button>
                </div>

                {/* Raw Record Drawer */}
                {isRawOpen && (
                  <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-900 p-2.5 text-[10px] font-mono text-slate-200 overflow-x-auto">
                    <div className="text-slate-400 mb-1">// Underlying System Payload:</div>
                    <pre>{JSON.stringify(ev.rawData || { citation: ev.citationRef, timestamp: ev.timestamp }, null, 2)}</pre>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
