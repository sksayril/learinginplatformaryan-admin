import { NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import SubAdminUser from "@/database/models/SubAdminUser";

export async function GET() {
  try {
    await connectDB();
    const users = await SubAdminUser.find().select("-password").sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      users: users.map((u) => ({ ...u, id: u._id.toString() })),
    });
  } catch (error) {
    console.error("GET users error:", error);
    return NextResponse.json({ error: "Failed to fetch users." }, { status: 500 });
  }
}
