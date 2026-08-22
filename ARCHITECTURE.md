# InsightFlow AI: Technical Architecture

**From KPI Alerts to Confident Decisions**
An enterprise-grade AI-powered KPI investigation copilot for business leaders, analysts, and decision-makers.

---

## 1. System Topology & Data Flow

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND (Next.js 14 App Router)                          │
│   Landing Page  │ Executive Dashboard │ Deep-Dive Investigation │ Interactive Graph    │
│   Simulator UI  │ Action Center       │ Data Sources & CSV      │ Executive PDF Export │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │ REST APIs / Next.js Server Handlers
┌───────────────────────────────────────────▼────────────────────────────────────────────┐
│                             BACKEND ANALYTICAL ENGINE                                  │
│  ┌─────────────────────────────────┐        ┌──────────────────────────────────────┐   │
│  │   Statistical Anomaly Engine    │        │  Multi-Dimensional Decomposition    │   │
│  │ (Rolling Mean, StdDev, z-score, │        │ (Region, Device, Product, Segment,   │   │
│  │  IQR Envelope, EWMA, 0-100)     │        │  Payment Method, Waterfall Deltas)   │   │
│  └─────────────────────────────────┘        └──────────────────────────────────────┘   │
│  ┌─────────────────────────────────┐        ┌──────────────────────────────────────┐   │
│  │  Cross-Source Evidence Correlator│       │  Hypothesis Generation & Scoring     │   │
│  │ (Sales DW, Mixpanel, Zendesk,   │        │  Hypothesis Score =                  │   │
│  │  Salesforce CRM, Deploy Logs)   │        │  (Evidence + Temporal + Metric +     │   │
│  └─────────────────────────────────┘        │   CrossSource) / Contradictory       │   │
│  ┌─────────────────────────────────┐        └──────────────────────────────────────┘   │
│  │  Hybrid AI Reasoning Layer      │        ┌──────────────────────────────────────┐   │
│  │ (OpenAI Schema Integration +    │        │   Human-in-the-Loop Governance       │   │
│  │  Deterministic Fallback Engine) │        │ (Approve, Reject, Reassign & Audit)  │   │
│  └─────────────────────────────────┘        └──────────────────────────────────────┘   │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │
┌───────────────────────────────────────────▼────────────────────────────────────────────┐
│                         PERSISTENCE & DATA LAYER (Prisma ORM)                          │
│   Kpi & Metrics Series   │ Anomaly Records     │ Investigations & Hypotheses           │
│   Evidence Items         │ Support Tickets     │ CRM Accounts & Churn Risks            │
│   CI/CD Release Events   │ Action Items        │ Audit Timeline & Compliance Logs      │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Core Workflow Stages

### Phase 1: DETECT (Autonomous Anomaly Detection)
- Computes rolling 14-day statistical baseline: Mean ($\mu$), Standard Deviation ($\sigma$), and Exponentially Weighted Moving Average ($\text{EWMA}$).
- Evaluates statistical z-score:
  $$z = \frac{|\text{actual} - \text{expected}|}{\sigma}$$
- Maps composite 0–100 Anomaly Score based on z-score component, percentage baseline deviation, and Interquartile Range (IQR).
- Automatically classifies into Severity Levels: **NORMAL**, **WATCH**, **SIGNIFICANT**, **CRITICAL**.

### Phase 2: DECOMPOSE (Multi-Dimensional Root Cause Isolation)
- Drills down across five dimensional axes:
  1. **Region**: North, South, East, West
  2. **Device**: Mobile (iOS & Android), Desktop Web, Tablet
  3. **Product Category**: Enterprise Cloud Suite, Security Shield Pro, Data Platform Pro, Customer 360 AI
  4. **Customer Segment**: Enterprise Accounts, Mid-Market, SMB & Retail
  5. **Payment Method**: Credit Card (Mobile SDK), UPI Instant Pay, Corporate Bank Transfer
- Calculates waterfall contribution percentage for each slice and identifies the primary negative driver.

### Phase 3: EXPLAIN (Cross-Source Evidence & Hypothesis Scoring)
- Correlates signals across 5 enterprise systems:
  - **Product Analytics**: Payment failure error spike (+41%) and mobile conversion drop (-24%).
  - **CI/CD Deployment Logs**: Checkout Service v4.2.0 deployed 15 minutes prior to anomaly surge.
  - **Zendesk Support**: 10+ critical tickets citing `ERR_3DS2_TOKEN_INVALID`.
  - **Salesforce CRM**: ₹1.02 Cr in enterprise renewal contracts flagged at high churn risk.
  - **Sales Warehouse**: ₹38.4 lakh in failed credit card transactions in West region.
- Generates candidate hypotheses and ranks them using normalized multi-signal confidence:
  $$\text{Confidence Score} = \frac{0.30 \cdot E + 0.25 \cdot T + 0.25 \cdot M + 0.20 \cdot C}{\text{Contradictory Penalty}}$$

### Phase 4: ACT (Human-in-the-Loop & Decision Simulation)
- The **What-If Decision Simulator** models dynamic operational levers (payment failure rates, conversion uplift, traffic, AOV, churn) to project revenue recovery (+₹38.4 Lakh / week).
- Recommendations strictly require **Human Approval** before execution.
- All actions, approvals, rejections, and feedback are recorded in an immutable, auditable compliance timeline.

---

## 3. Technology Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide React, Recharts
- **Backend APIs**: Next.js API Routes (REST), Zod schema validation
- **Database & ORM**: SQLite (default local) / PostgreSQL, Prisma ORM
- **AI & Reasoning**: OpenAI LLM abstraction + Deterministic statistical reasoning engine fallback
- **Testing**: Vitest test suite for analytical algorithms and simulator formulas
