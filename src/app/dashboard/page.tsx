"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  AlertTriangle,
  Play,
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  ArrowRight,
  RefreshCw,
  Search,
  DollarSign,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { ActiveAlerts } from "@/components/dashboard/ActiveAlerts";
import { PendingActionsWidget } from "@/components/dashboard/PendingActionsWidget";
import { DemoInvestigationModal } from "@/components/dashboard/DemoInvestigationModal";
import { KpiSummary, AnomalyRecord } from "@/lib/types";

export default function DashboardPage() {
  const [kpis, setKpis] = useState<KpiSummary[]>([]);
  const [anomalies, setAnomalies] = useState<AnomalyRecord[]>([]);
  const [recentInvestigations, setRecentInvestigations] = useState<any[]>([]);
  const [pendingActions, setPendingActions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDemoModal, setShowDemoModal] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [kpiRes, anomalyRes, invRes, actRes] = await Promise.all([
        fetch("/api/kpis"),
        fetch("/api/anomalies"),
        fetch("/api/investigations"),
        fetch("/api/actions"),
      ]);

      const [kpiData, anomalyData, invData, actData] = await Promise.all([
        kpiRes.json(),
        anomalyRes.json(),
        invRes.json(),
        actRes.json(),
      ]);

      if (kpiData.success) setKpis(kpiData.data);
      if (anomalyData.success) setAnomalies(anomalyData.data);
      if (invData.success) setRecentInvestigations(invData.data);
      if (actData.success) {
        setPendingActions(
          actData.data.filter((a: any) => a.status === "PENDING_APPROVAL").slice(0, 3)
        );
      }
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const activeInvestigationId = recentInvestigations[0]?.id || null;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col pl-64">
        {/* Top Navbar */}
        <Navbar onRunDemo={() => setShowDemoModal(true)} />

        <main className="flex-1 space-y-6 p-8">
          {/* Executive Overview Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  Executive Briefing
                </span>
                <span className="text-xs text-slate-400">• Updated Live</span>
              </div>
              <h1 className="mt-1 text-xl font-black text-slate-900 tracking-tight">
                Enterprise KPI Health & Anomaly Command Center
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Continuous autonomous monitoring across 7 core metrics, Snowflake DW transactions, CI/CD releases, and CRM signals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={fetchDashboardData}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                <span>Sync Telemetry</span>
              </button>

              <button
                onClick={() => setShowDemoModal(true)}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-600/20 transition hover:from-blue-700 hover:to-indigo-700"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Run Demo Investigation</span>
              </button>
            </div>
          </div>

          {/* Business Impact / Revenue at Risk Banner */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50/60 to-white p-5 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-red-700">
                Revenue at Risk
              </span>
              <div className="mt-2 text-2xl font-black text-red-600">
                ₹75.0 Lakh / day
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Driven by -8.2% drop in West region mobile checkouts
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/60 to-white p-5 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Simulated Recovery Upside
              </span>
              <div className="mt-2 text-2xl font-black text-emerald-700">
                +₹38.4 Lakh / week
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Estimated value upon deploying payment gateway fallback
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/60 to-white p-5 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                Investigation Velocity
              </span>
              <div className="mt-2 text-2xl font-black text-blue-700">
                &lt; 60 Seconds
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Root cause isolated across 5 enterprise data sources
              </p>
            </div>
          </div>

          {/* Active Alerts & Critical Anomalies */}
          <ActiveAlerts
            anomalies={anomalies.map((a) => ({
              ...a,
              investigationId: activeInvestigationId,
            }))}
          />

          {/* Monitored KPIs Grid */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Monitored Executive KPIs
                </h2>
                <p className="text-xs text-slate-500">
                  Real-time actuals, baseline deviation envelopes, and 14-day sparklines
                </p>
              </div>
              <Link
                href="/kpis"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                View Full Catalog →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {kpis.map((kpi) => (
                <KpiCard
                  key={kpi.id}
                  id={kpi.id}
                  name={kpi.name}
                  code={kpi.code}
                  unit={kpi.unit}
                  format={kpi.format}
                  currentValue={kpi.currentValue}
                  previousValue={kpi.previousValue}
                  changePercent={kpi.changePercent}
                  currentAnomalyScore={kpi.currentAnomalyScore}
                  status={kpi.status}
                  sparklineData={kpi.sparklineData}
                  investigationId={kpi.code === "REVENUE" ? activeInvestigationId : null}
                />
              ))}
            </div>
          </div>

          {/* Two Columns: Recent Investigations & Pending Actions */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Recent Investigations */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Recent Investigations
                    </h3>
                    <p className="text-xs text-slate-500">
                      Automated root cause decompositions and confidence scores
                    </p>
                  </div>
                </div>
                <Link
                  href="/investigations"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  View All
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {recentInvestigations.map((inv) => (
                  <Link
                    key={inv.id}
                    href={`/investigations/${inv.id}`}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-blue-200 hover:bg-blue-50/30 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">
                          {inv.title}
                        </span>
                        <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                          {inv.confidenceScore}% Conf
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {inv.summary}
                      </p>
                      <div className="text-[10px] text-slate-400">
                        Leading Cause: <strong className="text-slate-700">{inv.leadingCause}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 text-xs font-semibold text-blue-600">
                      <span>Deep Dive</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right: Pending Human Approvals Widget */}
            <div className="lg:col-span-5">
              <PendingActionsWidget initialActions={pendingActions} />
            </div>
          </div>
        </main>
      </div>

      {/* Live Demo Modal */}
      <DemoInvestigationModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </div>
  );
}
