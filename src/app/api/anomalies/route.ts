import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const anomalies = await prisma.anomaly.findMany({
      include: {
        kpi: true,
        investigations: {
          take: 1,
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { detectedAt: "desc" },
    });

    const formatted = anomalies.map((a) => ({
      id: a.id,
      kpiId: a.kpiId,
      kpiName: a.kpi.name,
      kpiCode: a.kpi.code,
      detectedAt: a.detectedAt.toISOString(),
      title: a.title,
      description: a.description,
      baselineValue: a.baselineValue,
      actualValue: a.actualValue,
      differenceValue: a.differenceValue,
      differencePercent: a.differencePercent,
      severity: a.severity,
      anomalyScore: a.anomalyScore,
      status: a.status,
      investigationId: a.investigations[0]?.id || null,
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Error fetching anomalies:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch anomalies" },
      { status: 500 }
    );
  }
}
