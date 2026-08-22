"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  Network,
  CheckCircle2,
  AlertTriangle,
  Play,
  TrendingDown,
  Lock,
  Search,
  SlidersHorizontal,
  ChevronRight,
  Database,
  Building2,
} from "lucide-react";
import { DemoInvestigationModal } from "@/components/dashboard/DemoInvestigationModal";

export default function LandingPage() {
  const router = useRouter();
  const [showDemoModal, setShowDemoModal] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950/80 px-6 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-md shadow-blue-500/20">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base font-bold tracking-tight text-white">
              InsightFlow
            </span>
            <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-[10px] font-bold text-blue-400">
              AI
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300 md:flex">
          <a href="#decision-gap" className="transition hover:text-white">
            The Decision Gap
          </a>
          <a href="#how-it-works" className="transition hover:text-white">
            Workflow: Detect → Explain → Act
          </a>
          <a href="#features" className="transition hover:text-white">
            Enterprise Value
          </a>
          <Link
            href="/dashboard"
            className="transition hover:text-white"
          >
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowDemoModal(true)}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-600/20 transition hover:from-blue-500 hover:to-indigo-500 hover:scale-102"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Launch Live Demo</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24 text-center">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/60 px-3.5 py-1.5 text-xs font-semibold text-blue-300 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            <span>Enterprise AI KPI Investigation Copilot</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl sm:leading-tight">
            From KPI Alerts to <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-teal-300 bg-clip-text text-transparent">
              Confident Business Decisions
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base text-slate-400 leading-relaxed">
            InsightFlow AI investigates business anomalies, connects evidence across enterprise data warehouses, explains the most likely causes, and recommends what to do next — with humans always in control.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setShowDemoModal(true)}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 hover:scale-102"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Run Demo Investigation</span>
            </button>

            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              <span>Explore Executive Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Trust Pills */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-8 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Evidence-First AI</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Human-in-the-Loop</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Auditable Reasoning</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Uncertainty-Aware</span>
            </div>
          </div>
        </div>

        {/* Hero Interactive Preview Card */}
        <div className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-md text-left">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-3 w-3 rounded-full bg-red-500 animate-pulse" />
              <div>
                <span className="text-xs font-bold text-white">
                  Active Anomaly: Revenue Dropped 8.2% (₹8.40 Cr vs Expected ₹9.15 Cr)
                </span>
                <p className="text-[11px] text-slate-400">
                  Statistical significance: z-score 3.12 • Isolated in West Region / Mobile Channel
                </p>
              </div>
            </div>
            <Link
              href="/dashboard"
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-blue-500"
            >
              Open Live Deep-Dive
            </Link>
          </div>

          {/* Workflow Snapshot 3 Columns */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Step 1: Detect */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-red-400">
                <AlertTriangle className="h-4 w-4" />
                <span>1. DETECT</span>
              </div>
              <div className="text-sm font-bold text-white">
                Revenue Drop Isolated
              </div>
              <p className="text-xs text-slate-400">
                Statistical engine detects 8.2% drop outside 14-day rolling confidence band.
              </p>
              <div className="rounded bg-red-950/50 border border-red-800/40 p-2 text-[11px] font-mono text-red-300">
                West Region: -4.2% contribution
              </div>
            </div>

            {/* Step 2: Explain */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
                <Network className="h-4 w-4" />
                <span>2. EXPLAIN</span>
              </div>
              <div className="text-sm font-bold text-white">
                5-Source Evidence Match
              </div>
              <p className="text-xs text-slate-400">
                Checkout Release v4.2.0 triggered mobile payment errors (+41%) and support tickets (+33%).
              </p>
              <div className="rounded bg-blue-950/50 border border-blue-800/40 p-2 text-[11px] font-mono text-blue-300">
                Confidence: 87% (Lead Cause #1)
              </div>
            </div>

            {/* Step 3: Act */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span>3. ACT</span>
              </div>
              <div className="text-sm font-bold text-white">
                Human-Approved Recovery
              </div>
              <p className="text-xs text-slate-400">
                Revert mobile payment adapter to fallback connector and alert 3 enterprise accounts.
              </p>
              <div className="rounded bg-emerald-950/50 border border-emerald-800/40 p-2 text-[11px] font-mono text-emerald-300">
                Est. Recovery: +₹38.4L / week
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Decision Gap Section */}
      <section id="decision-gap" className="border-t border-slate-800 bg-slate-900/50 px-6 py-20">
        <div className="mx-auto max-w-5xl space-y-12">
          <div className="text-center space-y-3">
            <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400 border border-red-500/20">
              The Decision Gap
            </span>
            <h2 className="text-3xl font-black text-white sm:text-4xl">
              Traditional Dashboards Tell You <span className="text-red-400">What</span> Happened. <br />
              InsightFlow Explains <span className="text-blue-400">Why</span> and <span className="text-emerald-400">What to Do Next</span>.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Old Way */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Standard BI Dashboard
                </span>
                <span className="rounded bg-red-900/40 px-2 py-0.5 text-[10px] font-bold text-red-400">
                  Incomplete
                </span>
              </div>

              <div className="space-y-3 text-xs text-slate-400">
                <div className="rounded-lg bg-slate-900 p-3 text-slate-300 font-mono">
                  "Revenue dropped 8%."
                </div>
                <div className="space-y-2 text-slate-400">
                  <p className="flex items-center gap-2 text-red-400">
                    ✕ Is this normal variation or a crisis? (No statistical context)
                  </p>
                  <p className="flex items-center gap-2 text-red-400">
                    ✕ Which region or product caused it? (Requires hours of manual slicing)
                  </p>
                  <p className="flex items-center gap-2 text-red-400">
                    ✕ Did a recent release cause it? (Disconnected from CI/CD logs)
                  </p>
                  <p className="flex items-center gap-2 text-red-400">
                    ✕ What should the team do next? (Zero action guidance)
                  </p>
                </div>
              </div>
            </div>

            {/* InsightFlow Way */}
            <div className="rounded-2xl border border-blue-500/40 bg-gradient-to-b from-blue-950/40 to-slate-950 p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-blue-800/40 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  InsightFlow AI Copilot
                </span>
                <span className="rounded bg-emerald-900/40 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                  Enterprise Ready
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="rounded-lg bg-blue-950/80 border border-blue-800/60 p-3 text-blue-200 font-mono">
                  "Revenue dropped 8.2% due to Checkout Release v4.2.0 breaking mobile payment tokenization."
                </div>
                <div className="space-y-2 text-slate-300">
                  <p className="flex items-center gap-2 text-emerald-400 font-medium">
                    ✓ Statistical anomaly score: 78/100 (3-sigma breach)
                  </p>
                  <p className="flex items-center gap-2 text-emerald-400 font-medium">
                    ✓ Decomposed to West Region (-4.2%) and Mobile devices (-6.0%)
                  </p>
                  <p className="flex items-center gap-2 text-emerald-400 font-medium">
                    ✓ Correlated with 5 data sources (Analytics, Zendesk, CRM, Releases)
                  </p>
                  <p className="flex items-center gap-2 text-emerald-400 font-medium">
                    ✓ Actionable recommendations with Human-in-the-Loop approval
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Workflow: Detect -> Explain -> Act */}
      <section id="how-it-works" className="px-6 py-20">
        <div className="mx-auto max-w-5xl space-y-12">
          <div className="text-center space-y-3">
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-400 border border-blue-500/20">
              Complete Investigation Workflow
            </span>
            <h2 className="text-3xl font-black text-white sm:text-4xl">
              From Telemetry to Human-Approved Action
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/20 text-red-400 font-bold text-xs">
                01
              </div>
              <h3 className="text-sm font-bold text-white">1. Detect</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Statistical anomaly detection using rolling means, z-scores, IQR, and EWMA to flag 3-sigma deviations.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 font-bold text-xs">
                02
              </div>
              <h3 className="text-sm font-bold text-white">2. Decompose</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Multi-dimensional drilldowns across Region, Product, Segment, Device, and Payment to isolate primary contributors.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 font-bold text-xs">
                03
              </div>
              <h3 className="text-sm font-bold text-white">3. Explain</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Evidence-first AI links analytics, CI/CD deploy logs, Zendesk support tickets, and CRM risks into scored hypotheses.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5 space-y-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs">
                04
              </div>
              <h3 className="text-sm font-bold text-white">4. Act</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Simulate revenue upside with the What-If Engine and dispatch approved actions with full auditable governance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accenture Enterprise Alignment Callout */}
      <section id="features" className="border-t border-slate-800 bg-gradient-to-b from-slate-950 to-blue-950/40 px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-blue-800/40 bg-slate-900/80 p-8 md:p-12 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
                <Building2 className="h-4 w-4" />
                <span>Enterprise Decision Support for Accenture Clients</span>
              </div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">
                Built for Executive Credibility & Operational Velocity
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Reduces mean-time-to-root-cause (MTTR) from hours of manual ad-hoc SQL querying to under 60 seconds. Provides transparent reasoning, explicit known uncertainties, and strict Human-in-the-Loop approval before any system action is dispatched.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div className="font-bold text-white">90% Investigation Speedup</div>
                  <div className="text-slate-400 mt-0.5">Automated dimensional isolation</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div className="font-bold text-white">Zero Hallucination</div>
                  <div className="text-slate-400 mt-0.5">Strict multi-source evidence citations</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 shrink-0">
              <button
                onClick={() => setShowDemoModal(true)}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 hover:scale-102"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Launch Live Demo</span>
              </button>
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white"
              >
                <span>View Executive Dashboard</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">InsightFlow AI</span>
            <span>• From KPI Alerts to Confident Decisions</span>
          </div>
          <div>Accenture AI Hackathon Production Deployment</div>
        </div>
      </footer>

      {/* Live Demo Modal */}
      <DemoInvestigationModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </div>
  );
}
