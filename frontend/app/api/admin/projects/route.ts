import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Project from "@/models/Project";
import { requireAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const majorOnly = req.nextUrl.searchParams.get("major") === "true";
    const filter = majorOnly ? { isMajor: true } : {};
    const items = await Project.find(filter).sort({ slNo: 1, createdAt: -1 }).lean();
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
    const count = await Project.countDocuments();
    const created = await Project.create({
      slNo: body.slNo ? Number(body.slNo) : count + 1,
      title: body.title,
      scope: body.scope || "",
      client: body.client || "",
      contractor: body.contractor || "",
      duration: body.duration || "",
      certificate: body.certificate || "YES",
      category: body.category || "HDD",
      isMajor: Boolean(body.isMajor),
      status: body.status || "Completed",
    });
    return NextResponse.json({ success: true, data: created });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
