import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import SubCategory from "@/database/models/SubCategory";

export async function GET() {
  try {
    await connectDB();
    const subCategories = await SubCategory.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      subCategories: subCategories.map((s) => ({
        ...s,
        id: s._id.toString(),
      })),
    });
  } catch (error) {
    console.error("GET subcategories error:", error);
    return NextResponse.json({ error: "Failed to fetch sub-categories." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      parentCategoryId,
      parentCategoryName,
      logoUrl,
      syllabus,
      examPattern,
      status,
    } = body;

    if (!name?.trim() || !parentCategoryId || !parentCategoryName) {
      return NextResponse.json(
        { error: "Sub-category name and parent category are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const created = await SubCategory.create({
      name: name.trim(),
      parentCategoryId,
      parentCategoryName,
      logoUrl: logoUrl || "",
      syllabus: typeof syllabus === "string" ? syllabus : "",
      examPattern: typeof examPattern === "string" ? examPattern : "",
      status: status === "Inactive" ? "Inactive" : "Active",
    });

    return NextResponse.json(
      {
        subCategory: {
          ...created.toObject(),
          id: created._id.toString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST subcategory error:", error);
    return NextResponse.json({ error: "Failed to create sub-category." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      id,
      name,
      parentCategoryId,
      parentCategoryName,
      logoUrl,
      syllabus,
      examPattern,
      status,
    } = body;

    if (!id || !name?.trim()) {
      return NextResponse.json({ error: "ID and name are required." }, { status: 400 });
    }

    await connectDB();
    const updated = await SubCategory.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        parentCategoryId,
        parentCategoryName,
        logoUrl: logoUrl || "",
        syllabus: typeof syllabus === "string" ? syllabus : "",
        examPattern: typeof examPattern === "string" ? examPattern : "",
        status: status === "Inactive" ? "Inactive" : "Active",
      },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Sub-category not found." }, { status: 404 });
    }

    return NextResponse.json({
      subCategory: { ...updated, id: updated._id.toString() },
    });
  } catch (error) {
    console.error("PUT subcategory error:", error);
    return NextResponse.json({ error: "Failed to update sub-category." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Sub-category ID is required." }, { status: 400 });
    }

    await connectDB();
    await SubCategory.findByIdAndDelete(id);
    return NextResponse.json({ message: "Sub-category deleted." });
  } catch (error) {
    console.error("DELETE subcategory error:", error);
    return NextResponse.json({ error: "Failed to delete sub-category." }, { status: 500 });
  }
}
