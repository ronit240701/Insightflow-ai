"use client";

import React, { useState } from "react";
import {
  Network,
  Activity,
  GitCommit,
  MessageSquare,
  Building2,
  Database,
  ExternalLink,
  Search,
  Filter,
  CheckCircle2,
  Tag,
  Clock,
  Layers,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export default function EvidenceExplorerPage() {
  const [sourceFilter, setSourceFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  const evidenceItems = [
    {
      id: "ev-prod-1",
      source: "PRODUCT_ANALYTICS",
      title: "Mobile Payment Failure Rate Surged +41%",
      metric: "Payment Failure Rate",
      change: "3.1% → 12.8%",
      confidence: 94,
      timestamp: "2026-08-22 08:30 UTC",
      citation: "Mixpanel: Device=MOBILE_IOS/ANDROID, Metric=PaymentFailures",
      details: "526 failed checkout attempts captured immediately following 08:30 AM window. Desktop Web failure rate remained steady at 2.38%.",
      impact: "High Impact (West Region)",
    },
    {
      id: "ev-rel-1",
      source: "RELEASES",
      title: "Checkout Service v4.2.0 Deployed 2 Hours Prior",
      metric: "CI/CD Deployment",
      change: "v4.1.8 → v4.2.0",
      confidence: 96,
      timestamp: "2026-08-22 08:15 UTC",
      citation: "ReleaseLog: REL-2026-08-01 (Component: Payment SDK)",
      details: "Production release upgraded 3DS2 tokenization and mobile web payment adapter at 08:15 UTC, preceding the failure spike by 15 minutes.",
      impact: "Root Cause Catalyst",
    },
    {
      id: "ev-tck-1",
      source: "SUPPORT_TICKETS",
      title: "Customer Support Payment Tickets Surged +33%",
      metric: "Zendesk Tickets",
      change: "12/day → 16 in 2 hours",
      confidence: 88,
      timestamp: "2026-08-22 09:12 UTC",
      citation: "Zendesk: Category=PAYMENT, Priority=CRITICAL (TCK-8831..8840)",
      details: "10+ critical tickets logged by customers reporting frozen OTP modals and 'ERR_3DS2_TOKEN_INVALID' on iOS mobile browsers.",
      impact: "Customer Escalations",
    },
    {
      id: "ev-crm-1",
      source: "CRM",
      title: "High Churn Risk Triggered on 3 Enterprise Accounts",
      metric: "Salesforce Churn Risk",
      change: "₹1.02 Cr at risk",
      confidence: 86,
      timestamp: "2026-08-22 09:40 UTC",
      citation: "Salesforce CRM: Accounts=Apex Global Tech, Zenith Logistics, Starlight Retailers",
      details: "Key enterprise accounts in West Region failed annual SaaS subscription renewals during the mobile checkout outage.",
      impact: "Revenue Retention",
    },
    {
      id: "ev-wh-1",
      source: "WAREHOUSE",
      title: "West Region Credit Card Revenue Down ₹38.4 Lakh",
      metric: "Snowflake DW",
      change: "₹3.23 Cr → ₹2.85 Cr",
      confidence: 95,
      timestamp: "2026-08-22 10:00 UTC",
      citation: "Warehouse: DB_SALES.transactions WHERE region='WEST' AND status='FAILED'",
      details: "Warehouse logs confirm ₹38.4 lakh in failed credit card transactions matching the mobile tokenization failure signature.",
      impact: "Financial Loss",
    },
    {
      id: "ev-alt-1",
      source: "PRODUCT_ANALYTICS",
      title: "Desktop Web Conversion & Traffic Remained Steady",
      metric: "Desktop Conversion",
      change: "4.70% → 4.74% (+0.8%)",
      confidence: 90,
      timestamp: "2026-08-22 09:00 UTC",
      citation: "Analytics: Device=DESKTOP_WEB, Status=STABLE",
      details: "Desktop conversion remained normal at 4.74% with 177.4k total sessions, ruling out site-wide downtime or acquisition drops.",
      impact: "Contradictory Signal",
    },
  ];

  const getSourceIcon = (source: string) => {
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
        return <Network className="h-4 w-4 text-slate-500" />;
    }
  };

  const filtered = evidenceItems.filter((e) => {
    const matchesSource =
      sourceFilter === "ALL" ? true : e.source === sourceFilter;
    const matchesSearch =
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.citation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.details.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSource && matchesSearch;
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
                <span className="rounded-md bg-purple-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-700">
                  Cross-Source Evidence Engine
                </span>
              </div>
              <h1 className="mt-1 text-xl font-black text-slate-900 tracking-tight">
                Enterprise Evidence Explorer
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Auditable cross-layer signals from Snowflake, Mixpanel, Zendesk, Salesforce CRM, and GitHub/ArgoCD releases.
              </p>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search citations, error codes, tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 text-xs">
              {["ALL", "PRODUCT_ANALYTICS", "RELEASES", "SUPPORT_TICKETS", "CRM", "WAREHOUSE"].map(
                (src) => (
                  <button
                    key={src}
                    onClick={() => setSourceFilter(src)}
                    className={`rounded-lg px-3 py-1.5 font-medium transition ${
                      sourceFilter === src
                        ? "bg-slate-900 text-white font-semibold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {src.replace("_", " ")}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Evidence Cards Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getSourceIcon(item.source)}
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        {item.source.replace("_", " ")}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      Confidence: <strong className="text-blue-600">{item.confidence}%</strong>
                    </span>
                  </div>

                  <h3 className="mt-3 text-xs font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-1 text-xs">
                    <span className="text-slate-500">{item.metric}:</span>
                    <strong className="text-red-600 font-bold">{item.change}</strong>
                  </div>

                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    {item.details}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1 text-slate-500 font-mono">
                    <Tag className="h-3 w-3 text-slate-400" />
                    <span className="truncate max-w-[240px]">{item.citation}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Clock className="h-3 w-3" />
                    <span>{item.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
