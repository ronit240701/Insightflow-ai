import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const kpis = await prisma.kpi.findMany({
      include: {
        metrics: {
          orderBy: { timestamp: "asc" },
          take: 14,
        },
        anomalies: {
          where: { status: "ACTIVE" },
          orderBy: { detectedAt: "desc" },
          take: 1,
        },
      },
      orderBy: { currentAnomalyScore: "desc" },
    });

    const formatted = kpis.map((kpi) => ({
      id: kpi.id,
      name: kpi.name,
      code: kpi.code,
      description: kpi.description,
      unit: kpi.unit,
      format: kpi.format,
      category: kpi.category,
      frequency: kpi.frequency,
      targetValue: kpi.targetValue,
      currentValue: kpi.currentValue,
      previousValue: kpi.previousValue,
      changePercent: kpi.changePercent,
      currentAnomalyScore: kpi.currentAnomalyScore,
      status: kpi.status,
      activeAnomaly: kpi.anomalies[0] || null,
      sparklineData: kpi.metrics.map((m) => ({
        time: m.timestamp.toISOString().split("T")[0],
        value: m.actualValue,
        expected: m.expectedValue,
        isAnomaly: m.isAnomaly,
      })),
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Error fetching KPIs:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch KPIs" },
      { status: 500 }
    );
  }
}
