import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { productDescriptions } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

// ─────────────────────────────────────────────
// GET /api/history — fetch generation history
// ─────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 50);
    const savedOnly = searchParams.get("saved") === "true";

    const query = db
      .select()
      .from(productDescriptions)
      .orderBy(desc(productDescriptions.createdAt))
      .limit(limit);

    const results = savedOnly
      ? await db
          .select()
          .from(productDescriptions)
          .where(eq(productDescriptions.isSaved, true))
          .orderBy(desc(productDescriptions.createdAt))
          .limit(limit)
      : await query;

    return NextResponse.json({ success: true, data: results });
  } catch (err) {
    console.error("[/api/history] Error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to fetch history" },
      { status: 500 }
    );
  }
}
