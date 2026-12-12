import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import Notification from "@/database/models/Notification";

export async function GET() {
  try {
    await connectDB();
    const notifications = await Notification.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      notifications: notifications.map((n) => ({ ...n, id: n._id.toString() })),
    });
  } catch (error) {
    console.error("GET notifications error:", error);
    return NextResponse.json({ error: "Failed to fetch notifications." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title?.trim()) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }

    await connectDB();
    const created = await Notification.create({
      title: body.title.trim(),
      message: body.message || "",
      type: body.type || "Push",
      target: body.target || "All Users",
      status: body.status || "Sent",
      actionText: body.actionText || "",
      actionLink: body.actionLink || "",
      dateTime: body.dateTime || new Date().toLocaleString(),
    });

    return NextResponse.json(
      { notification: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST notifications error:", error);
    return NextResponse.json({ error: "Failed to save notification." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Notification ID is required." }, { status: 400 });
    }

    await connectDB();
    await Notification.findByIdAndDelete(id);
    return NextResponse.json({ message: "Notification deleted." });
  } catch (error) {
    console.error("DELETE notifications error:", error);
    return NextResponse.json({ error: "Failed to delete notification." }, { status: 500 });
  }
}
