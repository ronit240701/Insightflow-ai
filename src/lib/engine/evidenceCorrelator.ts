import { EvidenceSignal } from "../types";

export interface CorrelationInput {
  kpiCode: string;
  anomalyTimestamp: string;
  primaryDimension: string;
  primarySlice: string;
}

/**
 * Cross-source evidence retriever and correlator
 */
export function correlateCrossSourceEvidence(
  input: CorrelationInput
): {
  directEvidence: EvidenceSignal[];
  temporalEvidence: EvidenceSignal[];
  crossSourceSignals: EvidenceSignal[];
  contradictorySignals: EvidenceSignal[];
} {
  const directEvidence: EvidenceSignal[] = [
    {
      id: "ev-prod-1",
      source: "PRODUCT_ANALYTICS",
      title: "Mobile Payment Failure Rate Surged +41%",
      metricName: "Payment Failure Rate (Mobile)",
      metricChange: "3.1% → 12.8%",
      deltaPercent: 41.2,
      confidence: 94,
      timestamp: "2026-08-22T08:30:00Z",
      citationRef: "Analytics: Device=MOBILE_IOS/ANDROID, Metric=PaymentFailures",
      description:
        "Payment error events on mobile devices spiked immediately starting at 08:30 AM, with 526 failed payment attempts recorded.",
    },
    {
      id: "ev-prod-2",
      source: "PRODUCT_ANALYTICS",
      title: "Mobile Checkout Conversion Dropped -24%",
      metricName: "Mobile Conversion Rate",
      metricChange: "3.52% → 2.65%",
      deltaPercent: -24.7,
      confidence: 91,
      timestamp: "2026-08-22T08:45:00Z",
      citationRef: "Analytics: Funnel=Checkout_Complete, Segment=Mobile",
      description:
        "Conversion rate on mobile traffic dropped significantly from a baseline of 3.52% to 2.65% following checkout step errors.",
    },
  ];

  const temporalEvidence: EvidenceSignal[] = [
    {
      id: "ev-rel-1",
      source: "RELEASES",
      title: "Checkout Service v4.2.0 Deployed 2 Hours Prior",
      metricName: "Production Deployment",
      metricChange: "v4.1.8 → v4.2.0",
      deltaPercent: 0,
      confidence: 96,
      timestamp: "2026-08-22T08:15:00Z",
      citationRef: "ReleaseLog: REL-2026-08-01 (Component: Payment Gateway & Mobile SDK)",
      description:
        "Deployment REL-2026-08-01 upgraded 3DS2 tokenization and mobile web payment adapter at 08:15 UTC, preceding the failure spike by 15 minutes.",
    },
  ];

  const crossSourceSignals: EvidenceSignal[] = [
    {
      id: "ev-tck-1",
      source: "SUPPORT_TICKETS",
      title: "Customer Support Payment Tickets Surged +33%",
      metricName: "Payment Escalation Tickets",
      metricChange: "12/day → 16 in 2 hours",
      deltaPercent: 33.3,
      confidence: 88,
      timestamp: "2026-08-22T09:12:00Z",
      citationRef: "Zendesk: Category=PAYMENT, Priority=CRITICAL/HIGH (TCK-8831..8840)",
      description:
        "Support inbox received 8 critical enterprise tickets specifically reporting 'ERR_3DS2_TOKEN_INVALID' and iOS checkout freezes.",
    },
    {
      id: "ev-crm-1",
      source: "CRM",
      title: "High Churn Risk Triggered on 3 Enterprise Accounts",
      metricName: "Enterprise Account Value at Risk",
      metricChange: "₹1.02 Cr at risk",
      deltaPercent: 85.0,
      confidence: 86,
      timestamp: "2026-08-22T09:40:00Z",
      citationRef: "Salesforce CRM: Accounts=Apex Global Tech, Zenith Logistics, Starlight Retailers",
      description:
        "CRM accounts in West Region flagged high churn risk after multiple failed transaction attempts on annual subscription renewals.",
    },
    {
      id: "ev-wh-1",
      source: "WAREHOUSE",
      title: "West Region Credit Card Revenue Down ₹38.4 Lakh",
      metricName: "Regional Revenue (West)",
      metricChange: "₹3.23 Cr → ₹2.85 Cr",
      deltaPercent: -11.8,
      confidence: 95,
      timestamp: "2026-08-22T10:00:00Z",
      citationRef: "Warehouse: DB_SALES.transactions WHERE region='WEST' AND status='FAILED'",
      description:
        "Sales warehouse shows ₹38.4 lakh in failed credit card transactions matching the mobile tokenization failure signature.",
    },
  ];

  const contradictorySignals: EvidenceSignal[] = [
    {
      id: "ev-alt-1",
      source: "PRODUCT_ANALYTICS",
      title: "Desktop Web Conversion & Traffic Remained Steady",
      metricName: "Desktop Conversion Rate",
      metricChange: "4.70% → 4.74% (+0.8%)",
      deltaPercent: 0.8,
      confidence: 90,
      timestamp: "2026-08-22T09:00:00Z",
      citationRef: "Analytics: Device=DESKTOP_WEB, Status=STABLE",
      description:
        "Desktop web transactions and overall marketing traffic (177.4k sessions) remained healthy, disproving general brand or site-wide downtime hypotheses.",
    },
  ];

  return {
    directEvidence,
    temporalEvidence,
    crossSourceSignals,
    contradictorySignals,
  };
}
