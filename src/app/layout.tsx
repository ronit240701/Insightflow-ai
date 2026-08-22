import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InsightFlow AI | From KPI Alerts to Confident Decisions",
  description:
    "Enterprise-grade AI-powered KPI investigation copilot. Detects anomalies, decomposes multi-dimensional root causes, correlates cross-source evidence, and recommends auditable human-approved actions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-slate-50 antialiased">{children}</body>
    </html>
  );
}
