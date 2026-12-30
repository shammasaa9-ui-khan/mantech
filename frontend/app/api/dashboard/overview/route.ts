import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { ensureSeeded } from "@/lib/seedDatabase";
import { requireAdminSession } from "@/lib/auth";
import Project from "@/models/Project";
import Asset from "@/models/Asset";
import Statement from "@/models/Statement";
import Inquiry from "@/models/Inquiry";
import Faq from "@/models/Faq";
import Testimonial from "@/models/Testimonial";

export async function GET(req: NextRequest) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    await connectToDatabase();
    await ensureSeeded(false);

    const [
      totalProjects,
      majorProjects,
      totalAssets,
      totalStatements,
      contactMessages,
      unreadMessages,
      totalFaqs,
      totalTestimonials,
      recentProjectsDocs,
      recentAssetsDocs,
      recentMessagesDocs,
    ] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ isMajor: true }),
      Asset.countDocuments(),
      Statement.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ isRead: false }),
      Faq.countDocuments(),
      Testimonial.countDocuments(),
      Project.find().sort({ createdAt: -1 }).limit(5).lean(),
      Asset.find().sort({ createdAt: -1 }).limit(5).lean(),
      Inquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    const recentProjects = recentProjectsDocs.map((p) => ({
      id: String(p._id),
      title: p.title,
      category: p.category || "HDD",
      status: p.status || "Completed",
      is_major: Boolean(p.isMajor),
      created_at: p.createdAt ? new Date(p.createdAt).toISOString() : undefined,
    }));

    const recentAssets = recentAssetsDocs.map((a) => ({
      id: String(a._id),
      title: a.title,
      type: "Image",
      category: a.category,
      file_url: a.image,
      created_at: a.createdAt ? new Date(a.createdAt).toISOString() : undefined,
    }));

    const recentMessages = recentMessagesDocs.map((m) => ({
      id: String(m._id),
      name: m.name,
      email: m.email || m.phone || "No contact info",
      subject: m.service ? `[${String(m.source).toUpperCase()}] ${m.service}` : `[${String(m.source).toUpperCase()}] Inquiry`,
      message: m.message,
      is_read: Boolean(m.isRead),
      created_at: m.createdAt ? new Date(m.createdAt).toISOString() : undefined,
    }));

    return NextResponse.json({
      success: true,
      message: "Dashboard overview retrieved from MongoDB",
      data: {
        stats: {
          totalAssets,
          totalProjects,
          majorProjects,
          totalStatements,
          contactMessages,
          unreadMessages,
          totalFaqs,
          totalTestimonials,
          websiteSections: 8,
        },
        recentProjects,
        recentAssets,
        recentMessages,
        websiteSections: [
          { key: "services", name: "What We Do (Services)", status: "Live & Editable" },
          { key: "about", name: "About Us & Mission", status: "Live & Editable" },
          { key: "statements", name: "Statements & SOPs", status: `${totalStatements} Active` },
          { key: "projects", name: "Projects Showcase", status: `${totalProjects} Projects` },
          { key: "assets", name: "Assets & Fleet", status: `${totalAssets} Assets` },
          { key: "faqs", name: "FAQs & Testimonials", status: `${totalFaqs} FAQs • ${totalTestimonials} Reviews` },
        ],
        isDatabaseConnected: true,
      },
    });
  } catch (error) {
    console.error("Dashboard overview error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Database error",
      },
      { status: 500 }
    );
  }
}
