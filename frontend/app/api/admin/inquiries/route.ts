import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";
import { requireAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    await connectToDatabase();
    const source = req.nextUrl.searchParams.get("source");
    const status = req.nextUrl.searchParams.get("status");
    const filter: Record<string, unknown> = {};
    if (source && source !== "all") filter.source = source;
    if (status && status !== "all") filter.status = status;

    const items = await Inquiry.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
