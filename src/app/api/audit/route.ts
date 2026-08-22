import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const auditLogs = await prisma.auditLog.findMany({
      include: {
        investigation: {
          include: {
            kpi: true,
          },
        },
      },
      orderBy: { timestamp: "desc" },
      take: 100,
    });

    const formatted = auditLogs.map((log) => ({
      id: log.id,
      actionType: log.actionType,
      actor: log.actor,
      timestamp: log.timestamp.toISOString(),
      description: log.description,
      investigationId: log.investigationId,
      kpiName: log.investigation?.kpi?.name || "System Event",
      metadata: log.metadataJson ? JSON.parse(log.metadataJson) : null,
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Error fetching audit logs:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch audit logs" },
      { status: 500 }
    );
  }
}
