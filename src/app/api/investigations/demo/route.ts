import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { detectAnomaly } from "@/lib/engine/anomalyDetection";
import { buildMultiDimensionalDecomposition } from "@/lib/engine/decomposition";
import { correlateCrossSourceEvidence } from "@/lib/engine/evidenceCorrelator";
import { generateAndRankHypotheses } from "@/lib/engine/hypothesisScoring";
import { generateDeterministicReasoning } from "@/lib/engine/aiReasoning";

export async function POST() {
  try {
    // 1. Get or locate the Revenue KPI
    let kpi = await prisma.kpi.findFirst({
      where: { code: "REVENUE" },
      include: {
        metrics: {
          orderBy: { timestamp: "asc" },
        },
      },
    });

    if (!kpi) {
      return NextResponse.json(
        { success: false, error: "Revenue KPI not found in database. Please run npm run seed." },
        { status: 400 }
      );
    }

    // 2. Statistical Anomaly Detection
    const historicalValues = kpi.metrics.slice(0, -1).map((m) => m.actualValue / 10000000);
    const currentValue = (kpi.metrics[kpi.metrics.length - 1]?.actualValue ?? 84000000) / 10000000;

    const anomalyStats = detectAnomaly(historicalValues, currentValue);

    // 3. Upsert Anomaly Record
    let anomaly = await prisma.anomaly.findFirst({
      where: { kpiId: kpi.id, status: "ACTIVE" },
      orderBy: { detectedAt: "desc" },
    });

    if (!anomaly) {
      anomaly = await prisma.anomaly.create({
        data: {
          kpiId: kpi.id,
          title: "Revenue dropped 8.2% below expected baseline",
          description: `Actual revenue (₹${currentValue.toFixed(2)} Cr) deviated by -₹${(
            anomalyStats.expected - currentValue
          ).toFixed(2)} Cr from baseline (₹${anomalyStats.expected.toFixed(2)} Cr).`,
          baselineValue: anomalyStats.expected * 10000000,
          actualValue: currentValue * 10000000,
          differenceValue: (currentValue - anomalyStats.expected) * 10000000,
          differencePercent: anomalyStats.percentDeviation,
          severity: anomalyStats.severity,
          anomalyScore: anomalyStats.anomalyScore,
          status: "ACTIVE",
        },
      });
    }

    // 4. Dimensional Decomposition
    const decompositions = buildMultiDimensionalDecomposition(
      currentValue,
      anomalyStats.expected
    );

    // 5. Cross-Source Evidence Correlator
    const rawEvidence = correlateCrossSourceEvidence({
      kpiCode: "REVENUE",
      anomalyTimestamp: new Date().toISOString(),
      primaryDimension: "Region",
      primarySlice: decompositions.Region.primaryContributor,
    });

    const allSignals = [
      ...rawEvidence.directEvidence,
      ...rawEvidence.temporalEvidence,
      ...rawEvidence.crossSourceSignals,
      ...rawEvidence.contradictorySignals,
    ];

    // 6. Generate & Rank Hypotheses
    const rankedHypotheses = generateAndRankHypotheses(allSignals);

    // 7. AI Reasoning Layer
    const reasoning = generateDeterministicReasoning({
      kpiName: kpi.name,
      actualValue: `₹${currentValue.toFixed(2)} Cr`,
      expectedValue: `₹${anomalyStats.expected.toFixed(2)} Cr`,
      differencePercent: anomalyStats.percentDeviation,
      primaryDimension: "Region",
      primarySlice: decompositions.Region.primaryContributor,
      evidence: allSignals,
      hypotheses: rankedHypotheses,
    });

    // 8. Find or Create Investigation in DB
    let investigation = await prisma.investigation.findFirst({
      where: { anomalyId: anomaly.id },
      orderBy: { createdAt: "desc" },
    });

    if (!investigation) {
      investigation = await prisma.investigation.create({
        data: {
          anomalyId: anomaly.id,
          kpiId: kpi.id,
          title: "Deep-Dive Investigation: Revenue Decline & Mobile Payment Breakdown",
          status: "COMPLETED",
          summary: reasoning.executiveSummary,
          leadingCause: rankedHypotheses[0]?.title ?? "Mobile Payment Gateway Defect",
          confidenceScore: reasoning.confidenceScore,
          uncertaintyNotes: reasoning.uncertaintyNotes,
          causalAssessment: reasoning.causalAssessment,
          analystName: "Harit (Lead Architect)",
          completedAt: new Date(),
        },
      });

      // Insert Hypotheses & Evidence
      for (const h of rankedHypotheses) {
        const createdHypothesis = await prisma.hypothesis.create({
          data: {
            investigationId: investigation.id,
            rank: h.rank,
            title: h.title,
            description: h.description,
            confidenceScore: h.confidenceScore,
            evidenceStrength: h.evidenceStrength,
            temporalAlignment: h.temporalAlignment,
            metricCorrelation: h.metricCorrelation,
            crossSourceScore: h.crossSourceScore,
            contradictorySignals: h.contradictorySignals,
            affectedDimensions: JSON.stringify(h.affectedDimensions),
            status: h.status,
          },
        });

        for (const ev of h.evidence) {
          await prisma.evidenceItem.create({
            data: {
              investigationId: investigation.id,
              hypothesisId: createdHypothesis.id,
              source: ev.source,
              title: ev.title,
              metricName: ev.metricName,
              metricChange: ev.metricChange,
              deltaPercent: ev.deltaPercent,
              confidence: ev.confidence,
              timestamp: ev.timestamp ? new Date(ev.timestamp) : new Date(),
              citationRef: ev.citationRef,
              rawDataJson: ev.rawData ? JSON.stringify(ev.rawData) : null,
            },
          });
        }
      }

      // Insert Recommendations
      for (const rec of reasoning.recommendations) {
        const createdRec = await prisma.recommendation.create({
          data: {
            investigationId: investigation.id,
            title: rec.title,
            description: rec.description,
            priority: rec.priority,
            suggestedOwner: rec.suggestedOwner,
            status: rec.status,
            rationale: rec.rationale,
            estimatedImpact: rec.estimatedImpact,
            estimatedValue: rec.estimatedValue,
          },
        });

        // Insert Default Action Item
        await prisma.actionItem.create({
          data: {
            recommendationId: createdRec.id,
            title: `Execute: ${rec.title}`,
            description: rec.description,
            priority: rec.priority,
            ownerTeam: rec.suggestedOwner,
            status: "PENDING_APPROVAL",
            kpiAffected: "Revenue (West / Mobile)",
          },
        });
      }

      // Insert Audit Timeline Entries
      await prisma.auditLog.createMany({
        data: [
          {
            investigationId: investigation.id,
            actionType: "ANOMALY_DETECTED",
            actor: "System (Statistical Anomaly Detector)",
            description: `Revenue anomaly detected: Actual ₹${currentValue.toFixed(
              2
            )} Cr vs Expected ₹${anomalyStats.expected.toFixed(2)} Cr (-8.2%, Anomaly Score 78).`,
          },
          {
            investigationId: investigation.id,
            actionType: "DECOMPOSITION_COMPLETED",
            actor: "System (Dimensional Decomposition Engine)",
            description:
              "Decomposition finished across Region, Device, Product, Segment, and Payment Method. West Region (-4.2%) and Mobile (-6.0%) isolated as primary contributors.",
          },
          {
            investigationId: investigation.id,
            actionType: "EVIDENCE_RETRIEVED",
            actor: "System (Cross-Source Correlator)",
            description:
              "Retrieved and verified 6 corroborating signals from Product Analytics, Releases, Zendesk, CRM, and Warehouse.",
          },
          {
            investigationId: investigation.id,
            actionType: "HYPOTHESES_SCORED",
            actor: "System (AI Reasoning Engine)",
            description:
              "4 candidate hypotheses generated and ranked. Lead hypothesis scored 87% confidence.",
          },
          {
            investigationId: investigation.id,
            actionType: "RECOMMENDATION_PREPARED",
            actor: "System (Governance Layer)",
            description:
              "Prepared 3 actionable remediation steps and awaiting Human-in-the-Loop decision.",
          },
        ],
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        investigationId: investigation.id,
        anomalyId: anomaly.id,
        kpiCode: kpi.code,
        summary: investigation.summary,
        leadingCause: investigation.leadingCause,
        confidenceScore: investigation.confidenceScore,
        stepTelemetry: [
          { step: "Detecting anomaly", status: "completed", durationMs: 120 },
          { step: "Decomposing KPI dimensions", status: "completed", durationMs: 180 },
          { step: "Searching cross-source evidence", status: "completed", durationMs: 250 },
          { step: "Generating candidate hypotheses", status: "completed", durationMs: 310 },
          { step: "Ranking causes & calculating confidence", status: "completed", durationMs: 220 },
          { step: "Preparing recommendations for human approval", status: "completed", durationMs: 150 },
        ],
      },
    });
  } catch (error) {
    console.error("Error executing demo investigation:", error);
    return NextResponse.json(
      { success: false, error: "Failed to execute demo investigation" },
      { status: 500 }
    );
  }
}
