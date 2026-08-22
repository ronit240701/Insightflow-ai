"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Check,
  X,
  FileQuestion,
  Users,
  Clock,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { RecommendationPlan } from "@/lib/types";

interface RecommendationApprovalCardProps {
  recommendations: RecommendationPlan[];
  onActionUpdated?: () => void;
}

export function RecommendationApprovalCard({
  recommendations,
  onActionUpdated,
}: RecommendationApprovalCardProps) {
  const [plans, setPlans] = useState<RecommendationPlan[]>(recommendations);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const handleApprove = async (plan: RecommendationPlan) => {
    setLoadingId(plan.id);
    try {
      const res = await fetch(`/api/recommendations/${plan.id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          approverName: "Harit (Lead Architect)",
          notes: "Approved based on multi-source evidence correlation.",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setPlans((prev) =>
          prev.map((p) => (p.id === plan.id ? { ...p, status: "APPROVED" } : p))
        );
        setFeedbackMsg(`Action "${plan.title}" approved and dispatched to ${plan.suggestedOwner}!`);
        setTimeout(() => setFeedbackMsg(null), 4000);
        if (onActionUpdated) onActionUpdated();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingId(null);
    }
  };

  const handleReject = async (plan: RecommendationPlan) => {
    setLoadingId(plan.id);
    try {
      const res = await fetch(`/api/recommendations/${plan.id}/reject`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rejectedBy: "Harit (Lead Architect)",
          reason: "Analyst requested additional backend gateway trace logs before executing.",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setPlans((prev) =>
          prev.map((p) => (p.id === plan.id ? { ...p, status: "REJECTED" } : p))
        );
        setFeedbackMsg(`Recommendation "${plan.title}" marked as rejected.`);
        setTimeout(() => setFeedbackMsg(null), 4000);
        if (onActionUpdated) onActionUpdated();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900">
              What Should We Do? Human-in-the-Loop Decision Center
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            AI recommends prioritized interventions. Executive approval is strictly required before execution.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
          <ShieldCheck className="h-4 w-4" />
          <span>Governance Enforced</span>
        </div>
      </div>

      {feedbackMsg && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900 animate-fadeIn">
          ✓ {feedbackMsg}
        </div>
      )}

      {/* Recommendations List */}
      <div className="mt-5 space-y-4">
        {plans.map((rec) => {
          const isPending = rec.status === "PENDING_APPROVAL" || rec.status === "PROPOSED";
          const isApproved = rec.status === "APPROVED";
          const isRejected = rec.status === "REJECTED";

          return (
            <div
              key={rec.id}
              className={`rounded-xl border p-5 transition-all ${
                isApproved
                  ? "border-emerald-200 bg-emerald-50/30 shadow-2xs"
                  : isRejected
                  ? "border-slate-200 bg-slate-50 opacity-75"
                  : "border-slate-200 bg-white hover:border-slate-300 shadow-sm"
              }`}
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                        rec.priority === "CRITICAL"
                          ? "bg-red-100 text-red-800"
                          : rec.priority === "HIGH"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {rec.priority}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900">{rec.title}</h4>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isApproved
                          ? "bg-emerald-100 text-emerald-800"
                          : isRejected
                          ? "bg-red-100 text-red-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {rec.status.replace("_", " ")}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {rec.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-500">
                    <div>
                      Assigned Team: <strong className="text-slate-800">{rec.suggestedOwner}</strong>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1 font-semibold text-emerald-700">
                      <TrendingUp className="h-3 w-3" />
                      <span>{rec.estimatedImpact}</span>
                    </div>
                  </div>
                </div>

                {/* Human Approval Decision Buttons */}
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {isPending ? (
                    <>
                      <button
                        onClick={() => handleApprove(rec)}
                        disabled={loadingId === rec.id}
                        className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow"
                      >
                        <Check className="h-4 w-4" />
                        <span>{loadingId === rec.id ? "Approving..." : "Approve Action"}</span>
                      </button>

                      <button
                        onClick={() => handleReject(rec)}
                        disabled={loadingId === rec.id}
                        className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 hover:text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                        <span>Reject</span>
                      </button>
                    </>
                  ) : isApproved ? (
                    <div className="flex items-center gap-1.5 rounded-lg bg-emerald-100 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Approved & Action Item Dispatched</span>
                    </div>
                  ) : (
                    <div className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600">
                      Rejected by Analyst
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
