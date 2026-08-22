import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const customName = (formData.get("name") as string) || "Custom Dataset";

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    const text = await file.text();
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length < 2) {
      return NextResponse.json(
        { success: false, error: "CSV must have a header and at least one data row" },
        { status: 400 }
      );
    }

    const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
    const dataRows = lines.slice(1).map((line) =>
      line.split(",").map((cell) => cell.trim().replace(/^"|"$/g, ""))
    );

    // Schema inspection
    const sampleSize = Math.min(dataRows.length, 50);
    const numericColumns: string[] = [];
    const dateColumns: string[] = [];
    const dimensionColumns: string[] = [];
    const kpiCandidates: string[] = [];

    headers.forEach((header, colIdx) => {
      let isNumeric = true;
      let isDate = true;

      for (let i = 0; i < sampleSize; i++) {
        const val = dataRows[i]?.[colIdx];
        if (val === undefined || val === "") continue;

        if (isNaN(Number(val))) {
          isNumeric = false;
        }
        if (isNaN(Date.parse(val)) || !val.includes("-") && !val.includes("/")) {
          isDate = false;
        }
      }

      const lowerHeader = header.toLowerCase();

      if (isDate || lowerHeader.includes("date") || lowerHeader.includes("time")) {
        dateColumns.push(header);
      } else if (isNumeric) {
        numericColumns.push(header);
        if (
          lowerHeader.includes("revenue") ||
          lowerHeader.includes("sales") ||
          lowerHeader.includes("orders") ||
          lowerHeader.includes("rate") ||
          lowerHeader.includes("amount") ||
          lowerHeader.includes("churn") ||
          lowerHeader.includes("failures") ||
          lowerHeader.includes("count")
        ) {
          kpiCandidates.push(header);
        }
      } else {
        dimensionColumns.push(header);
      }
    });

    // Preview rows (first 10)
    const preview = dataRows.slice(0, 10).map((row) => {
      const obj: Record<string, string> = {};
      headers.forEach((h, i) => {
        obj[h] = row[i] || "";
      });
      return obj;
    });

    // Register into DataSource table
    const dataSource = await prisma.dataSource.create({
      data: {
        name: customName || file.name,
        type: "CUSTOM_CSV",
        status: "CONNECTED",
        recordCount: dataRows.length,
        configJson: JSON.stringify({
          filename: file.name,
          totalRows: dataRows.length,
          headers,
          numericColumns,
          dimensionColumns,
          dateColumns,
          kpiCandidates,
        }),
      },
    });

    await prisma.auditLog.create({
      data: {
        actionType: "DATASET_UPLOADED",
        actor: "Harit (Lead Architect)",
        description: `Ingested CSV dataset "${file.name}" with ${dataRows.length} rows and ${headers.length} columns. Identified ${kpiCandidates.length} KPI candidates.`,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        dataSourceId: dataSource.id,
        filename: file.name,
        totalRows: dataRows.length,
        headers,
        schema: {
          numericColumns,
          dimensionColumns,
          dateColumns,
          kpiCandidates,
        },
        preview,
      },
    });
  } catch (error) {
    console.error("Error uploading CSV:", error);
    return NextResponse.json(
      { success: false, error: "Failed to parse and upload CSV" },
      { status: 500 }
    );
  }
}
