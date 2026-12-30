import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Statement from "@/models/Statement";
import { requireAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    await connectToDatabase();
    const items = await Statement.find().sort({ order: 1, createdAt: 1 }).lean();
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
    const count = await Statement.countDocuments();
    const slug =
      body.slug ||
      String(body.title || "statement")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
        "-" +
        Date.now().toString().slice(-4);

    const created = await Statement.create({
      slug,
      title: body.title,
      order: body.order ?? count + 1,
      intro: body.intro || "",
      bullets: Array.isArray(body.bullets) ? body.bullets : [],
      subsections: Array.isArray(body.subsections) ? body.subsections : [],
      outro: body.outro || "",
    });
    return NextResponse.json({ success: true, data: created });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
