import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();
    const body = await req.json();

    const name = String(body.name || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !message) {
      return NextResponse.json(
        { success: false, message: "Name and message are required." },
        { status: 400 }
      );
    }

    const inquiry = await Inquiry.create({
      source: body.source || "contact",
      name,
      email: String(body.email || "").trim(),
      phone: String(body.phone || "").trim(),
      service: String(body.service || "").trim(),
      message,
      newsletter: Boolean(body.newsletter),
      status: "new",
      isRead: false,
    });

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
      data: inquiry,
    });
  } catch (error) {
    console.error("Inquiry submit error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to submit inquiry." },
      { status: 500 }
    );
  }
}
