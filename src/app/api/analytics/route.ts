import { NextResponse } from "next/server";
import { db } from "@/db";
import { productDescriptions } from "@/db/schema";
import { sql, eq, desc } from "drizzle-orm";

// ─────────────────────────────────────────────
// GET /api/analytics — dashboard stats
// ─────────────────────────────────────────────
export async function GET() {
  try {
    // Total generations count
    const [countResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(productDescriptions);

    // Total saved
    const [savedResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(productDescriptions)
      .where(eq(productDescriptions.isSaved, true));

    // Top category
    const topCategoryResult = await db
      .select({
        category: productDescriptions.category,
        count: sql<number>`count(*)::int`,
      })
      .from(productDescriptions)
      .groupBy(productDescriptions.category)
      .orderBy(desc(sql`count(*)`))
      .limit(1);

    // Average char count
    const [avgResult] = await db
      .select({
        avg: sql<number>`COALESCE(AVG(char_count), 0)::int`,
      })
      .from(productDescriptions);

    // Recent 5 generations
    const recentGenerations = await db
      .select()
      .from(productDescriptions)
      .orderBy(desc(productDescriptions.createdAt))
      .limit(5);

    return NextResponse.json({
      success: true,
      data: {
        totalGenerations: countResult?.count ?? 0,
        totalSaved: savedResult?.count ?? 0,
        topCategory: topCategoryResult[0]?.category ?? "—",
        avgCharCount: avgResult?.avg ?? 0,
        recentGenerations,
      },
    });
  } catch (err) {
    console.error("[/api/analytics] Error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
