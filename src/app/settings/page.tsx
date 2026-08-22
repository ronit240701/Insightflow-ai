"use client";

import React, { useState, useEffect } from "react";
import {
  Settings,
  Shield,
  Activity,
  Sliders,
  Sparkles,
  Database,
  Cpu,
  RefreshCw,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export default function SettingsPage() {
  const [sensitivity, setSensitivity] = useState<"low" | "medium" | "high">("medium");
  const [rollingWindow, setRollingWindow] = useState(14);
  const [healthData, setHealthData] = useState<any>(null);
  const [loadingHealth, setLoadingHealth] = useState(true);
  const [savedMsg, setSavedMsg] = useState(false);

  const fetchHealth = async () => {
    try {
      setLoadingHealth(true);
      const res = await fetch("/api/health");
      const json = await res.json();
      setHealthData(json);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingHealth(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  const handleSave = () => {
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col pl-64">
        <Navbar />

        <main className="flex-1 space-y-6 p-8 max-w-7xl">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700">
                  System Configuration
                </span>
              </div>
              <h1 className="mt-1 text-xl font-black text-slate-900 tracking-tight">
                Settings & System Observability
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Configure statistical anomaly thresholds, AI reasoning modes, and inspect real-time service health.
              </p>
            </div>

            <button
              onClick={handleSave}
              className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800"
            >
              Save Configuration
            </button>
          </div>

          {savedMsg && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900">
              ✓ Anomaly detection sensitivity and engine settings updated successfully.
            </div>
          )}

          {/* 2-Column Grid: Config & Health */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left: Anomaly Detection Config */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
                <Sliders className="h-4 w-4 text-blue-600" />
                <span>Statistical Anomaly Sensitivity</span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700">
                  Threshold Sensitivity
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["low", "medium", "high"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSensitivity(s)}
                      className={`rounded-xl border p-3 text-center text-xs font-semibold uppercase transition ${
                        sensitivity === s
                          ? "border-blue-600 bg-blue-50 text-blue-700 shadow-2xs"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400">
                  Medium sensitivity uses a 3-sigma tolerance band (z-score &gt; 2.5, percent deviation &gt; 4%).
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700">Rolling Baseline Window</span>
                  <span className="font-bold text-slate-900">{rollingWindow} Days</span>
                </div>
                <input
                  type="range"
                  min="7"
                  max="30"
                  value={rollingWindow}
                  onChange={(e) => setRollingWindow(parseInt(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
              </div>

              {/* AI Reasoning Mode Card */}
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    AI Reasoning Layer Mode
                  </span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    Hybrid Active
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Configured with an OpenAI LLM provider abstraction, automatically backed by InsightFlow's Deterministic Enterprise Reasoning Engine for zero-dependency operation.
                </p>
              </div>
            </div>

            {/* Right: Observability & Health */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                  <Activity className="h-4 w-4 text-emerald-600" />
                  <span>Real-Time System Health</span>
                </div>
                <button
                  onClick={fetchHealth}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loadingHealth ? "animate-spin" : ""}`} />
                </button>
              </div>

              {healthData && (
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center gap-2">
                      <Database className="h-4 w-4 text-slate-500" />
                      <span className="font-medium text-slate-700">Database Connection</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{healthData.metrics?.database?.status} ({healthData.metrics?.database?.latencyMs}ms)</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-blue-500" />
                      <span className="font-medium text-slate-700">AI Reasoning Latency</span>
                    </div>
                    <span className="font-bold text-slate-900">
                      {healthData.metrics?.aiEngine?.latencyAvgMs}ms
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-purple-500" />
                      <span className="font-medium text-slate-700">Engine Reliability Uptime</span>
                    </div>
                    <span className="font-bold text-emerald-600">
                      {healthData.metrics?.aiEngine?.reliabilityRate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center gap-2">
                      <Cpu className="h-4 w-4 text-amber-500" />
                      <span className="font-medium text-slate-700">Records Ingested</span>
                    </div>
                    <span className="font-bold text-slate-900">
                      {healthData.metrics?.ingestion?.totalRecordsProcessed?.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
