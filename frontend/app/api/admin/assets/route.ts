import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { ensureSeeded } from "@/lib/seedDatabase";
import Asset from "@/models/Asset";
import { requireAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    await connectToDatabase();
    await ensureSeeded(false);
    const items = await Asset.find().sort({ number: 1, createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    await connectToDatabase();
    const body = await req.json();
    const count = await Asset.countDocuments();
    const created = await Asset.create({
      number: body.number || String(count + 1).padStart(2, "0"),
      title: body.title,
      category: body.category || "HEAVY DRILLING MACHINERY",
      filterGroup: body.filterGroup || "Drilling Machinery",
      description: body.description || "",
      image: body.image || "/images/assets/m1.webp",
      specs: Array.isArray(body.specs) ? body.specs : [],
    });
    return NextResponse.json({ success: true, data: created });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
