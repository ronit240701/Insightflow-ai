"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckSquare, ShieldCheck, Check, X, ArrowRight, UserCheck } from "lucide-react";

interface ActionItemMini {
  id: string;
  title: string;
  description: string;
  priority: string;
  ownerTeam: string;
  status: string;
  recommendationId?: string;
}

interface PendingActionsWidgetProps {
  initialActions: ActionItemMini[];
}

export function PendingActionsWidget({ initialActions }: PendingActionsWidgetProps) {
  const [actions, setActions] = useState(initialActions);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleApprove = async (action: ActionItemMini) => {
    if (!action.recommendationId) return;
    setLoadingId(action.id);
    try {
      const res = await fetch(`/api/recommendations/${action.recommendationId}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approverName: "Harit (Lead Architect)" }),
      });
      const data = await res.json();
      if (data.success) {
        setActions((prev) =>
          prev.map((a) => (a.id === action.id ? { ...a, status: "APPROVED" } : a))
        );
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <CheckSquare className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Human-in-the-Loop Actions</h3>
            <p className="text-xs text-slate-500">
              Remediation proposals requiring executive approval
            </p>
          </div>
        </div>
        <Link
          href="/actions"
          className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {actions.length === 0 ? (
          <p className="text-xs text-slate-400">No pending approvals required.</p>
        ) : (
          actions.map((act) => {
            const isPending = act.status === "PENDING_APPROVAL";
            return (
              <div
                key={act.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                      {act.priority}
                    </span>
                    <span className="text-xs font-bold text-slate-800">{act.title}</span>
                  </div>
                  <p className="text-xs text-slate-600">{act.description}</p>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500">
                    <span>Owner: <strong className="text-slate-700">{act.ownerTeam}</strong></span>
                    <span>•</span>
                    <span>Status: <strong className={isPending ? "text-amber-600" : "text-emerald-600"}>{act.status}</strong></span>
                  </div>
                </div>

                {isPending ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApprove(act)}
                      disabled={loadingId === act.id}
                      className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{loadingId === act.id ? "Approving..." : "Approve"}</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Approved & Dispatched</span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
