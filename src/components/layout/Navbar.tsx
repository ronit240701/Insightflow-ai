"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  Sparkles,
  ShieldCheck,
  Activity,
  User,
  CheckCircle2,
  AlertTriangle,
  Play,
} from "lucide-react";

interface NavbarProps {
  onRunDemo?: () => void;
}

export function Navbar({ onRunDemo }: NavbarProps) {
  const [currentRole, setCurrentRole] = useState("Lead Analyst");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const roles = [
    { title: "Lead Analyst", desc: "Full investigation & decomposition access", name: "Harit (Lead Analyst)" },
    { title: "Executive", desc: "Executive summaries & simulated ROI", name: "Marcus Vance (SVP)" },
    { title: "Operator", desc: "Action items & team assignments", name: "David Chen (Platform Eng)" },
    { title: "Admin", desc: "Data pipelines & model config", name: "System Admin" },
  ];

  const notifications = [
    {
      id: "1",
      title: "Revenue Anomaly Detected",
      desc: "Actual ₹8.40 Cr vs Expected ₹9.15 Cr (-8.2%)",
      time: "10 mins ago",
      type: "critical",
    },
    {
      id: "2",
      title: "Action Pending Approval",
      desc: "Payment Gateway Fallback hotfix waiting for review",
      time: "25 mins ago",
      type: "warning",
    },
    {
      id: "3",
      title: "Warehouse Sync Completed",
      desc: "1.42M transactions processed with zero errors",
      time: "1 hour ago",
      type: "success",
    },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/90 px-6 backdrop-blur-md">
      {/* Left / Search */}
      <div className="flex items-center gap-4">
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search KPIs, anomalies, releases, tickets..."
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 text-xs text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-2.5 py-1 text-xs font-medium text-emerald-700 md:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          AI Reasoning Engine: Online
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Run Demo Button */}
        {onRunDemo && (
          <button
            onClick={onRunDemo}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm transition hover:from-blue-700 hover:to-indigo-700 hover:shadow"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Run Demo Investigation</span>
          </button>
        )}

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
              2
            </span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
              <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-semibold text-slate-900">Notifications</span>
                <span className="text-[10px] text-slate-500">3 Unread</span>
              </div>
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="flex gap-2.5 rounded-lg p-2 transition hover:bg-slate-50"
                  >
                    {n.type === "critical" && (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-red-500" />
                    )}
                    {n.type === "warning" && (
                      <Activity className="h-4 w-4 shrink-0 text-amber-500" />
                    )}
                    {n.type === "success" && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    )}
                    <div>
                      <p className="text-xs font-medium text-slate-800">{n.title}</p>
                      <p className="text-[11px] text-slate-500">{n.desc}</p>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Role Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
            <span>Role: {currentRole}</span>
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <div className="mb-1.5 px-2 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Simulate Role View
              </div>
              {roles.map((r) => (
                <button
                  key={r.title}
                  onClick={() => {
                    setCurrentRole(r.title);
                    setShowRoleMenu(false);
                  }}
                  className={`w-full rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                    currentRole === r.title
                      ? "bg-blue-50 font-medium text-blue-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div>{r.title}</div>
                  <div className="text-[10px] text-slate-400">{r.desc}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2.5 border-l border-slate-200 pl-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
            H
          </div>
          <div className="hidden text-left lg:block">
            <div className="text-xs font-semibold text-slate-900">Harit</div>
            <div className="text-[10px] text-slate-500">Enterprise Architect</div>
          </div>
        </div>
      </div>
    </header>
  );
}
