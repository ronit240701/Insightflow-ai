"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, ShieldAlert, Zap, Clock } from "lucide-react";
import { AnomalyRecord } from "@/lib/types";

interface ActiveAlertsProps {
  anomalies: (AnomalyRecord & { investigationId?: string | null })[];
}

export function ActiveAlerts({ anomalies }: ActiveAlertsProps) {
  if (!anomalies.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <ShieldAlert className="h-4 w-4 text-emerald-500" />
          <span>Active KPI Anomalies</span>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          All systems nominal. No statistical deviations exceeding 3-sigma thresholds.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100 text-red-600">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Active KPI Alerts</h3>
            <p className="text-xs text-slate-500">
              Statistical deviations requiring root cause isolation
            </p>
          </div>
        </div>
        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700">
          {anomalies.length} Critical
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {anomalies.map((a) => (
          <div
            key={a.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-red-100 bg-red-50/40 p-4 transition hover:bg-red-50/80 md:flex-row md:items-center"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">{a.kpiName}</span>
                <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  Score: {a.anomalyScore}/100
                </span>
                <span className="text-[11px] font-semibold text-red-700">
                  {a.differencePercent.toFixed(1)}% vs Expected
                </span>
              </div>
              <p className="text-xs text-slate-600">{a.description}</p>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <Clock className="h-3 w-3" />
                <span>Detected: {new Date(a.detectedAt).toLocaleTimeString()}</span>
              </div>
            </div>

            <Link
              href={
                a.investigationId
                  ? `/investigations/${a.investigationId}`
                  : `/investigations?kpi=${a.kpiName}`
              }
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700"
            >
              <Zap className="h-3.5 w-3.5 fill-current" />
              <span>Launch Investigation</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
