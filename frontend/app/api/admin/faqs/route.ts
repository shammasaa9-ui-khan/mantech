import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Faq from "@/models/Faq";

export async function GET() {
  try {
    await connectToDatabase();
    const items = await Faq.find().sort({ order: 1, createdAt: 1 }).lean();
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const count = await Faq.countDocuments();
    const created = await Faq.create({
      question: body.question,
      answer: body.answer,
      order: body.order ?? count + 1,
      isActive: body.isActive !== false,
    });
    return NextResponse.json({ success: true, data: created });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Error" },
      { status: 500 }
    );
  }
}
