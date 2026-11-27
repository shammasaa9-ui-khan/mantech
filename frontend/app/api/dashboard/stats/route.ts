import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export async function GET() {
  try {
    const backendRes = await fetch(`${BACKEND_URL}/api/dashboard/stats`, {
      cache: "no-store",
    });
    if (backendRes.ok) {
      const data = await backendRes.json();
      return NextResponse.json(data);
    }
  } catch {
    // Graceful fallback
  }

  return NextResponse.json({
    success: true,
    message: "Dashboard stats baseline",
    data: {
      totalAssets: 0,
      totalProjects: 0,
      majorProjects: 0,
      totalStatements: 0,
      contactMessages: 0,
      websiteSections: 6,
    },
  });
}
