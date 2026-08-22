"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckSquare,
  ShieldCheck,
  Clock,
  Plus,
  Filter,
  Check,
  AlertTriangle,
  UserCheck,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export default function ActionsCenterPage() {
  const [actions, setActions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTeam, setNewTeam] = useState("Engineering");
  const [newPriority, setNewPriority] = useState("HIGH");

  const fetchActions = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/actions");
      const json = await res.json();
      if (json.success && json.data) {
        setActions(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActions();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/actions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (json.success) {
        setActions((prev) =>
          prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const res = await fetch("/api/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          ownerTeam: newTeam,
          priority: newPriority,
          kpiAffected: "Revenue",
        }),
      });
      const json = await res.json();
      if (json.success) {
        setShowAddModal(false);
        setNewTitle("");
        fetchActions();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filtered = actions.filter((a) =>
    statusFilter === "ALL" ? true : a.status === statusFilter
  );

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
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  Governance Center
                </span>
              </div>
              <h1 className="mt-1 text-xl font-black text-slate-900 tracking-tight">
                Human-in-the-Loop Action Center
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Track, authorize, and verify operational interventions recommended by InsightFlow AI.
              </p>
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800 shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create Action Item</span>
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 text-xs w-fit">
            {["ALL", "PENDING_APPROVAL", "APPROVED", "IN_PROGRESS", "COMPLETED"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${
                    statusFilter === status
                      ? "bg-slate-900 text-white font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {status.replace("_", " ")}
                </button>
              )
            )}
          </div>

          {/* Action Items List */}
          <div className="space-y-4">
            {filtered.map((act) => {
              const isPending = act.status === "PENDING_APPROVAL";
              const isApproved = act.status === "APPROVED";
              const isInProgress = act.status === "IN_PROGRESS";
              const isCompleted = act.status === "COMPLETED";

              return (
                <div
                  key={act.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                            act.priority === "CRITICAL"
                              ? "bg-red-100 text-red-800"
                              : act.priority === "HIGH"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {act.priority}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            isPending
                              ? "bg-amber-100 text-amber-800"
                              : isApproved
                              ? "bg-blue-100 text-blue-800"
                              : isInProgress
                              ? "bg-purple-100 text-purple-800"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {act.status.replace("_", " ")}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-slate-900">
                        {act.title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {act.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 pt-1">
                        <div>
                          Owner Team: <strong className="text-slate-800">{act.ownerTeam}</strong>
                        </div>
                        <span>•</span>
                        <div>
                          Assignee: <strong className="text-slate-800">{act.assignee}</strong>
                        </div>
                        <span>•</span>
                        <div>
                          KPI Affected: <strong className="text-slate-800">{act.kpiAffected}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Status Action Buttons */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {isPending && (
                        <button
                          onClick={() => handleUpdateStatus(act.id, "APPROVED")}
                          className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Approve</span>
                        </button>
                      )}

                      {isApproved && (
                        <button
                          onClick={() => handleUpdateStatus(act.id, "IN_PROGRESS")}
                          className="flex items-center gap-1 rounded-xl bg-purple-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-purple-700"
                        >
                          <span>Start Progress</span>
                        </button>
                      )}

                      {isInProgress && (
                        <button
                          onClick={() => handleUpdateStatus(act.id, "COMPLETED")}
                          className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Mark Completed</span>
                        </button>
                      )}

                      {isCompleted && (
                        <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg">
                          <ShieldCheck className="h-4 w-4" />
                          <span>Resolved & Verified</span>
                        </div>
                      )}

                      {act.investigationId && (
                        <Link
                          href={`/investigations/${act.investigationId}`}
                          className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <span>View Investigation</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      {/* Add Action Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Create Action Item</h3>
            <form onSubmit={handleCreateAction} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700">Action Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Rollback checkout tokenization adapter"
                  className="mt-1 h-9 w-full rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Owner Team</label>
                <select
                  value={newTeam}
                  onChange={(e) => setNewTeam(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-500 focus:outline-none"
                >
                  <option value="Engineering (Payments)">Engineering (Payments)</option>
                  <option value="DevOps & Reliability">DevOps & Reliability</option>
                  <option value="Customer Success (VIP)">Customer Success (VIP)</option>
                  <option value="Product Operations">Product Operations</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Priority</label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-500 focus:outline-none"
                >
                  <option value="CRITICAL">CRITICAL</option>
                  <option value="HIGH">HIGH</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="LOW">LOW</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  Create Action
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
