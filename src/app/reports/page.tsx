"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { ExecutiveReportView } from "@/components/reports/ExecutiveReportView";
import { InvestigationDetail } from "@/lib/types";

export default function ReportsPage() {
  const [investigation, setInvestigation] = useState<InvestigationDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReport() {
      try {
        const invListRes = await fetch("/api/investigations");
        const invList = await invListRes.json();
        if (invList.success && invList.data && invList.data.length > 0) {
          const invId = invList.data[0].id;
          const detailRes = await fetch(`/api/investigations/${invId}`);
          const detailJson = await detailRes.json();
          if (detailJson.success && detailJson.data) {
            setInvestigation(detailJson.data);
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadReport();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col pl-64">
        <Navbar />
        <main className="flex-1 space-y-6 p-8 max-w-7xl">
          {loading ? (
            <div className="flex h-64 items-center justify-center text-xs text-slate-500 font-semibold">
              Generating Executive Briefing Document...
            </div>
          ) : investigation ? (
            <ExecutiveReportView investigation={investigation} />
          ) : (
            <div className="text-center text-xs text-slate-500">
              No active investigation report found. Please run a demo investigation first.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
