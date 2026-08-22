import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { buildMultiDimensionalDecomposition } from "@/lib/engine/decomposition";
import { EvidenceSignal } from "@/lib/types";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const investigation = await prisma.investigation.findUnique({
      where: { id },
      include: {
        kpi: {
          include: {
            metrics: {
              orderBy: { timestamp: "asc" },
              take: 14,
            },
          },
        },
        anomaly: true,
        hypotheses: {
          orderBy: { rank: "asc" },
          include: {
            evidenceItems: true,
          },
        },
        evidenceItems: true,
        recommendations: {
          orderBy: { priority: "asc" },
          include: {
            actions: true,
          },
        },
        auditLogs: {
          orderBy: { timestamp: "asc" },
        },
        feedbacks: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    });

    if (!investigation) {
      return NextResponse.json(
        { success: false, error: "Investigation not found" },
        { status: 404 }
      );
    }

    // Build dynamic dimensional decomposition from actual and baseline values
    const actualCr = investigation.anomaly.actualValue / 10000000;
    const baselineCr = investigation.anomaly.baselineValue / 10000000;
    const decompositions = buildMultiDimensionalDecomposition(
      actualCr,
      baselineCr
    );

    // Format hypotheses and attach their respective evidence
    const formattedHypotheses = investigation.hypotheses.map((h) => {
      const affectedDims: string[] = JSON.parse(h.affectedDimensions || "[]");
      const hEvidence: EvidenceSignal[] = h.evidenceItems.map((e) => ({
        id: e.id,
        source: e.source as EvidenceSignal["source"],
        title: e.title,
        metricName: e.metricName || undefined,
        metricChange: e.metricChange || undefined,
        deltaPercent: e.deltaPercent || undefined,
        confidence: e.confidence,
        timestamp: e.timestamp ? e.timestamp.toISOString() : undefined,
        citationRef: e.citationRef,
        rawData: e.rawDataJson ? JSON.parse(e.rawDataJson) : undefined,
      }));

      return {
        id: h.id,
        rank: h.rank,
        title: h.title,
        description: h.description,
        confidenceScore: h.confidenceScore,
        evidenceStrength: h.evidenceStrength,
        temporalAlignment: h.temporalAlignment,
        metricCorrelation: h.metricCorrelation,
        crossSourceScore: h.crossSourceScore,
        contradictorySignals: h.contradictorySignals || undefined,
        affectedDimensions: affectedDims,
        status: h.status as "VALIDATED" | "PLAUSIBLE" | "REJECTED",
        evidence: hEvidence,
        whyRanksFirst:
          h.rank === 1
            ? "Ranked #1 because 5 independent enterprise sources (Product Analytics, CI/CD Deploy Logs, Zendesk Support, CRM Risk, and Warehouse Failures) align both temporally and dimensionally."
            : undefined,
      };
    });

    // Format all general evidence items
    const allEvidence: EvidenceSignal[] = investigation.evidenceItems.map(
      (e) => ({
        id: e.id,
        source: e.source as EvidenceSignal["source"],
        title: e.title,
        metricName: e.metricName || undefined,
        metricChange: e.metricChange || undefined,
        deltaPercent: e.deltaPercent || undefined,
        confidence: e.confidence,
        timestamp: e.timestamp ? e.timestamp.toISOString() : undefined,
        citationRef: e.citationRef,
        rawData: e.rawDataJson ? JSON.parse(e.rawDataJson) : undefined,
      })
    );

    const formatted = {
      id: investigation.id,
      kpiId: investigation.kpiId,
      kpiName: investigation.kpi.name,
      kpiCode: investigation.kpi.code,
      kpiUnit: investigation.kpi.unit,
      kpiFormat: investigation.kpi.format,
      anomaly: {
        id: investigation.anomaly.id,
        kpiId: investigation.kpiId,
        kpiName: investigation.kpi.name,
        detectedAt: investigation.anomaly.detectedAt.toISOString(),
        title: investigation.anomaly.title,
        description: investigation.anomaly.description,
        baselineValue: investigation.anomaly.baselineValue,
        actualValue: investigation.anomaly.actualValue,
        differenceValue: investigation.anomaly.differenceValue,
        differencePercent: investigation.anomaly.differencePercent,
        severity: investigation.anomaly.severity,
        anomalyScore: investigation.anomaly.anomalyScore,
        status: investigation.anomaly.status,
      },
      title: investigation.title,
      status: investigation.status,
      summary: investigation.summary,
      leadingCause: investigation.leadingCause,
      confidenceScore: investigation.confidenceScore,
      uncertaintyNotes: investigation.uncertaintyNotes,
      causalAssessment: investigation.causalAssessment,
      startedAt: investigation.startedAt.toISOString(),
      completedAt: investigation.completedAt
        ? investigation.completedAt.toISOString()
        : null,
      analystName: investigation.analystName,
      actualVsExpectedTrend: investigation.kpi.metrics.map((m) => ({
        timestamp: m.timestamp.toISOString().split("T")[0],
        actual: m.actualValue,
        expected: m.expectedValue,
        baselineLow: m.baselineLow,
        baselineHigh: m.baselineHigh,
        isAnomaly: m.isAnomaly,
      })),
      decompositions,
      hypotheses: formattedHypotheses,
      allEvidence,
      recommendations: investigation.recommendations.map((r) => ({
        id: r.id,
        hypothesisId: r.hypothesisId || undefined,
        title: r.title,
        description: r.description,
        priority: r.priority,
        suggestedOwner: r.suggestedOwner,
        status: r.status,
        rationale: r.rationale,
        estimatedImpact: r.estimatedImpact,
        estimatedValue: r.estimatedValue,
        approvedBy: r.approvedBy || undefined,
        approvedAt: r.approvedAt ? r.approvedAt.toISOString() : undefined,
        actions: r.actions,
      })),
      auditTimeline: investigation.auditLogs.map((log) => ({
        id: log.id,
        actionType: log.actionType,
        actor: log.actor,
        timestamp: log.timestamp.toISOString(),
        description: log.description,
      })),
      feedback: investigation.feedbacks[0] || null,
    };

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Error fetching investigation detail:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch investigation" },
      { status: 500 }
    );
  }
}
