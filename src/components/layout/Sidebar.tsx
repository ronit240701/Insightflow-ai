"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  SearchCode,
  Gauge,
  Database,
  CheckSquare,
  Network,
  SlidersHorizontal,
  FileText,
  History,
  Settings,
  Sparkles,
  Layers,
} from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const navigation = [
    { name: "Executive Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Investigations", href: "/investigations", icon: SearchCode, badge: "1 Active" },
    { name: "KPI Overview", href: "/kpis", icon: Gauge },
    { name: "Evidence Explorer", href: "/evidence", icon: Network },
    { name: "Decision Simulator", href: "/simulator", icon: SlidersHorizontal, highlight: true },
    { name: "Action Center", href: "/actions", icon: CheckSquare, badge: "2 Pending" },
    { name: "Data Sources", href: "/data-sources", icon: Database },
    { name: "Executive Reports", href: "/reports", icon: FileText },
    { name: "Audit Trail", href: "/audit-log", icon: History },
    { name: "System Settings", href: "/settings", icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200 bg-slate-900 text-slate-300">
      {/* Brand Header */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-md shadow-blue-500/20">
          <Layers className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-1.5 font-bold text-white tracking-tight">
            <span>InsightFlow</span>
            <span className="rounded bg-blue-500/20 px-1 py-0.5 text-[9px] font-semibold text-blue-400">
              AI
            </span>
          </div>
          <p className="text-[10px] text-slate-400">KPI Investigation Copilot</p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Main Navigation
        </div>
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 transition-colors ${
                      isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {item.highlight && !isActive && (
                  <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[9px] font-semibold text-indigo-300">
                    What-If
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Workflow Callout Badge */}
        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            <span>Workflow Standard</span>
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-400">
            <span className="font-mono text-blue-400">DETECT</span>
            <span>→</span>
            <span className="font-mono text-indigo-400">EXPLAIN</span>
            <span>→</span>
            <span className="font-mono text-emerald-400">ACT</span>
          </div>
          <div className="mt-2 text-[10px] text-slate-400">
            Automated multi-signal root cause isolation with human approval.
          </div>
        </div>
      </div>

      {/* Footer / Client Info */}
      <div className="border-t border-slate-800 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium text-slate-300">Accenture Enterprise</div>
            <div className="text-[10px] text-slate-400">Production Tenant v1.0</div>
          </div>
          <Link
            href="/"
            className="rounded p-1.5 text-xs text-slate-400 hover:bg-slate-800 hover:text-white"
            title="Landing Page"
          >
            Home
          </Link>
        </div>
      </div>
    </aside>
  );
}
