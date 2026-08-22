import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json().catch(() => ({}));
    const rejectedBy = body.rejectedBy || "Harit (Lead Architect)";
    const reason = body.reason || "Rejected by analyst: insufficient engineering evidence.";

    const recommendation = await prisma.recommendation.findUnique({
      where: { id },
    });

    if (!recommendation) {
      return NextResponse.json(
        { success: false, error: "Recommendation not found" },
        { status: 404 }
      );
    }

    const updated = await prisma.recommendation.update({
      where: { id },
      data: {
        status: "REJECTED",
        rejectedReason: reason,
      },
    });

    await prisma.actionItem.updateMany({
      where: { recommendationId: id },
      data: {
        status: "REJECTED",
        resolutionNotes: reason,
      },
    });

    await prisma.auditLog.create({
      data: {
        investigationId: recommendation.investigationId,
        actionType: "RECOMMENDATION_REJECTED",
        actor: rejectedBy,
        timestamp: new Date(),
        description: `Recommendation rejected by ${rejectedBy}: "${recommendation.title}". Reason: ${reason}`,
        metadataJson: JSON.stringify({ recommendationId: id, reason }),
      },
    });

    return NextResponse.json({
      success: true,
      data: updated,
      message: `Recommendation "${recommendation.title}" marked as rejected.`,
    });
  } catch (error) {
    console.error("Error rejecting recommendation:", error);
    return NextResponse.json(
      { success: false, error: "Failed to reject recommendation" },
      { status: 500 }
    );
  }
}
