"use client";

import React, { useState } from "react";
import {
  UploadCloud,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  X,
  Sparkles,
  Table,
  Layers,
  ArrowRight,
} from "lucide-react";

interface CsvUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess?: () => void;
}

export function CsvUploadModal({
  isOpen,
  onClose,
  onUploadSuccess,
}: CsvUploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [datasetName, setDatasetName] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadResult, setUploadResult] = useState<{
    totalRows: number;
    headers: string[];
    schema: {
      numericColumns: string[];
      dimensionColumns: string[];
      dateColumns: string[];
      kpiCandidates: string[];
    };
    preview: Record<string, string>[];
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setDatasetName(selected.name.replace(/\.[^/.]+$/, ""));
      setErrorMsg(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setErrorMsg(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("name", datasetName);

    try {
      const res = await fetch("/api/data/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();

      if (json.success && json.data) {
        setUploadResult(json.data);
        if (onUploadSuccess) onUploadSuccess();
      } else {
        setErrorMsg(json.error || "Failed to process CSV file.");
      }
    } catch (err) {
      setErrorMsg("Network error occurred during upload.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setUploadResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Ingest Enterprise CSV Dataset
              </h3>
              <p className="text-xs text-slate-500">
                Automatic schema inspection, dimension categorization & KPI candidate detection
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

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {!uploadResult ? (
            <div className="space-y-4">
              {/* Drag Drop Box */}
              <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50 p-8 text-center cursor-pointer transition hover:border-blue-500 hover:bg-blue-50/30">
                <UploadCloud className="h-10 w-10 text-slate-400 mb-2" />
                <span className="text-xs font-bold text-slate-800">
                  {file ? file.name : "Click to select or drag enterprise CSV file"}
                </span>
                <span className="text-[11px] text-slate-400 mt-1">
                  Supports sales, transactions, tickets, CRM logs (Max 50MB)
                </span>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {file && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Dataset Name
                  </label>
                  <input
                    type="text"
                    value={datasetName}
                    onChange={(e) => setDatasetName(e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-200 px-3.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              )}
            </div>
          ) : (
            /* Upload & Schema Inspection Results */
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                <div className="flex items-center gap-2 font-bold text-xs">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Dataset Ingested & Schema Inferred</span>
                </div>
                <p className="mt-1 text-xs text-emerald-800">
                  Successfully parsed {uploadResult.totalRows.toLocaleString()} rows and {uploadResult.headers.length} columns.
                </p>
              </div>

              {/* Schema Category Badges */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-3.5 space-y-1.5">
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">
                    KPI Candidates ({uploadResult.schema.kpiCandidates.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {uploadResult.schema.kpiCandidates.map((c) => (
                      <span
                        key={c}
                        className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-3.5 space-y-1.5">
                  <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                    Dimensions ({uploadResult.schema.dimensionColumns.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {uploadResult.schema.dimensionColumns.map((d) => (
                      <span
                        key={d}
                        className="rounded bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Preview Table */}
              <div>
                <span className="text-xs font-bold text-slate-800 mb-2 block">
                  Data Preview (First 5 Records)
                </span>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-[11px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        {uploadResult.headers.slice(0, 6).map((h) => (
                          <th key={h} className="p-2 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {uploadResult.preview.slice(0, 5).map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          {uploadResult.headers.slice(0, 6).map((h) => (
                            <td key={h} className="p-2 text-slate-700 font-mono">
                              {row[h]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>

          {!uploadResult ? (
            <button
              onClick={handleUpload}
              disabled={!file || loading}
              className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:bg-slate-300"
            >
              <span>{loading ? "Analyzing Schema..." : "Ingest & Validate"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
