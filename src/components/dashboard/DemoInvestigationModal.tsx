"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Loader2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Layers,
  Search,
  Network,
  ShieldCheck,
  X,
} from "lucide-react";

interface DemoInvestigationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface StepItem {
  id: number;
  label: string;
  subtext: string;
  icon: React.ElementType;
}

export function DemoInvestigationModal({
  isOpen,
  onClose,
}: DemoInvestigationModalProps) {
  const router = useRouter();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [investigationId, setInvestigationId] = useState<string | null>(null);
  const [isLaunching, setIsLaunching] = useState(false);

  const steps: StepItem[] = [
    {
      id: 1,
      label: "Statistical Anomaly Detection",
      subtext: "Detecting Revenue drop (-8.2%) against rolling 14-day expected baseline (z-score: 3.12, Anomaly Score: 78)",
      icon: AlertTriangle,
    },
    {
      id: 2,
      label: "Dimensional Decomposition Engine",
      subtext: "Drilling down by Region, Device, Product, Segment, and Payment Method (West Region: -4.2%, Mobile: -6.0%)",
      icon: Layers,
    },
    {
      id: 3,
      label: "Cross-Source Evidence Retrieval",
      subtext: "Correlating 5 enterprise systems: Analytics failure spike (+41%), Deploy Logs (v4.2.0), Zendesk (+33%), CRM Churn Risk",
      icon: Network,
    },
    {
      id: 4,
      label: "Hypothesis Generation & Scoring",
      subtext: "Evaluating 4 candidate causes against contradictory signals (Desktop steady, general traffic healthy)",
      icon: Search,
    },
    {
      id: 5,
      label: "AI Reasoning & Confidence Assessment",
      subtext: "Checkout Release v4.2.0 ranked #1 with 87% Confidence. Clearly isolating remaining uncertainties.",
      icon: Sparkles,
    },
    {
      id: 6,
      label: "Human-in-the-Loop Remediation",
      subtext: "Preparing 3 prioritized recommendations and dispatching action items awaiting Analyst approval",
      icon: ShieldCheck,
    },
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentStepIndex(0);
      setIsCompleted(false);
      setIsLaunching(false);
      return;
    }

    let isMounted = true;

    async function runDemo() {
      try {
        setIsLaunching(true);
        // Call demo API in backend
        const response = await fetch("/api/investigations/demo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });
        const json = await response.json();

        if (json.success && json.data?.investigationId) {
          if (isMounted) {
            setInvestigationId(json.data.investigationId);
          }
        }
      } catch (err) {
        console.error("Demo API error:", err);
      }
    }

    runDemo();

    // Step progress timer animation
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          setIsCompleted(true);
          clearInterval(interval);
          return prev;
        }
      });
    }, 600);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOpenInvestigation = () => {
    if (investigationId) {
      onClose();
      router.push(`/investigations/${investigationId}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-500/30">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                InsightFlow AI Live Investigation
              </h3>
              <p className="text-xs text-slate-500">
                Executing Detect → Explain → Act Workflow
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body Progress List */}
        <div className="space-y-4 px-6 py-5">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 text-xs text-blue-900">
            <span className="font-semibold">Target Incident:</span> Revenue
            dropped 8.2% (Actual ₹8.40 Cr vs Expected ₹9.15 Cr)
          </div>

          <div className="space-y-3">
            {steps.map((step, idx) => {
              const isPast = idx < currentStepIndex || isCompleted;
              const isCurrent = idx === currentStepIndex && !isCompleted;
              const Icon = step.icon;

              return (
                <div
                  key={step.id}
                  className={`flex items-start gap-3 rounded-xl border p-3 transition-all duration-300 ${
                    isPast
                      ? "border-emerald-200 bg-emerald-50/40 text-slate-800"
                      : isCurrent
                      ? "border-blue-300 bg-blue-50/70 text-blue-950 shadow-sm"
                      : "border-slate-100 bg-slate-50/50 text-slate-400"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isPast ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : isCurrent ? (
                      <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                    ) : (
                      <div className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-300 text-[10px] font-bold text-slate-400">
                        {step.id}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">{step.label}</span>
                      {isPast && (
                        <span className="text-[10px] font-medium text-emerald-700">
                          Completed
                        </span>
                      )}
                      {isCurrent && (
                        <span className="text-[10px] font-medium text-blue-700 animate-pulse">
                          Processing...
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                      {step.subtext}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
          <div className="text-xs text-slate-500">
            {isCompleted ? (
              <span className="flex items-center gap-1.5 font-medium text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Ready for human review
              </span>
            ) : (
              <span>Running mathematical & AI pipeline...</span>
            )}
          </div>

          <button
            onClick={handleOpenInvestigation}
            disabled={!isCompleted && !investigationId}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white shadow transition ${
              isCompleted || investigationId
                ? "bg-blue-600 hover:bg-blue-700 shadow-blue-500/25 cursor-pointer"
                : "bg-slate-400 cursor-not-allowed"
            }`}
          >
            <span>Open Full Investigation</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
