"use client";

import React from "react";
import Link from "next/link";
import {
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  YAxis,
  Tooltip,
} from "recharts";
import { SeverityLevel } from "@/lib/types";

interface SparkPoint {
  time: string;
  value: number;
  expected?: number;
  isAnomaly?: boolean;
}

interface KpiCardProps {
  id: string;
  name: string;
  code: string;
  unit: string;
  format: string;
  currentValue: number;
  previousValue: number;
  changePercent: number;
  currentAnomalyScore: number;
  status: SeverityLevel;
  sparklineData: SparkPoint[];
  investigationId?: string | null;
}

export function KpiCard({
  id,
  name,
  code,
  unit,
  format,
  currentValue,
  previousValue,
  changePercent,
  currentAnomalyScore,
  status,
  sparklineData,
  investigationId,
}: KpiCardProps) {
  // Format numbers nicely
  const formatDisplayValue = (val: number) => {
    if (format === "currency") {
      if (val >= 10000000) {
        return `₹${(val / 10000000).toFixed(2)} Cr`;
      }
      if (val >= 100000) {
        return `₹${(val / 100000).toFixed(1)} Lakh`;
      }
      return `₹${val.toLocaleString()}`;
    }
    if (format === "percentage") {
      return `${val.toFixed(2)}%`;
    }
    return val.toLocaleString();
  };

  const isNegativeGood = code === "COMPLAINTS";
  const isDrop = changePercent < 0;
  const isBadTrend = isNegativeGood ? !isDrop : isDrop;

  const severityColors = {
    CRITICAL: {
      badge: "bg-red-50 text-red-700 border-red-200",
      dot: "bg-red-500",
      line: "#dc2626",
      border: "border-red-200 hover:border-red-300",
    },
    SIGNIFICANT: {
      badge: "bg-amber-50 text-amber-700 border-amber-200",
      dot: "bg-amber-500",
      line: "#f59e0b",
      border: "border-amber-200 hover:border-amber-300",
    },
    WATCH: {
      badge: "bg-blue-50 text-blue-700 border-blue-200",
      dot: "bg-blue-500",
      line: "#3b82f6",
      border: "border-blue-200 hover:border-blue-300",
    },
    NORMAL: {
      badge: "bg-slate-50 text-slate-700 border-slate-200",
      dot: "bg-emerald-500",
      line: "#10b981",
      border: "border-slate-200 hover:border-slate-300",
    },
  }[status];

  const targetLink = investigationId
    ? `/investigations/${investigationId}`
    : `/investigations?kpi=${code}`;

  return (
    <Link
      href={targetLink}
      className={`group relative flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${severityColors.border}`}
    >
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            {name}
          </span>
          <div
            className={`flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold ${severityColors.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${severityColors.dot}`} />
            <span>
              {status === "CRITICAL" || status === "SIGNIFICANT"
                ? `⚠ Anomaly (${currentAnomalyScore})`
                : status}
            </span>
          </div>
        </div>

        {/* Big Metric Value */}
        <div className="mt-3 flex items-baseline justify-between">
          <div className="text-2xl font-black tracking-tight text-slate-900">
            {formatDisplayValue(currentValue)}
          </div>
          <div
            className={`flex items-center gap-0.5 text-xs font-bold ${
              isBadTrend ? "text-red-600" : "text-emerald-600"
            }`}
          >
            {isDrop ? (
              <TrendingDown className="h-3.5 w-3.5" />
            ) : (
              <TrendingUp className="h-3.5 w-3.5" />
            )}
            <span>{Math.abs(changePercent).toFixed(1)}%</span>
          </div>
        </div>

        <div className="mt-1 text-[11px] text-slate-400">
          Prev: {formatDisplayValue(previousValue)}
        </div>
      </div>

      {/* Sparkline chart */}
      <div className="mt-4 h-14 w-full">
        {sparklineData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <YAxis domain={["auto", "auto"]} hide />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="rounded bg-slate-900 px-2 py-1 text-[10px] font-medium text-white shadow">
                        {data.time}: {formatDisplayValue(data.value)}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={severityColors.line}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-[10px] text-slate-400">
            No historical metric
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-blue-600 group-hover:text-blue-700">
        <span>Investigate Root Cause</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
