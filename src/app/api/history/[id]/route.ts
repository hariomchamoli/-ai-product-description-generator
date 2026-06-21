import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { productDescriptions } from "@/db/schema";
import { eq } from "drizzle-orm";

// ─────────────────────────────────────────────
// PATCH /api/history/[id] — toggle save status
// ─────────────────────────────────────────────
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { isSaved } = body as { isSaved: boolean };

    const [updated] = await db
      .update(productDescriptions)
      .set({ isSaved })
      .where(eq(productDescriptions.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Record not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("[/api/history/[id]] PATCH Error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to update record" },
      { status: 500 }
    );
  }
}

// ─────────────────────────────────────────────
// DELETE /api/history/[id] — remove a record
// ─────────────────────────────────────────────
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await db
      .delete(productDescriptions)
      .where(eq(productDescriptions.id, id));

    return NextResponse.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error("[/api/history/[id]] DELETE Error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to delete record" },
      { status: 500 }
    );
  }
}
