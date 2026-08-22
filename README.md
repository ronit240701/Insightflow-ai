# InsightFlow AI
### *From KPI Alerts to Confident Decisions*

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-teal)](https://www.prisma.io/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-8%20Passed-emerald)](https://vitest.dev/)

An enterprise-grade AI-powered KPI investigation copilot for business leaders, analysts, and decision-makers. It bridges the **Decision Gap** by executing the full **Detect → Explain → Act** workflow with multi-dimensional decomposition, statistical anomaly scoring, cross-source evidence gathering, hybrid AI reasoning, interactive evidence graphs, What-If decision simulation, and Human-in-the-Loop governance.

---

## 🌟 Key Differentiators & Features

1. **Evidence-First AI (No Hallucinations)**: Every conclusion is backed by direct citations to Snowflake data warehouse transactions, Mixpanel product analytics, Zendesk support tickets, Salesforce CRM accounts, and CI/CD deploy logs.
2. **Interactive Visual Evidence Graph**: Node-link provenance graph linking `[KPI Anomaly]` → `[West Region / Mobile]` → `[Checkout Release v4.2.0]` → `[Payment Failures +41%]` → `[Zendesk Surge +33%]` → `[CRM Churn Risk]` → `[Hypothesis #1]` → `[Remediation Action]`.
3. **Multi-Dimensional Waterfall Decomposition**: Drills down across Region, Device, Product, Segment, and Payment Method to isolate primary negative variance contributors.
4. **Confidence vs. Certainty Distinction**: Clearly communicates statistical confidence (87%) while explicitly documenting known boundaries and uncertainties for enterprise trust.
5. **Human-in-the-Loop Decision Center**: AI proposes prioritized recommendations; business leaders approve, reject, or reassign actions before execution.
6. **What-If Decision Simulator**: Interactive scenario modeling allowing users to adjust payment failure rates, conversion uplift, and churn to project instant revenue recovery (+₹38.4 Lakh / week).
7. **"Ask InsightFlow" AI Copilot**: Context-aware investigation assistant citing specific evidence records with suggested follow-up queries.
8. **1-Click Live Demo Mode**: Animated progress modal showcasing step-by-step investigation execution in real time.
9. **Executive PDF & CSV Export**: One-page printable C-level briefing document with audit trail and sign-off.
10. **CSV Ingestion Engine**: Drag-and-drop CSV dataset uploader with automatic schema inference, dimension classification, and KPI candidate detection.

---

## 🚀 Quick Start & Installation

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 2. Setup & Database Seeding
```bash
# Clone the repository and navigate into directory
cd ACCENTURE

# Install dependencies
npm install

# Push database schema & populate enterprise demo dataset
npx prisma db push
npm run seed
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Running Automated Tests

Run the Vitest test suite covering statistical anomaly detection, dimensional decomposition, hypothesis scoring, and What-If simulator formulas:
```bash
npm test
```

---

## 🧭 Live Demo Walkthrough Scenario

1. **Executive Dashboard (`/dashboard`)**:
   - Spot the active **Revenue Critical Alert** (₹8.40 Cr vs Expected ₹9.15 Cr, -8.2%, Anomaly Score 78).
   - Click **"Run Demo Investigation"** to watch the animated 6-step progress pipeline.
2. **Investigation Deep-Dive (`/investigations/[id]`)**:
   - **Section 1: What Changed?**: Inspect historical 14-day trend against the 3-sigma expected confidence band.
   - **Section 2: Where Did It Change?**: View waterfall decomposition isolating **West Region (-4.2%)** and **Mobile Devices (-6.0%)**.
   - **Section 3: Why Did It Change?**: Explore ranked hypotheses with confidence score breakdowns (Evidence strength, temporal alignment, metric correlation, cross-source confirmation).
   - **Section 4: Interactive Evidence Graph**: Click graph nodes to inspect underlying system payloads.
   - **Section 5: Evidence Cards**: Review citations to Product Analytics, CI/CD Deploy logs, Zendesk support tickets, and CRM records.
   - **Section 6: Confidence & Uncertainty**: Review known boundaries and empirical verification criteria.
   - **Section 7: Human Approval**: Click **[Approve Action]** on the payment gateway fallback recommendation.
   - **Section 8: "Ask InsightFlow"**: Click the floating copilot button and ask *"Why did revenue drop?"* to inspect evidence citations.
3. **What-If Decision Simulator (`/simulator`)**:
   - Drag the *Payment Failure Rate* slider from 12.8% to 3.2% to see the real-time revenue recovery projection of **+₹38.4 Lakh / week**.
4. **Action Center (`/actions`)**:
   - Inspect approved and dispatched tasks with team assignments and status transitions.
5. **Executive Reports (`/reports`)**:
   - Click **"Print / Save PDF"** or **"Export CSV"** to generate the executive briefing summary.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router), React 18, TypeScript |
| **Styling & UI** | Tailwind CSS, Lucide Icons, Custom Design Tokens |
| **Charts & Visuals** | Recharts, Custom Interactive SVG Evidence Graph |
| **Database & ORM** | SQLite / PostgreSQL, Prisma ORM |
| **AI Reasoning** | OpenAI API abstraction + Deterministic Enterprise Reasoning Fallback |
| **Validation** | Zod |
| **Testing** | Vitest |

---

## 📄 License
Developed for the Accenture AI Hackathon. All rights reserved.
