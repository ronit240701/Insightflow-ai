import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { investigationId, rating, isUseful, selectedHypothesis, actualRootCause, notes } =
      body;

    if (!investigationId) {
      return NextResponse.json(
        { success: false, error: "investigationId is required" },
        { status: 400 }
      );
    }

    const feedback = await prisma.feedback.create({
      data: {
        investigationId,
        rating: rating || 5,
        isUseful: isUseful || "YES",
        selectedHypothesis,
        actualRootCause,
        notes,
      },
    });

    await prisma.auditLog.create({
      data: {
        investigationId,
        actionType: "FEEDBACK_RECORDED",
        actor: "Harit (Lead Architect)",
        description: `Analyst feedback logged (Rating: ${rating}/5, Useful: ${isUseful}). Confirmed Root Cause: "${
          actualRootCause || "Checkout Release Defect"
        }".`,
      },
    });

    return NextResponse.json({ success: true, data: feedback });
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return NextResponse.json(
      { success: false, error: "Failed to record feedback" },
      { status: 500 }
    );
  }
}
