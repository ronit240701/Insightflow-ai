"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  FileText,
  SlidersHorizontal,
  Bot,
  MessageSquare,
  Share2,
  Printer,
  TrendingDown,
  Layers,
  Network,
  Clock,
  User,
  CheckCircle,
  ExternalLink,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { ActualVsExpectedChart } from "@/components/investigation/ActualVsExpectedChart";
import { DecompositionWaterfall } from "@/components/investigation/DecompositionWaterfall";
import { HypothesisList } from "@/components/investigation/HypothesisList";
import { EvidenceGraph } from "@/components/investigation/EvidenceGraph";
import { EvidenceCards } from "@/components/investigation/EvidenceCards";
import { ConfidenceUncertaintyCard } from "@/components/investigation/ConfidenceUncertaintyCard";
import { RecommendationApprovalCard } from "@/components/investigation/RecommendationApprovalCard";
import { AuditTimeline } from "@/components/investigation/AuditTimeline";
import { AskInsightFlowDrawer } from "@/components/investigation/AskInsightFlowDrawer";
import { FeedbackWidget } from "@/components/investigation/FeedbackWidget";
import { InvestigationDetail } from "@/lib/types";

export default function InvestigationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [investigation, setInvestigation] = useState<InvestigationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAskDrawerOpen, setIsAskDrawerOpen] = useState(false);

  const fetchInvestigation = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/investigations/${id}`);
      const json = await res.json();
      if (json.success && json.data) {
        setInvestigation(json.data);
      }
    } catch (err) {
      console.error("Error loading investigation:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchInvestigation();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <div className="flex flex-1 flex-col pl-64">
          <Navbar />
          <div className="flex flex-1 items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-slate-500">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
              <span className="text-xs font-semibold">Loading Root Cause Investigation...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!investigation) {
    return (
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <div className="flex flex-1 flex-col pl-64">
          <Navbar />
          <div className="flex flex-1 items-center justify-center p-8">
            <div className="text-center space-y-3">
              <h2 className="text-base font-bold text-slate-800">Investigation Not Found</h2>
              <p className="text-xs text-slate-500">The requested investigation record does not exist.</p>
              <Link
                href="/dashboard"
                className="inline-block rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col pl-64">
        {/* Top Navbar */}
        <Navbar />

        <main className="flex-1 space-y-8 p-8 max-w-7xl">
          {/* Breadcrumbs & Navigation */}
          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Executive Dashboard</span>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                href="/simulator"
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-blue-600" />
                <span>Simulate ROI</span>
              </Link>

              <Link
                href="/reports"
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
              >
                <FileText className="h-3.5 w-3.5 text-slate-600" />
                <span>Executive PDF</span>
              </Link>

              <button
                onClick={() => setIsAskDrawerOpen(true)}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:from-blue-700 hover:to-indigo-700"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ask InsightFlow Copilot</span>
              </button>
            </div>
          </div>

          {/* KPI Incident Header Banner */}
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700 border border-red-200">
                    SEVERITY: {investigation.anomaly.severity}
                  </span>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700 border border-blue-200">
                    Confidence: {investigation.confidenceScore}%
                  </span>
                  <span className="text-xs text-slate-400">
                    • Anomaly Score: <strong>{investigation.anomaly.anomalyScore}/100</strong>
                  </span>
                </div>

                <h1 className="text-2xl font-black tracking-tight text-slate-900">
                  {investigation.title}
                </h1>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {investigation.summary}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-slate-500">
                  <div>
                    Investigated KPI: <strong className="text-slate-800">{investigation.kpiName}</strong>
                  </div>
                  <span>•</span>
                  <div>
                    Lead Analyst: <strong className="text-slate-800">{investigation.analystName}</strong>
                  </div>
                  <span>•</span>
                  <div>
                    Completed: <strong className="text-slate-800">{new Date(investigation.startedAt).toLocaleTimeString()}</strong>
                  </div>
                </div>
              </div>

              {/* Leading Cause Callout Box */}
              <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 shrink-0 lg:w-72">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                  Isolated Leading Cause
                </span>
                <div className="mt-1 text-xs font-bold text-slate-900 leading-snug">
                  {investigation.leadingCause}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-blue-200/60 pt-2 text-[10px] text-blue-900">
                  <span>Cross-Source Match</span>
                  <strong className="text-blue-700">5 Systems Confirmed</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Section 1: What Changed? Actual vs Expected Trend */}
          <section id="section-what-changed">
            <ActualVsExpectedChart
              data={investigation.actualVsExpectedTrend}
              kpiName={investigation.kpiName}
              unit={investigation.kpiUnit}
              format={investigation.kpiFormat}
            />
          </section>

          {/* Section 2: Where Did It Change? Dimensional Decomposition Waterfall */}
          <section id="section-where-changed">
            <DecompositionWaterfall decompositions={investigation.decompositions} />
          </section>

          {/* Section 3: Why Did It Change? Ranked Hypotheses */}
          <section id="section-why-changed">
            <HypothesisList hypotheses={investigation.hypotheses} />
          </section>

          {/* Section 4: Interactive Visual Evidence Graph */}
          <section id="section-evidence-graph">
            <EvidenceGraph />
          </section>

          {/* Section 5: Evidence-First AI Proof Cards & Citations */}
          <section id="section-evidence-cards">
            <EvidenceCards evidenceList={investigation.allEvidence} />
          </section>

          {/* Section 6: Confidence & Known Uncertainties */}
          <section id="section-uncertainty">
            <ConfidenceUncertaintyCard
              confidenceScore={investigation.confidenceScore}
              uncertaintyNotes={investigation.uncertaintyNotes}
              causalAssessment={investigation.causalAssessment}
            />
          </section>

          {/* Section 7: What Should We Do? Human-in-the-Loop Decision Center */}
          <section id="section-recommendations">
            <RecommendationApprovalCard
              recommendations={investigation.recommendations}
              onActionUpdated={fetchInvestigation}
            />
          </section>

          {/* Section 8: Audit Trail & Timeline */}
          <section id="section-audit-trail">
            <AuditTimeline events={investigation.auditTimeline} />
          </section>

          {/* Section 9: Analyst Feedback Loop */}
          <section id="section-feedback">
            <FeedbackWidget investigationId={investigation.id} />
          </section>
        </main>
      </div>

      {/* "Ask InsightFlow" Floating / Slide-out Drawer */}
      <AskInsightFlowDrawer
        investigationId={investigation.id}
        kpiName={investigation.kpiName}
        isOpen={isAskDrawerOpen}
        onClose={() => setIsAskDrawerOpen(false)}
      />
    </div>
  );
}
