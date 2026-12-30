import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import AdminUser from "@/models/AdminUser";
import { getAuthenticatedAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = getAuthenticatedAdmin(req);
    if (!session) {
      return NextResponse.json({ success: false }, { status: 401 });
    }

    await connectToDatabase();
    const user = await AdminUser.findOne({
      email: session.email,
      isActive: true,
    })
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
