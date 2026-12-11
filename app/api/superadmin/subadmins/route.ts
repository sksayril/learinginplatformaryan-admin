import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/database/mongodb";
import SubAdminUser from "@/database/models/SubAdminUser";

export async function GET() {
  try {
    await connectDB();
    const users = await SubAdminUser.find().select("-password").sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      subAdmins: users.map((u) => ({ ...u, id: u._id.toString() })),
    });
  } catch (error) {
    console.error("GET subadmins error:", error);
    return NextResponse.json({ error: "Failed to fetch sub-admins." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, userId, password, roleName, status } = body;

    if (!name?.trim() || !email?.trim() || !password || !roleName) {
      return NextResponse.json(
        { error: "Name, email, password, and role are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await SubAdminUser.findOne({ email: normalizedEmail });
    if (existing) {
      return NextResponse.json(
        { error: "A sub-admin with this email already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);
    const created = await SubAdminUser.create({
      name: name.trim(),
      email: normalizedEmail,
      userId: userId?.trim() || `SUB${Date.now().toString().slice(-4)}`,
      password: hashedPassword,
      roleName,
      status: status === "Inactive" ? "Inactive" : "Active",
    });

    const obj = created.toObject();
    delete obj.password;

    return NextResponse.json(
      { subAdmin: { ...obj, id: created._id.toString() } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST subadmins error:", error);
    return NextResponse.json({ error: "Failed to create sub-admin." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Sub-admin ID is required." }, { status: 400 });
    }

    await connectDB();
    await SubAdminUser.findByIdAndDelete(id);
    return NextResponse.json({ message: "Sub-admin deleted." });
  } catch (error) {
    console.error("DELETE subadmins error:", error);
    return NextResponse.json({ error: "Failed to delete sub-admin." }, { status: 500 });
  }
}
