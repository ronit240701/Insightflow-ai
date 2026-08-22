"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  SearchCode,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Clock,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { DemoInvestigationModal } from "@/components/dashboard/DemoInvestigationModal";

export default function InvestigationsListPage() {
  const [investigations, setInvestigations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [showDemoModal, setShowDemoModal] = useState(false);

  const fetchInvestigations = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/investigations");
      const json = await res.json();
      if (json.success && json.data) {
        setInvestigations(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvestigations();
  }, []);

  const filtered = investigations.filter((inv) => {
    const matchesSearch =
      inv.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.kpiName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.leadingCause.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "ALL" ? true : inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col pl-64">
        <Navbar onRunDemo={() => setShowDemoModal(true)} />

        <main className="flex-1 space-y-6 p-8 max-w-7xl">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  Investigations Log
                </span>
              </div>
              <h1 className="mt-1 text-xl font-black text-slate-900 tracking-tight">
                Enterprise KPI Investigations Catalog
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Detailed root cause analysis dossiers, multi-signal correlations, and recommended remediation plans.
              </p>
            </div>

            <button
              onClick={() => setShowDemoModal(true)}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Run Live Investigation</span>
            </button>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Filter by title, KPI, or root cause..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 text-xs">
              {["ALL", "COMPLETED", "APPROVED", "STARTED"].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${
                    statusFilter === status
                      ? "bg-slate-900 text-white font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Investigations List */}
          <div className="space-y-4">
            {filtered.map((inv) => (
              <div
                key={inv.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700">
                        {inv.kpiName} ({inv.anomaly.differencePercent.toFixed(1)}%)
                      </span>
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">
                        Confidence: {inv.confidenceScore}%
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                        Status: {inv.status}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900">
                      {inv.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {inv.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 pt-1">
                      <div>
                        Leading Cause: <strong className="text-slate-800">{inv.leadingCause}</strong>
                      </div>
                      <span>•</span>
                      <div>
                        Lead Analyst: <strong className="text-slate-800">{inv.analystName}</strong>
                      </div>
                      <span>•</span>
                      <div>
                        Detected: <strong className="text-slate-800">{new Date(inv.startedAt).toLocaleDateString()}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <Link
                      href={`/investigations/${inv.id}`}
                      className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                    >
                      <span>Open Deep-Dive</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <DemoInvestigationModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </div>
  );
}
