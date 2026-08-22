import { NextResponse } from "next/server";
import { answerInvestigationQuery } from "@/lib/engine/aiReasoning";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question, investigationId } = body;

    if (!question) {
      return NextResponse.json(
        { success: false, error: "Question is required" },
        { status: 400 }
      );
    }

    // Attempt to load context from investigation if provided
    let kpiName = "Revenue";
    let actualValue = "₹8.40 Cr";
    let expectedValue = "₹9.15 Cr";
    let differencePercent = -8.2;

    if (investigationId) {
      const inv = await prisma.investigation.findUnique({
        where: { id: investigationId },
        include: { kpi: true, anomaly: true },
      });
      if (inv) {
        kpiName = inv.kpi.name;
        actualValue = `₹${(inv.anomaly.actualValue / 10000000).toFixed(2)} Cr`;
        expectedValue = `₹${(inv.anomaly.baselineValue / 10000000).toFixed(2)} Cr`;
        differencePercent = inv.anomaly.differencePercent;
      }
    }

    const response = answerInvestigationQuery(question, {
      kpiName,
      actualValue,
      expectedValue,
      differencePercent,
      evidence: [],
      hypotheses: [],
      recommendations: [],
    });

    return NextResponse.json({
      success: true,
      data: response,
    });
  } catch (error) {
    console.error("Error in Ask InsightFlow:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process question" },
      { status: 500 }
    );
  }
}
