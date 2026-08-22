import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const actions = await prisma.actionItem.findMany({
      include: {
        recommendation: {
          include: {
            investigation: {
              include: {
                kpi: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formatted = actions.map((a) => ({
      id: a.id,
      title: a.title,
      description: a.description,
      priority: a.priority,
      ownerTeam: a.ownerTeam,
      assignee: a.assignee || "Unassigned",
      status: a.status,
      dueDate: a.dueDate ? a.dueDate.toISOString() : null,
      kpiAffected: a.kpiAffected,
      resolutionNotes: a.resolutionNotes,
      createdAt: a.createdAt.toISOString(),
      recommendationId: a.recommendationId,
      investigationId: a.recommendation?.investigationId || null,
      kpiName: a.recommendation?.investigation?.kpi?.name || "Revenue",
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Error fetching actions:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch actions" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, priority, ownerTeam, assignee, kpiAffected, recommendationId } =
      body;

    if (!title || !ownerTeam) {
      return NextResponse.json(
        { success: false, error: "Title and owner team are required" },
        { status: 400 }
      );
    }

    const action = await prisma.actionItem.create({
      data: {
        title,
        description: description || "",
        priority: priority || "HIGH",
        ownerTeam,
        assignee: assignee || "Engineering Lead",
        kpiAffected: kpiAffected || "Revenue",
        recommendationId: recommendationId || null,
        status: "PENDING_APPROVAL",
      },
    });

    await prisma.auditLog.create({
      data: {
        actionType: "ACTION_CREATED",
        actor: "Harit (Lead Architect)",
        description: `Created new action item: "${title}" assigned to ${ownerTeam}.`,
      },
    });

    return NextResponse.json({ success: true, data: action });
  } catch (error) {
    console.error("Error creating action item:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create action" },
      { status: 500 }
    );
  }
}
