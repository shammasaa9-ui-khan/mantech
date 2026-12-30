import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import AdminUser from "@/models/AdminUser";
import { hashPassword } from "@/lib/auth";

export async function GET() {
  try {
    await connectToDatabase();
    const count = await AdminUser.countDocuments();
    return NextResponse.json({
      success: true,
      needsSetup: count === 0,
    });
  } catch (error) {
    console.error("Auth setup check error:", error);
    return NextResponse.json(
      { success: false, needsSetup: false },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();
    const existingCount = await AdminUser.countDocuments();

    if (existingCount > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Super Admin already exists. Sign-up is permanently disabled.",
        },
        { status: 403 }
      );
    }

    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!name || !email || password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, valid email, and password (min 8 characters) are required.",
        },
        { status: 400 }
      );
    }

    const user = await AdminUser.create({
      name,
      email,
      passwordHash: hashPassword(password),
      role: "super_admin",
      isActive: true,
      lastLoginAt: new Date(),
    });

    const res = NextResponse.json({
      success: true,
      message: "Super Admin account created successfully.",
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

    res.cookies.set("mantech_admin_session", "mantech_authenticated_v1", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    res.cookies.set("mantech_admin_email", user.email, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (error) {
    console.error("Auth setup error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create Super Admin account." },
      { status: 500 }
    );
  }
}
