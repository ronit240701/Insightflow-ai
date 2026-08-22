"use client";

import React, { useState, useEffect } from "react";
import {
  Database,
  UploadCloud,
  CheckCircle2,
  RefreshCw,
  Plus,
  Layers,
  Activity,
  GitCommit,
  MessageSquare,
  Building2,
  FileSpreadsheet,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { CsvUploadModal } from "@/components/csv/CsvUploadModal";

export default function DataSourcesPage() {
  const [dataSources, setDataSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const fetchDataSources = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/data/sources");
      const json = await res.json();
      if (json.success && json.data) {
        setDataSources(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataSources();
  }, []);

  const getSourceIcon = (type: string) => {
    switch (type) {
      case "SALES_WAREHOUSE":
        return <Database className="h-5 w-5 text-amber-500" />;
      case "PRODUCT_ANALYTICS":
        return <Activity className="h-5 w-5 text-red-500" />;
      case "SUPPORT_TICKETS":
        return <MessageSquare className="h-5 w-5 text-blue-500" />;
      case "CRM":
        return <Building2 className="h-5 w-5 text-cyan-500" />;
      case "RELEASES":
        return <GitCommit className="h-5 w-5 text-purple-500" />;
      default:
        return <FileSpreadsheet className="h-5 w-5 text-emerald-500" />;
    }
  };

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
                <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  Data Integration Layer
                </span>
              </div>
              <h1 className="mt-1 text-xl font-black text-slate-900 tracking-tight">
                Enterprise Data Connectors & Ingestion
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Manage connected pipelines and upload custom CSV datasets for automated schema inference.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowUploadModal(true)}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                <UploadCloud className="h-4 w-4" />
                <span>Upload CSV Dataset</span>
              </button>
            </div>
          </div>

          {/* Connected Data Sources Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dataSources.map((ds) => (
              <div
                key={ds.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-100">
                      {getSourceIcon(ds.type)}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>{ds.status}</span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-xs font-bold text-slate-900">
                    {ds.name}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-500">
                    <div className="flex justify-between">
                      <span>Total Records:</span>
                      <strong className="text-slate-900">{ds.recordCount.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Sync:</span>
                      <strong className="text-slate-700">{new Date(ds.lastSyncAt).toLocaleTimeString()}</strong>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono">Type: {ds.type}</span>
                  <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
                    View Health
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* CSV Uploader Modal */}
      <CsvUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadSuccess={fetchDataSources}
      />
    </div>
  );
}
