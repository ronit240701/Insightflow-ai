import { NextResponse } from "next/server";
import { runWhatIfSimulation, DEFAULT_SIMULATOR_INPUTS } from "@/lib/engine/simulator";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const currentInputs = body.current ? { ...DEFAULT_SIMULATOR_INPUTS, ...body.current } : DEFAULT_SIMULATOR_INPUTS;
    const simulatedInputs = body.simulated || {};

    const simulationResult = runWhatIfSimulation(currentInputs, simulatedInputs);

    return NextResponse.json({
      success: true,
      data: simulationResult,
      inputs: {
        current: currentInputs,
        simulated: { ...currentInputs, ...simulatedInputs },
      },
    });
  } catch (error) {
    console.error("Error running simulation:", error);
    return NextResponse.json(
      { success: false, error: "Failed to compute what-if simulation" },
      { status: 500 }
    );
  }
}
