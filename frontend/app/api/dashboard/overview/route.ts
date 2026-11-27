import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export async function GET() {
  // First attempt to fetch from Node.js Express backend
  try {
    const backendRes = await fetch(`${BACKEND_URL}/api/dashboard/overview`, {
      cache: "no-store",
    });
    if (backendRes.ok) {
      const data = await backendRes.json();
      return NextResponse.json(data);
    }
  } catch {
    // If backend isn't running, return clean zero-count baseline
  }

  return NextResponse.json({
    success: true,
    message: "Dashboard baseline retrieved (standalone mode)",
    data: {
      stats: {
        totalAssets: 0,
        totalProjects: 0,
        majorProjects: 0,
        totalStatements: 0,
        contactMessages: 0,
        websiteSections: 6,
      },
      recentProjects: [],
      recentAssets: [],
      recentMessages: [],
      websiteSections: [
        { key: "hero", name: "Hero Section", status: "Ready for config" },
        { key: "about", name: "About Us Section", status: "Ready for config" },
        { key: "statements", name: "Statements & Vision", status: "Ready for config" },
        { key: "projects", name: "Projects Showcase", status: "Ready for config" },
        { key: "assets", name: "Assets & Resources", status: "Ready for config" },
        { key: "contact", name: "Contact Form", status: "Ready for config" },
      ],
      isDatabaseConnected: false,
    },
  });
}
