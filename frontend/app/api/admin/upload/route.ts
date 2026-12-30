import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { requireAdminSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "No image file provided." },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { success: false, message: "Only image files are allowed." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const baseName = (file.name || "image")
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .slice(0, 32);
    const fileName = `${baseName || "img"}-${Date.now()}.webp`;

    // On Vercel serverless, the filesystem is read-only; return a WebP Data URL
    if (!process.env.VERCEL) {
      try {
        const uploadDir = path.join(process.cwd(), "public", "images", "uploads");
        await fs.mkdir(uploadDir, { recursive: true });
        await fs.writeFile(path.join(uploadDir, fileName), buffer);
        return NextResponse.json({
          success: true,
          url: `/images/uploads/${fileName}`,
          fileName,
        });
      } catch {
        // Fallback to data URL if filesystem is read-only
      }
    }

    const dataUrl = `data:image/webp;base64,${buffer.toString("base64")}`;
    return NextResponse.json({
      success: true,
      url: dataUrl,
      fileName,
    });
  } catch (error) {
    console.error("Image upload error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to upload image." },
      { status: 500 }
    );
  }
}
