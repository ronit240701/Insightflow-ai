import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const sources = await prisma.dataSource.findMany({
      orderBy: { createdAt: "asc" },
    });

    const formatted = sources.map((s) => ({
      id: s.id,
      name: s.name,
      type: s.type,
      status: s.status,
      recordCount: s.recordCount,
      lastSyncAt: s.lastSyncAt.toISOString(),
      config: s.configJson ? JSON.parse(s.configJson) : null,
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Error fetching data sources:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch data sources" },
      { status: 500 }
    );
  }
}
