"use client";

import React, { useState } from "react";
import { ThumbsUp, ThumbsDown, Star, CheckCircle, MessageSquare } from "lucide-react";

interface FeedbackWidgetProps {
  investigationId: string;
}

export function FeedbackWidget({ investigationId }: FeedbackWidgetProps) {
  const [isUseful, setIsUseful] = useState<string | null>(null);
  const [rating, setRating] = useState<number>(5);
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!isUseful) return;
    setLoading(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          investigationId,
          isUseful,
          rating,
          actualRootCause: "Checkout Release v4.2.0 (Mobile 3DS2 Adapter)",
          notes,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsSubmitted(true);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 text-center">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle className="h-5 w-5" />
        </div>
        <h4 className="mt-2 text-xs font-bold text-emerald-900">
          Analyst Feedback Recorded
        </h4>
        <p className="mt-1 text-[11px] text-emerald-700">
          Thank you. Your feedback refines future correlation weights for similar release incidents.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-xs font-bold text-slate-900">
            Analyst Quality & Learning Feedback Loop
          </h4>
          <p className="text-[11px] text-slate-500">
            Was this root cause explanation and evidence correlation accurate?
          </p>
        </div>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
          Human Feedback
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        {/* Yes / Partially / No Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsUseful("YES")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isUseful === "YES"
                ? "bg-emerald-600 text-white shadow-sm"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
            <span>Yes, Accurate</span>
          </button>

          <button
            onClick={() => setIsUseful("PARTIALLY")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isUseful === "PARTIALLY"
                ? "bg-amber-500 text-white shadow-sm"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span>Partially</span>
          </button>

          <button
            onClick={() => setIsUseful("NO")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isUseful === "NO"
                ? "bg-red-600 text-white shadow-sm"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <ThumbsDown className="h-3.5 w-3.5" />
            <span>No</span>
          </button>
        </div>

        {/* Rating Stars */}
        <div className="flex items-center gap-1 border-l border-slate-200 pl-4">
          <span className="text-[11px] text-slate-400 mr-1">Rating:</span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className="text-amber-400 hover:scale-110 transition"
            >
              <Star
                className={`h-4 w-4 ${
                  star <= rating ? "fill-amber-400 text-amber-400" : "text-slate-300"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!isUseful || loading}
          className="ml-auto rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:bg-slate-300"
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </div>
    </div>
  );
}
