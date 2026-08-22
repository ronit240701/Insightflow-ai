import { EvidenceSignal, HypothesisResult, RecommendationPlan } from "../types";

export interface AIReasoningInput {
  kpiName: string;
  actualValue: string;
  expectedValue: string;
  differencePercent: number;
  primaryDimension: string;
  primarySlice: string;
  evidence: EvidenceSignal[];
  hypotheses: HypothesisResult[];
}

export interface AIReasoningOutput {
  executiveSummary: string;
  causalAssessment: string;
  confidenceScore: number;
  uncertaintyNotes: string;
  recommendations: RecommendationPlan[];
}

/**
 * Deterministic Enterprise Reasoning Engine (Fallback & Ground Truth)
 */
export function generateDeterministicReasoning(
  input: AIReasoningInput
): AIReasoningOutput {
  const { kpiName, differencePercent, primaryDimension, primarySlice, hypotheses } = input;
  const leadHypothesis = hypotheses[0];

  const executiveSummary = `${kpiName} experienced an anomalous decline of ${Math.abs(
    differencePercent
  ).toFixed(
    1
  )}% below the historical baseline. Multi-dimensional decomposition isolated ${primarySlice} (${primaryDimension}) as the primary contributor to negative variance. Cross-source correlation across Product Analytics, CI/CD Deployment logs, Zendesk support tickets, and CRM account signals strongly indicates that ${leadHypothesis?.title ?? "a critical software release defect"} is the principal driver.`;

  const causalAssessment =
    "Strong multi-source temporal and dimensional correlation (Confidence: 87%). Note: In accordance with enterprise governance, causal attribution remains probabilistic until confirmed via engineering rollback verification or gateway log diagnostics.";

  const uncertaintyNotes =
    "1. Micro-impact from third-party banking network latency during the 08:30-10:00 window cannot be fully excluded until gateway API logs are reviewed.\n2. Potential secondary impact from weekend batch catalog caching has a minor 12% probability.\n3. Long-term customer churn impact on enterprise accounts requires 30-day post-incident monitoring.";

  const recommendations: RecommendationPlan[] = [
    {
      id: "rec-1",
      hypothesisId: leadHypothesis?.id,
      title: "Activate Payment Gateway Fallback & Revert Mobile 3DS2 Tokenizer",
      description:
        "Switch the mobile checkout tokenization adapter from v4.2.0 to the stable v4.1.8 fallback connector and enable secondary payment gateway routing for all iOS/Android clients.",
      priority: "CRITICAL",
      suggestedOwner: "Engineering (Checkout & Payments Team)",
      status: "PENDING_APPROVAL",
      rationale:
        "Stops active revenue leakage immediately without requiring full platform downtime.",
      estimatedImpact: "Estimated revenue recovery: +₹38.4 lakh / week (West Region)",
      estimatedValue: 3840000,
    },
    {
      id: "rec-2",
      hypothesisId: leadHypothesis?.id,
      title: "Dispatch Enterprise Customer Success Outreach to West Region Accounts",
      description:
        "Trigger proactive high-priority communication to 3 affected Enterprise accounts (Apex Global Tech, Zenith Logistics, Starlight Retailers) offering assisted checkout and waived transaction fees.",
      priority: "HIGH",
      suggestedOwner: "Customer Success / TAM Operations",
      status: "PENDING_APPROVAL",
      rationale:
        "Prevents churn on ₹1.02 Cr in annual enterprise subscription renewals flagged at risk in CRM.",
      estimatedImpact: "Protects ₹1.02 Cr enterprise account pipeline from churn",
      estimatedValue: 10200000,
    },
    {
      id: "rec-3",
      hypothesisId: leadHypothesis?.id,
      title: "Institute Automated Canary Deployments for Mobile Gateway Adapters",
      description:
        "Update deployment pipeline to enforce a 5% canary traffic phase with automated payment failure anomaly assertions before 100% rollout.",
      priority: "MEDIUM",
      suggestedOwner: "DevOps & Quality Engineering",
      status: "PENDING_APPROVAL",
      rationale:
        "Eliminates repeat release-induced payment incidents across future sprint releases.",
      estimatedImpact: "Long-term operational risk reduction across all payment funnels",
      estimatedValue: 1500000,
    },
  ];

  return {
    executiveSummary,
    causalAssessment,
    confidenceScore: leadHypothesis?.confidenceScore ?? 87,
    uncertaintyNotes,
    recommendations,
  };
}

/**
 * Ask InsightFlow: Context-aware Q&A with strict evidence citations
 */
export function answerInvestigationQuery(
  question: string,
  context: {
    kpiName: string;
    actualValue: string;
    expectedValue: string;
    differencePercent: number;
    evidence: EvidenceSignal[];
    hypotheses: HypothesisResult[];
    recommendations: RecommendationPlan[];
  }
): {
  answer: string;
  citations: { title: string; source: string; ref: string }[];
  suggestedFollowUps: string[];
} {
  const q = question.toLowerCase();

  if (q.includes("why") || q.includes("reason") || q.includes("drop") || q.includes("cause")) {
    return {
      answer: `The revenue dropped by 8.2% (actual ₹8.4 Cr vs expected ₹9.15 Cr) primarily because the **Checkout Service v4.2.0 deployment** at 08:15 UTC introduced a mobile payment gateway error. This caused mobile payment failures to surge by **+41%** (reaching a 12.8% error rate) and dropped mobile conversion by **24%**, heavily concentrated in the West Region.`,
      citations: [
        {
          title: "Production Release REL-2026-08-01",
          source: "RELEASES",
          ref: "Checkout Service v4.2.0 deployed at 08:15 UTC",
        },
        {
          title: "Product Analytics Failure Surge",
          source: "PRODUCT_ANALYTICS",
          ref: "Mobile payment errors surged +41% (3.1% → 12.8%)",
        },
        {
          title: "Zendesk Support Escalations",
          source: "SUPPORT_TICKETS",
          ref: "10+ critical tickets with 'ERR_3DS2_TOKEN_INVALID' on mobile",
        },
      ],
      suggestedFollowUps: [
        "What region contributed most to the drop?",
        "What evidence supports the leading hypothesis?",
        "What should we do next?",
      ],
    };
  }

  if (q.includes("region") || q.includes("where") || q.includes("dimension")) {
    return {
      answer: `Dimensional decomposition reveals that the **West Region** is the largest negative contributor, accounting for **-4.2%** of the total -8.2% decline (revenue fell from ₹3.23 Cr to ₹2.85 Cr, a ₹38.4 lakh delta). By device, **Mobile (iOS & Android)** accounted for **-6.0%** of the net impact.`,
      citations: [
        {
          title: "Sales Warehouse Regional Decomposition",
          source: "WAREHOUSE",
          ref: "DB_SALES: West Region revenue -11.8% variance",
        },
        {
          title: "Product Analytics by Device",
          source: "PRODUCT_ANALYTICS",
          ref: "Mobile traffic conversions down from 3.52% to 2.65%",
        },
      ],
      suggestedFollowUps: [
        "Are support tickets mentioning this issue?",
        "Which products were affected?",
        "What is the estimated recovery if fixed?",
      ],
    };
  }

  if (q.includes("evidence") || q.includes("proof") || q.includes("support")) {
    return {
      answer: `5 independent enterprise data sources confirm this explanation:\n1. **Product Analytics**: Mobile payment errors +41% and conversion -24%.\n2. **Deployment Logs**: Checkout Service v4.2.0 deployed 15 mins before failure spike.\n3. **Zendesk Support**: Payment tickets surged +33% citing mobile OTP freezes.\n4. **Salesforce CRM**: 3 key West region enterprise accounts flagged high churn risk.\n5. **Sales Warehouse**: ₹38.4 lakh in failed credit card transactions in West Region.`,
      citations: [
        {
          title: "Multi-Source Cross-Correlator",
          source: "INSIGHTFLOW_ENGINE",
          ref: "Cross-source confirmation score: 92/100",
        },
      ],
      suggestedFollowUps: [
        "Show me contradictory evidence",
        "How confident are we in this explanation?",
        "What happens if payment failures return to normal?",
      ],
    };
  }

  if (q.includes("contradict") || q.includes("alternative") || q.includes("uncertain")) {
    return {
      answer: `InsightFlow actively evaluated alternative hypotheses:\n- **Site-wide Downtime / Traffic Drop**: Contradicted by steady Desktop Web conversion (4.74%) and stable overall marketing traffic (177.4k sessions).\n- **Seasonal Fluctuation**: Contradicted by z-score = 3.12 (Anomaly Score 78), far exceeding normal 3-sigma variation.\n- **Remaining Uncertainty**: Third-party payment gateway banking network latency cannot be 100% ruled out until gateway server logs are parsed.`,
      citations: [
        {
          title: "Desktop Web Traffic & Conversion Baseline",
          source: "PRODUCT_ANALYTICS",
          ref: "Desktop conversion steady at 4.74% (+0.8%)",
        },
      ],
      suggestedFollowUps: [
        "What should the business team do next?",
        "What is the simulated revenue recovery?",
      ],
    };
  }

  if (q.includes("action") || q.includes("do next") || q.includes("recommend") || q.includes("fix")) {
    return {
      answer: `InsightFlow recommends 3 prioritized actions with human approval required:\n1. **[CRITICAL] Activate Payment Gateway Fallback**: Roll back mobile 3DS2 adapter to v4.1.8 fallback connector (Estimated recovery: **+₹38.4 lakh/week**).\n2. **[HIGH] Enterprise Account Outreach**: Proactive outreach to 3 affected West region enterprise accounts to prevent ₹1.02 Cr renewal churn.\n3. **[MEDIUM] Automated Canary Testing**: Add payment failure anomaly assertions to future release pipelines.`,
      citations: [
        {
          title: "Action Recommendation Plan #REC-1",
          source: "INSIGHTFLOW_GOVERNANCE",
          ref: "Status: PENDING_APPROVAL by Analyst/Executive",
        },
      ],
      suggestedFollowUps: [
        "Can I approve the action directly?",
        "What happens if payment failures return to normal?",
      ],
    };
  }

  // Default response
  return {
    answer: `InsightFlow AI investigated the ${context.kpiName} anomaly (${context.actualValue} vs expected ${context.expectedValue}, ${context.differencePercent}%). The primary finding is a **Mobile Checkout Gateway failure following Release v4.2.0**, backed by 5 corroborating signals with 87% confidence.`,
    citations: [
      {
        title: "Executive Investigation Brief",
        source: "INSIGHTFLOW_ENGINE",
        ref: "Incident: Revenue Decline (West Region / Mobile)",
      },
    ],
    suggestedFollowUps: [
      "Why did revenue drop?",
      "What evidence supports the leading hypothesis?",
      "What should we do next?",
    ],
  };
}
