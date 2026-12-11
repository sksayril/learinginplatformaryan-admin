import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import TransactionSettings from "@/database/models/TransactionSettings";

export async function GET() {
  try {
    await connectDB();
    let settings = await TransactionSettings.findOne().lean();
    if (!settings) {
      const created = await TransactionSettings.create({});
      settings = created.toObject();
    }
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("GET transaction settings error:", error);
    return NextResponse.json({ error: "Failed to fetch settings." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    await connectDB();

    let settings = await TransactionSettings.findOne();
    if (!settings) {
      settings = await TransactionSettings.create(body);
    } else {
      Object.assign(settings, body);
      await settings.save();
    }

    return NextResponse.json({ settings: settings.toObject() });
  } catch (error) {
    console.error("PUT transaction settings error:", error);
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}
