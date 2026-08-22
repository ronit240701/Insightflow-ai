"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { DecisionSimulatorClient } from "@/components/simulator/DecisionSimulatorClient";

export default function SimulatorPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col pl-64">
        <Navbar />
        <main className="flex-1 space-y-6 p-8 max-w-7xl">
          <DecisionSimulatorClient />
        </main>
      </div>
    </div>
  );
}
