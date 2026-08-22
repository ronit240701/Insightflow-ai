import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const { status, assignee, priority, resolutionNotes } = body;

    const action = await prisma.actionItem.findUnique({
      where: { id },
    });

    if (!action) {
      return NextResponse.json(
        { success: false, error: "Action not found" },
        { status: 404 }
      );
    }

    const updated = await prisma.actionItem.update({
      where: { id },
      data: {
        ...(status ? { status } : {}),
        ...(assignee ? { assignee } : {}),
        ...(priority ? { priority } : {}),
        ...(resolutionNotes ? { resolutionNotes } : {}),
      },
    });

    await prisma.auditLog.create({
      data: {
        actionType: "ACTION_STATUS_UPDATED",
        actor: "Harit (Lead Architect)",
        description: `Action "${action.title}" status changed to ${status || action.status}.`,
        metadataJson: JSON.stringify({ actionId: id, newStatus: status, resolutionNotes }),
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating action:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update action" },
      { status: 500 }
    );
  }
}
