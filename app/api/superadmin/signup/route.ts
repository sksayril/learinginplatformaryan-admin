import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/database/mongodb";
import SuperAdmin from "@/database/models/SuperAdmin";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, mobile, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    await connectDB();

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await SuperAdmin.findOne({ email: normalizedEmail });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);

    const created = await SuperAdmin.create({
      name: name?.trim() || "Super Admin",
      email: normalizedEmail,
      mobile: mobile?.trim() || "",
      password: hashedPassword,
      role: "SUPER_ADMIN",
    });

    return NextResponse.json(
      {
        message: "Super Admin account created successfully.",
        user: {
          id: created._id.toString(),
          name: created.name,
          email: created.email,
          role: created.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Failed to create account. Please try again." },
      { status: 500 }
    );
  }
}
