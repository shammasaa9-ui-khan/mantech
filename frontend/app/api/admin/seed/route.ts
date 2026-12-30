import { NextRequest, NextResponse } from "next/server";
import { ensureSeeded } from "@/lib/seedDatabase";
import { requireAdminSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    const body = await req.json().catch(() => ({}));
    const force = Boolean(body?.force);
    const seeded = await ensureSeeded(force);
    return NextResponse.json({
      success: true,
      message: force
        ? "All default website content reset & synced to MongoDB."
        : "Missing default website content synced to MongoDB.",
      seeded,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Seed failed" },
      { status: 500 }
    );
  }
}
