import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Testimonial from "@/models/Testimonial";
import { requireAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    await connectToDatabase();
    const items = await Testimonial.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authError = requireAdminSession(req);
  if (authError) return authError;

  try {
    await connectToDatabase();
    const body = await req.json();
    const count = await Testimonial.countDocuments();
    const created = await Testimonial.create({
      brand: body.brand,
      brandIcon: body.brandIcon || "apex",
      headline: body.headline,
      quote: body.quote,
      author: body.author,
      role: body.role || "",
      image: body.image || "/images/testimonials/client-executive-1.webp",
      order: body.order ?? count + 1,
    });
    return NextResponse.json({ success: true, data: created });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
