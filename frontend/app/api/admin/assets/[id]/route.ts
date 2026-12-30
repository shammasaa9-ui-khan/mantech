import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import connectToDatabase from "@/lib/mongodb";
import Asset from "@/models/Asset";
import { requireAdminSession } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    await connectToDatabase();
    const { id } = await context.params;
    const body = await req.json();
    const updated = await Asset.findByIdAndUpdate(id, body, { new: true });
    if (!updated) {
      return NextResponse.json({ success: false, message: "Asset not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    await connectToDatabase();
    const { id } = await context.params;
    const deleted = await Asset.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ success: false, message: "Asset not found" }, { status: 404 });
    }
    if (typeof deleted.image === "string" && deleted.image.startsWith("/images/uploads/")) {
      const safeName = path.basename(deleted.image);
      const filePath = path.join(process.cwd(), "public", "images", "uploads", safeName);
      await fs.unlink(filePath).catch(() => {});
    }
    return NextResponse.json({ success: true, message: "Deleted from database" });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
