import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const investigations = await prisma.investigation.findMany({
      include: {
        kpi: true,
        anomaly: true,
        hypotheses: {
          orderBy: { rank: "asc" },
          take: 1,
        },
        recommendations: {
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { startedAt: "desc" },
    });

    const formatted = investigations.map((inv) => ({
      id: inv.id,
      kpiId: inv.kpiId,
      kpiName: inv.kpi.name,
      kpiCode: inv.kpi.code,
      title: inv.title,
      status: inv.status,
      summary: inv.summary,
      leadingCause: inv.leadingCause,
      confidenceScore: inv.confidenceScore,
      startedAt: inv.startedAt.toISOString(),
      completedAt: inv.completedAt ? inv.completedAt.toISOString() : null,
      analystName: inv.analystName,
      anomaly: {
        id: inv.anomaly.id,
        differencePercent: inv.anomaly.differencePercent,
        severity: inv.anomaly.severity,
        anomalyScore: inv.anomaly.anomalyScore,
        actualValue: inv.anomaly.actualValue,
        baselineValue: inv.anomaly.baselineValue,
      },
      pendingRecommendationsCount: inv.recommendations.filter(
        (r) => r.status === "PENDING_APPROVAL"
      ).length,
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Error fetching investigations:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch investigations" },
      { status: 500 }
    );
  }
}
