import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/database/mongodb";
import SuperAdmin from "@/database/models/SuperAdmin";
import SubAdminUser from "@/database/models/SubAdminUser";
import Role from "@/database/models/Role";
import { validateSuperAdminCredentials } from "@/lib/auth/dummy-credentials";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { identifier, password } = body;

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Email/mobile and password are required." },
        { status: 400 }
      );
    }

    await connectDB();

    const normalized = String(identifier).trim().toLowerCase();
    const admin = await SuperAdmin.findOne({
      $or: [{ email: normalized }, { mobile: String(identifier).trim() }],
    });

    if (admin) {
      const isValid = await bcrypt.compare(String(password), admin.password);
      if (!isValid) {
        return NextResponse.json(
          { error: "Invalid email/mobile or password." },
          { status: 401 }
        );
      }

      return NextResponse.json({
        message: "Login successful.",
        user: {
          id: admin._id.toString(),
          name: admin.name,
          email: admin.email,
          role: admin.role,
          isSubAdmin: false,
          permissions: null,
        },
      });
    }

    // Check SubAdminUser collection
    const subAdmin = await SubAdminUser.findOne({
      $or: [{ email: normalized }, { userId: String(identifier).trim() }],
    });

    if (subAdmin) {
      if (subAdmin.status === "Inactive") {
        return NextResponse.json(
          { error: "Your sub-admin account is inactive." },
          { status: 403 }
        );
      }
      const isValid = await bcrypt.compare(String(password), subAdmin.password);
      if (!isValid) {
        return NextResponse.json(
          { error: "Invalid email or password." },
          { status: 401 }
        );
      }

      const roleDoc = await Role.findOne({ name: subAdmin.roleName }).lean();
      return NextResponse.json({
        message: "Login successful.",
        user: {
          id: subAdmin._id.toString(),
          name: subAdmin.name,
          email: subAdmin.email,
          role: subAdmin.roleName,
          isSubAdmin: true,
          permissions: roleDoc?.permissions || {},
        },
      });
    }

    // Fallback to demo credentials if DB doesn't have the seeded user yet
    if (validateSuperAdminCredentials(String(identifier), String(password))) {
      return NextResponse.json({
        message: "Login successful (demo).",
        user: {
          id: "demo-superadmin",
          name: "Super Admin",
          email: "superadmin@examprep.com",
          role: "SUPER_ADMIN",
        },
      });
    }

    return NextResponse.json(
      { error: "Invalid credentials. Please check your email/mobile and password." },
      { status: 401 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Authentication failed. Please try again." },
      { status: 500 }
    );
  }
}
