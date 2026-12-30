import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { ensureSeeded } from "@/lib/seedDatabase";
import SiteContent from "@/models/SiteContent";
import { requireAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    await ensureSeeded(false);

    const key = req.nextUrl.searchParams.get("key");
    if (key) {
      const doc = await SiteContent.findOne({ key }).lean();
      return NextResponse.json({ success: true, data: doc?.data ?? null });
    }

    const docs = await SiteContent.find().lean();
    const map: Record<string, unknown> = {};
    for (const d of docs) {
      map[d.key] = d.data;
    }
    return NextResponse.json({ success: true, data: map });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    await connectToDatabase();
    const body = await req.json();
    const { key, data } = body;
    if (!key || data === undefined) {
      return NextResponse.json(
        { success: false, message: "key and data are required" },
        { status: 400 }
      );
    }

    const updated = await SiteContent.findOneAndUpdate(
      { key },
      { key, data },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, data: updated.data });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
