import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json().catch(() => ({}));
    const approverName = body.approverName || "Harit (Lead Architect)";
    const notes = body.notes || "Approved based on multi-source evidence correlation.";

    const recommendation = await prisma.recommendation.findUnique({
      where: { id },
      include: {
        investigation: true,
      },
    });

    if (!recommendation) {
      return NextResponse.json(
        { success: false, error: "Recommendation not found" },
        { status: 404 }
      );
    }

    // 1. Update Recommendation status to APPROVED
    const updated = await prisma.recommendation.update({
      where: { id },
      data: {
        status: "APPROVED",
        approvedBy: approverName,
        approvedAt: new Date(),
      },
    });

    // 2. Update associated Action items to APPROVED
    await prisma.actionItem.updateMany({
      where: { recommendationId: id },
      data: {
        status: "APPROVED",
        resolutionNotes: notes,
      },
    });

    // 3. Write immutable audit log record
    await prisma.auditLog.create({
      data: {
        investigationId: recommendation.investigationId,
        actionType: "RECOMMENDATION_APPROVED",
        actor: approverName,
        timestamp: new Date(),
        description: `Recommendation approved by ${approverName}: "${recommendation.title}". Dispatched action item to ${recommendation.suggestedOwner}.`,
        metadataJson: JSON.stringify({
          recommendationId: id,
          estimatedImpact: recommendation.estimatedImpact,
          notes,
        }),
      },
    });

    return NextResponse.json({
      success: true,
      data: updated,
      message: `Recommendation "${recommendation.title}" approved and dispatched to ${recommendation.suggestedOwner}.`,
    });
  } catch (error) {
    console.error("Error approving recommendation:", error);
    return NextResponse.json(
      { success: false, error: "Failed to approve recommendation" },
      { status: 500 }
    );
  }
}
