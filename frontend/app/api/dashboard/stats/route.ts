import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { requireAdminSession } from "@/lib/auth";
import Project from "@/models/Project";
import Asset from "@/models/Asset";
import Statement from "@/models/Statement";
import Inquiry from "@/models/Inquiry";

export async function GET(req: NextRequest) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    await connectToDatabase();
    const [
      totalAssets,
      totalProjects,
      majorProjects,
      totalStatements,
      contactMessages,
      unreadMessages,
    ] = await Promise.all([
      Asset.countDocuments(),
      Project.countDocuments(),
      Project.countDocuments({ isMajor: true }),
      Statement.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ isRead: false }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        totalAssets,
        totalProjects,
        majorProjects,
        totalStatements,
        contactMessages,
        unreadMessages,
        websiteSections: 8,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
