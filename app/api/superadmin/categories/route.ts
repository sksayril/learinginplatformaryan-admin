import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import Category from "@/database/models/Category";

export async function GET() {
  try {
    await connectDB();
    const categories = await Category.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      categories: categories.map((c) => ({
        ...c,
        id: c._id.toString(),
      })),
    });
  } catch (error) {
    console.error("GET categories error:", error);
    return NextResponse.json({ error: "Failed to fetch categories." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, subtitle, logoUrl, status } = body;

    if (!name?.trim()) {
      return NextResponse.json({ error: "Category name is required." }, { status: 400 });
    }

    await connectDB();
    const created = await Category.create({
      name: name.trim(),
      subtitle: subtitle?.trim() || "",
      logoUrl: logoUrl || "",
      status: status === "Inactive" ? "Inactive" : "Active",
    });

    return NextResponse.json(
      {
        category: {
          ...created.toObject(),
          id: created._id.toString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST category error:", error);
    return NextResponse.json({ error: "Failed to create category." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, name, subtitle, logoUrl, status } = body;

    if (!id || !name?.trim()) {
      return NextResponse.json({ error: "ID and name are required." }, { status: 400 });
    }

    await connectDB();
    const updated = await Category.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        subtitle: subtitle?.trim() || "",
        logoUrl: logoUrl || "",
        status: status === "Inactive" ? "Inactive" : "Active",
      },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    return NextResponse.json({
      category: { ...updated, id: updated._id.toString() },
    });
  } catch (error) {
    console.error("PUT category error:", error);
    return NextResponse.json({ error: "Failed to update category." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Category ID is required." }, { status: 400 });
    }

    await connectDB();
    await Category.findByIdAndDelete(id);
    return NextResponse.json({ message: "Category deleted." });
  } catch (error) {
    console.error("DELETE category error:", error);
    return NextResponse.json({ error: "Failed to delete category." }, { status: 500 });
  }
}
