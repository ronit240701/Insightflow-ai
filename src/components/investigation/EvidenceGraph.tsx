"use client";

import React, { useState } from "react";
import {
  Network,
  Layers,
  AlertTriangle,
  GitCommit,
  Activity,
  MessageSquare,
  Building2,
  Sparkles,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
  Maximize2,
  X,
  ArrowRight,
} from "lucide-react";

interface GraphNode {
  id: string;
  type: "kpi" | "dimension" | "release" | "signal" | "hypothesis" | "action";
  label: string;
  sublabel: string;
  source: string;
  confidence?: number;
  timestamp?: string;
  x: number;
  y: number;
  color: string;
  details: string;
  citation: string;
}

interface GraphEdge {
  from: string;
  to: string;
  label: string;
  animated?: boolean;
}

export function EvidenceGraph() {
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  const nodes: GraphNode[] = [
    {
      id: "node-kpi",
      type: "kpi",
      label: "Revenue Anomaly",
      sublabel: "₹8.40 Cr vs ₹9.15 Cr (-8.2%)",
      source: "KPI Engine",
      confidence: 99,
      x: 80,
      y: 190,
      color: "#dc2626",
      details: "Top-line commercial revenue breached historical 3-sigma tolerance window at 08:45 UTC with an anomaly score of 78.",
      citation: "KPI: REVENUE (Daily Aggregation)",
    },
    {
      id: "node-dim-west",
      type: "dimension",
      label: "West Region",
      sublabel: "Contribution: -4.2% (-₹38.4L)",
      source: "Warehouse",
      confidence: 95,
      x: 280,
      y: 110,
      color: "#f59e0b",
      details: "Regional decomposition identified West Region as generating 51.2% of the total nationwide negative revenue variance.",
      citation: "DB_SALES: transactions WHERE region='WEST'",
    },
    {
      id: "node-dim-mobile",
      type: "dimension",
      label: "Mobile Channel",
      sublabel: "Contribution: -6.0% (iOS & Android)",
      source: "Analytics",
      confidence: 96,
      x: 280,
      y: 270,
      color: "#f59e0b",
      details: "Mobile devices drove the majority of checkout drop-offs, while Desktop Web transactions remained normal.",
      citation: "Product Analytics: Funnel=Checkout_Flow (Device=Mobile)",
    },
    {
      id: "node-rel",
      type: "release",
      label: "Checkout v4.2.0",
      sublabel: "Deployed 08:15 UTC (2h prior)",
      source: "CI/CD Pipeline",
      confidence: 96,
      x: 480,
      y: 70,
      color: "#8b5cf6",
      details: "Production deployment upgraded 3DS2 tokenization and mobile web payment adapter 15 minutes before the failure surge.",
      citation: "Release: REL-2026-08-01 (Component: Payment SDK)",
    },
    {
      id: "node-sig-pay",
      type: "signal",
      label: "Payment Failures +41%",
      sublabel: "3.1% → 12.8% Error Rate",
      source: "Analytics",
      confidence: 94,
      x: 480,
      y: 200,
      color: "#ef4444",
      details: "526 failed payment attempts captured on mobile credit card authorizations citing ERR_3DS2_TOKEN_INVALID.",
      citation: "Gateway Analytics: Metric=PaymentFailures",
    },
    {
      id: "node-sig-tck",
      type: "signal",
      label: "Zendesk Tickets +33%",
      sublabel: "10+ Critical Payment Issues",
      source: "Support Desk",
      confidence: 88,
      x: 480,
      y: 330,
      color: "#3b82f6",
      details: "Urgent tickets logged by customers reporting frozen OTP modals and checkout timeouts on mobile browsers.",
      citation: "Zendesk: Category=PAYMENT (TCK-8831..8840)",
    },
    {
      id: "node-crm",
      type: "signal",
      label: "CRM Churn Risk",
      sublabel: "3 Enterprise Accounts at Risk",
      source: "Salesforce",
      confidence: 86,
      x: 680,
      y: 110,
      color: "#06b6d4",
      details: "Apex Global Tech and Zenith Logistics reported renewal transaction failures; ₹1.02 Cr pipeline flagged at risk.",
      citation: "Salesforce CRM: Accounts=Apex, Zenith, Starlight",
    },
    {
      id: "node-hyp",
      type: "hypothesis",
      label: "Hypothesis #1: 3DS2 Defect",
      sublabel: "Confidence Score: 87%",
      source: "AI Reasoning",
      confidence: 87,
      x: 680,
      y: 250,
      color: "#2563eb",
      details: "Root cause evaluated with highest multi-signal confidence: Checkout Service v4.2.0 broke mobile 3DS2 token handshakes.",
      citation: "InsightFlow Engine: Multi-source composite correlation",
    },
    {
      id: "node-act",
      type: "action",
      label: "Action: Gateway Fallback",
      sublabel: "Est. Recovery: +₹38.4L/wk",
      source: "Governance",
      confidence: 90,
      x: 880,
      y: 190,
      color: "#16a34a",
      details: "Remediation plan to revert mobile payment adapter to v4.1.8 fallback connector and dispatch VIP success outreach.",
      citation: "Action Recommendation: REC-1 (Human Approved)",
    },
  ];

  const edges: GraphEdge[] = [
    { from: "node-kpi", to: "node-dim-west", label: "Decomposes To" },
    { from: "node-kpi", to: "node-dim-mobile", label: "Decomposes To" },
    { from: "node-dim-west", to: "node-rel", label: "Temporal Proximity" },
    { from: "node-dim-mobile", to: "node-sig-pay", label: "Primary Symptom" },
    { from: "node-dim-mobile", to: "node-sig-tck", label: "Customer Voice" },
    { from: "node-rel", to: "node-sig-pay", label: "Direct Catalyst", animated: true },
    { from: "node-sig-pay", to: "node-crm", label: "Enterprise Impact" },
    { from: "node-sig-pay", to: "node-hyp", label: "Corroborates", animated: true },
    { from: "node-sig-tck", to: "node-hyp", label: "Confirms" },
    { from: "node-crm", to: "node-hyp", label: "Account Evidence" },
    { from: "node-hyp", to: "node-act", label: "Prescribes", animated: true },
  ];

  const filteredNodes =
    activeFilter === "ALL"
      ? nodes
      : nodes.filter((n) =>
          activeFilter === "EVIDENCE"
            ? ["release", "signal", "dimension"].includes(n.type)
            : n.type === activeFilter.toLowerCase()
        );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-purple-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Interactive Evidence Graph
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Multi-node provenance tracing: Anomaly → Dimensions → Deploy Event → Metric Signals → Hypothesis → Action
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap gap-1.5 text-xs">
          {["ALL", "KPI", "DIMENSION", "RELEASE", "SIGNAL", "HYPOTHESIS", "ACTION"].map(
            (f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                  activeFilter === f
                    ? "bg-slate-900 text-white font-semibold shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f}
              </button>
            )
          )}
        </div>
      </div>

      {/* SVG Canvas Container */}
      <div className="relative mt-4 h-96 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(#3b82f6 1px, transparent 1px), radial-gradient(#3b82f6 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            backgroundPosition: "0 0, 12px 12px",
          }}
        />

        {/* SVG Drawing Canvas */}
        <svg className="h-full w-full" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="edgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
            </linearGradient>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="18"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
            <marker
              id="arrow-active"
              viewBox="0 0 10 10"
              refX="18"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6" />
            </marker>
          </defs>

          {/* Edges */}
          {edges.map((edge, i) => {
            const fromNode = nodes.find((n) => n.id === edge.from);
            const toNode = nodes.find((n) => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            return (
              <g key={i}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={edge.animated ? "#3b82f6" : "#475569"}
                  strokeWidth={edge.animated ? 2 : 1.5}
                  strokeDasharray={edge.animated ? "4 4" : undefined}
                  markerEnd={edge.animated ? "url(#arrow-active)" : "url(#arrow)"}
                  opacity={0.7}
                />
              </g>
            );
          })}

          {/* Nodes */}
          {filteredNodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setSelectedNode(node)}
                className="cursor-pointer transition-transform hover:scale-105"
              >
                {/* Outer Glow when selected */}
                {isSelected && (
                  <circle r="42" fill={node.color} fillOpacity="0.25" className="animate-pulse" />
                )}

                {/* Node Pill / Circle */}
                <rect
                  x="-75"
                  y="-26"
                  width="150"
                  height="52"
                  rx="12"
                  fill="#0f172a"
                  stroke={isSelected ? "#ffffff" : node.color}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                  className="filter drop-shadow-md"
                />

                {/* Status Indicator Dot */}
                <circle cx="-58" cy="-8" r="4" fill={node.color} />

                {/* Label */}
                <text
                  x="-48"
                  y="-5"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  {node.label.length > 17 ? node.label.slice(0, 16) + "..." : node.label}
                </text>

                {/* Sublabel */}
                <text
                  x="-58"
                  y="12"
                  fill="#94a3b8"
                  fontSize="9"
                  fontFamily="sans-serif"
                >
                  {node.sublabel.length > 22 ? node.sublabel.slice(0, 21) + "..." : node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Graph Legend Overlay */}
        <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-[10px] text-slate-300 backdrop-blur-sm">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span>KPI Anomaly</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span>Dimension</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            <span>Release</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span>Hypothesis</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Action</span>
          </div>
        </div>
      </div>

      {/* Node Inspector Drawer / Card */}
      {selectedNode && (
        <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 p-4 transition-all">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: selectedNode.color }}
              />
              <h4 className="text-xs font-bold text-slate-900">
                Node Inspector: {selectedNode.label}
              </h4>
              <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800">
                {selectedNode.source}
              </span>
            </div>
            <button
              onClick={() => setSelectedNode(null)}
              className="rounded p-1 text-slate-400 hover:bg-blue-100 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2 text-xs text-slate-700 leading-relaxed">
            {selectedNode.details}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-blue-100 pt-2 text-[11px]">
            <div className="text-slate-500">
              Citation Ref: <strong className="text-slate-800">{selectedNode.citation}</strong>
            </div>
            {selectedNode.confidence && (
              <div className="font-semibold text-blue-700">
                Confidence: {selectedNode.confidence}%
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
