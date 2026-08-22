"use client";

import React from "react";
import { History, Shield, CheckCircle, Clock, UserCheck, Bot } from "lucide-react";

interface AuditEvent {
  id: string;
  actionType: string;
  actor: string;
  timestamp: string;
  description: string;
}

interface AuditTimelineProps {
  events: AuditEvent[];
}

export function AuditTimeline({ events }: AuditTimelineProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-slate-700" />
            <h3 className="text-sm font-bold text-slate-900">
              Audit Trail & Investigation History
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Immutable enterprise governance log of all autonomous and human decision events
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
          SOC-2 & Enterprise Compliant
        </span>
      </div>

      {/* Timeline List */}
      <div className="relative mt-6 pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
        {events.map((ev, idx) => {
          const isHuman = ev.actor.includes("Harit") || ev.actor.includes("Analyst") || ev.actor.includes("Lead");

          return (
            <div key={ev.id || idx} className="relative group">
              {/* Dot Icon */}
              <div
                className={`absolute -left-6 top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white shadow-sm ${
                  isHuman ? "bg-emerald-600 text-white" : "bg-blue-600 text-white"
                }`}
              >
                {isHuman ? (
                  <UserCheck className="h-2.5 w-2.5" />
                ) : (
                  <Bot className="h-2.5 w-2.5" />
                )}
              </div>

              {/* Event Body */}
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition hover:bg-slate-100/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[9px] font-bold font-mono text-slate-700">
                      {ev.actionType}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{ev.actor}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {new Date(ev.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </span>
                </div>

                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {ev.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
