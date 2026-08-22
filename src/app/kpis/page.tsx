"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Gauge,
  Search,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Filter,
  RefreshCw,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { KpiSummary } from "@/lib/types";

export default function KpisCatalogPage() {
  const [kpis, setKpis] = useState<KpiSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchKpis = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/kpis");
      const json = await res.json();
      if (json.success && json.data) {
        setKpis(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKpis();
  }, []);

  const categories = ["ALL", "Financial", "Growth", "Product", "Operations"];

  const filtered = kpis.filter((kpi) => {
    const matchesCat =
      categoryFilter === "ALL" ? true : kpi.category === categoryFilter;
    const matchesSearch =
      kpi.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      kpi.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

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
                <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  Metrics Catalog
                </span>
              </div>
              <h1 className="mt-1 text-xl font-black text-slate-900 tracking-tight">
                Enterprise KPI Catalog & Telemetry Directory
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Continuous statistical anomaly scoring and rolling baseline tracking across all monitored business metrics.
              </p>
            </div>

            <button
              onClick={fetchKpis}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50 shrink-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh Metrics</span>
            </button>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search metrics by name or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 text-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${
                    categoryFilter === cat
                      ? "bg-slate-900 text-white font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((kpi) => (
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
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
