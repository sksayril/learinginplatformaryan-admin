import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import SubscriptionPlan from "@/database/models/SubscriptionPlan";

export async function GET() {
  try {
    await connectDB();
    const plans = await SubscriptionPlan.find().sort({ price: 1 }).lean();
    return NextResponse.json({
      plans: plans.map((p) => ({ ...p, id: p._id.toString() })),
    });
  } catch (error) {
    console.error("GET plans error:", error);
    return NextResponse.json({ error: "Failed to fetch plans." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Plan Name is required." }, { status: 400 });
    }

    await connectDB();
    const created = await SubscriptionPlan.create({
      name: body.name.trim(),
      duration: body.duration || "1 Month",
      price: Number(body.price) || 0,
      features: body.features || [],
      accessMockTests: body.accessMockTests ?? true,
      accessPyq: body.accessPyq ?? true,
      accessPdf: body.accessPdf ?? true,
      adFree: body.adFree ?? false,
      ads: body.ads ?? false,
      status: body.status === "Inactive" ? "Inactive" : "Active",
    });

    return NextResponse.json(
      { plan: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST plan error:", error);
    return NextResponse.json({ error: "Failed to create plan." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...rest } = body;
    if (!id) {
      return NextResponse.json({ error: "Plan ID is required." }, { status: 400 });
    }

    await connectDB();
    const updated = await SubscriptionPlan.findByIdAndUpdate(id, rest, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Plan not found." }, { status: 404 });
    }

    return NextResponse.json({ plan: { ...updated, id: updated._id.toString() } });
  } catch (error) {
    console.error("PUT plan error:", error);
    return NextResponse.json({ error: "Failed to update plan." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Plan ID is required." }, { status: 400 });
    }

    await connectDB();
    await SubscriptionPlan.findByIdAndDelete(id);
    return NextResponse.json({ message: "Plan deleted." });
  } catch (error) {
    console.error("DELETE plan error:", error);
    return NextResponse.json({ error: "Failed to delete plan." }, { status: 500 });
  }
}
