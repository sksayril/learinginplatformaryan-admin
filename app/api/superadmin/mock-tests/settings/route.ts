import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import MockTestSettings from "@/database/models/MockTestSettings";

export async function GET() {
  try {
    await connectDB();
    let settings = await MockTestSettings.findOne().lean();
    if (!settings) {
      const created = await MockTestSettings.create({});
      settings = created.toObject();
    }
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("GET mock-test settings error:", error);
    return NextResponse.json({ error: "Failed to fetch settings." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    await connectDB();

    let settings = await MockTestSettings.findOne();
    if (!settings) {
      settings = await MockTestSettings.create(body);
    } else {
      Object.assign(settings, body);
      await settings.save();
    }

    return NextResponse.json({ settings: settings.toObject() });
  } catch (error) {
    console.error("PUT mock-test settings error:", error);
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}
