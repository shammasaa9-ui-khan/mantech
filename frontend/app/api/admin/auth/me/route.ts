import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import AdminUser from "@/models/AdminUser";

export async function GET(req: NextRequest) {
  try {
    const session = req.cookies.get("mantech_admin_session")?.value;
    if (session !== "mantech_authenticated_v1") {
      return NextResponse.json({ success: false }, { status: 401 });
    }

    await connectToDatabase();
    const emailCookie = req.cookies.get("mantech_admin_email")?.value;

    const user = emailCookie
      ? await AdminUser.findOne({ email: emailCookie, isActive: true })
          .select("name email role")
          .lean()
      : await AdminUser.findOne({ isActive: true })
          .sort({ lastLoginAt: -1 })
          .select("name email role")
          .lean();

    if (!user) {
      return NextResponse.json({ success: false }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
