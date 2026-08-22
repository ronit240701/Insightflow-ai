import { DimensionDecomposition, DecompositionSlice } from "../types";

export interface RawDimensionMetric {
  dimension: string;
  sliceName: string;
  actual: number;
  baseline: number;
}

/**
 * Calculates dimensional decomposition and waterfall contribution percentages
 */
export function decomposeKPI(
  dimensionName: string,
  slicesData: { sliceName: string; actual: number; baseline: number }[],
  totalBaseline: number
): DimensionDecomposition {
  if (!slicesData.length || totalBaseline === 0) {
    return {
      dimensionName,
      slices: [],
      primaryContributor: "None",
      primaryImpact: 0,
    };
  }

  const slices: DecompositionSlice[] = slicesData.map((item) => {
    const diff = item.actual - item.baseline;
    const diffPercent =
      item.baseline !== 0 ? (diff / item.baseline) * 100 : 0;
    // Contribution to the overall total baseline change
    const contributionPercent = (diff / totalBaseline) * 100;

    return {
      dimension: dimensionName,
      sliceName: item.sliceName,
      actualValue: Number(item.actual.toFixed(2)),
      baselineValue: Number(item.baseline.toFixed(2)),
      differenceValue: Number(diff.toFixed(2)),
      differencePercent: Number(diffPercent.toFixed(2)),
      contributionPercent: Number(contributionPercent.toFixed(2)),
      isPrimaryContributor: false,
    };
  });

  // Sort slices by largest negative contribution first
  slices.sort((a, b) => a.contributionPercent - b.contributionPercent);

  // Mark the primary negative contributor
  if (slices.length > 0 && slices[0].contributionPercent < 0) {
    slices[0].isPrimaryContributor = true;
  }

  const primaryContributor = slices[0]?.sliceName ?? "Unknown";
  const primaryImpact = slices[0]?.contributionPercent ?? 0;

  return {
    dimensionName,
    slices,
    primaryContributor,
    primaryImpact,
  };
}

/**
 * Standard enterprise dimensions decomposition calculator
 */
export function buildMultiDimensionalDecomposition(
  totalActual: number,
  totalBaseline: number
): Record<string, DimensionDecomposition> {
  // Realistic dimensional breakdown for the Revenue incident
  // Total baseline: 9.15 Cr, Total actual: 8.40 Cr (-0.75 Cr = -8.2%)

  const regionData = [
    { sliceName: "West Region", actual: 2.85, baseline: 3.23 }, // -0.38 Cr (-4.2% total contrib)
    { sliceName: "North Region", actual: 2.45, baseline: 2.61 }, // -0.16 Cr (-1.8% total contrib)
    { sliceName: "South Region", actual: 1.85, baseline: 1.91 }, // -0.06 Cr (-0.7% total contrib)
    { sliceName: "East Region", actual: 1.25, baseline: 1.40 }, // -0.15 Cr (-1.5% total contrib)
  ];

  const deviceData = [
    { sliceName: "Mobile (iOS & Android)", actual: 3.20, baseline: 3.75 }, // -0.55 Cr (-6.0% total contrib)
    { sliceName: "Desktop Web", actual: 4.80, baseline: 4.95 }, // -0.15 Cr (-1.6% total contrib)
    { sliceName: "Tablet Web", actual: 0.40, baseline: 0.45 }, // -0.05 Cr (-0.6% total contrib)
  ];

  const productData = [
    { sliceName: "Enterprise Cloud Suite", actual: 3.80, baseline: 4.18 }, // -0.38 Cr
    { sliceName: "Security Shield Pro", actual: 2.10, baseline: 2.25 }, // -0.15 Cr
    { sliceName: "Data Platform Pro", actual: 1.50, baseline: 1.62 }, // -0.12 Cr
    { sliceName: "Customer 360 AI", actual: 1.00, baseline: 1.10 }, // -0.10 Cr
  ];

  const segmentData = [
    { sliceName: "Enterprise Accounts", actual: 4.20, baseline: 4.65 }, // -0.45 Cr (-4.9% contrib)
    { sliceName: "Mid-Market", actual: 2.50, baseline: 2.72 }, // -0.22 Cr
    { sliceName: "SMB & Retail", actual: 1.70, baseline: 1.78 }, // -0.08 Cr
  ];

  const paymentData = [
    { sliceName: "Credit Card (Mobile SDK)", actual: 2.90, baseline: 3.48 }, // -0.58 Cr (-6.3% contrib)
    { sliceName: "UPI & Instant Pay", actual: 1.80, baseline: 1.92 }, // -0.12 Cr
    { sliceName: "Corporate Bank Transfer", actual: 3.70, baseline: 3.75 }, // -0.05 Cr
  ];

  return {
    Region: decomposeKPI("Region", regionData, totalBaseline),
    Device: decomposeKPI("Device", deviceData, totalBaseline),
    Product: decomposeKPI("Product", productData, totalBaseline),
    "Customer Segment": decomposeKPI("Customer Segment", segmentData, totalBaseline),
    "Payment Method": decomposeKPI("Payment Method", paymentData, totalBaseline),
  };
}
