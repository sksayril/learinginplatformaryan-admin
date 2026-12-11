import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import Role from "@/database/models/Role";

export async function GET() {
  try {
    await connectDB();
    const roles = await Role.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      roles: roles.map((r) => ({ ...r, id: r._id.toString() })),
    });
  } catch (error) {
    console.error("GET roles error:", error);
    return NextResponse.json({ error: "Failed to fetch roles." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Role Name is required." }, { status: 400 });
    }

    await connectDB();
    const existing = await Role.findOne({ name: body.name.trim() });
    if (existing) {
      return NextResponse.json({ error: "Role already exists." }, { status: 409 });
    }

    const created = await Role.create({
      name: body.name.trim(),
      description: body.description?.trim() || "",
      permissions: body.permissions || {},
      active: body.active ?? true,
    });

    return NextResponse.json(
      { role: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST roles error:", error);
    return NextResponse.json({ error: "Failed to create role." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...rest } = body;
    if (!id) {
      return NextResponse.json({ error: "Role ID is required." }, { status: 400 });
    }

    await connectDB();
    const updated = await Role.findByIdAndUpdate(id, rest, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Role not found." }, { status: 404 });
    }

    return NextResponse.json({ role: { ...updated, id: updated._id.toString() } });
  } catch (error) {
    console.error("PUT roles error:", error);
    return NextResponse.json({ error: "Failed to update role." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Role ID is required." }, { status: 400 });
    }

    await connectDB();
    await Role.findByIdAndDelete(id);
    return NextResponse.json({ message: "Role deleted." });
  } catch (error) {
    console.error("DELETE roles error:", error);
    return NextResponse.json({ error: "Failed to delete role." }, { status: 500 });
  }
}
