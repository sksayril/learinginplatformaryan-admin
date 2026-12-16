import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import MockTest from "@/database/models/MockTest";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id) {
      const test = await MockTest.findById(id).lean();
      if (!test) {
        return NextResponse.json({ error: "Mock test not found." }, { status: 404 });
      }
      return NextResponse.json({ test: { ...test, id: test._id.toString() } });
    }

    const category = searchParams.get("category")?.trim();
    const subCategory = searchParams.get("subCategory")?.trim();
    const year = searchParams.get("year")?.trim();
    const filter: Record<string, unknown> = {};
    if (category) filter.category = new RegExp(`^${category}$`, "i");
    if (subCategory) filter.subCategory = new RegExp(subCategory, "i");
    if (year) filter.year = year;

    const tests = await MockTest.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      tests: tests.map((t) => ({ ...t, id: t._id.toString() })),
    });
  } catch (error) {
    console.error("GET mock-tests error:", error);
    return NextResponse.json({ error: "Failed to fetch mock tests." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Test Name is required." }, { status: 400 });
    }

    await connectDB();
    const created = await MockTest.create({
      name: body.name.trim(),
      category: body.category || "SSC",
      subCategory: body.subCategory || "CGL",
      year: body.year || "2024",
      totalQuestions: Number(body.totalQuestions) || 100,
      totalMarks: Number(body.totalMarks) || 100,
      duration: body.duration || "60 Minutes",
      questions: body.questions || [],
      negativeMarking: body.negativeMarking ?? true,
      negativeValue: body.negativeValue || "0.25",
      passingEnabled: body.passingEnabled ?? true,
      passingValue: body.passingValue || "40",
      questionShuffle: body.questionShuffle ?? true,
      optionShuffle: body.optionShuffle ?? true,
      instructions: body.instructions || "",
      isFreeTest: body.isFreeTest ?? false,
      status: body.status || "Draft",
    });

    return NextResponse.json(
      { test: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST mock-tests error:", error);
    return NextResponse.json({ error: "Failed to create mock test." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...rest } = body;
    if (!id) {
      return NextResponse.json({ error: "Mock Test ID is required." }, { status: 400 });
    }

    await connectDB();
    const updated = await MockTest.findByIdAndUpdate(id, rest, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Mock test not found." }, { status: 404 });
    }

    return NextResponse.json({ test: { ...updated, id: updated._id.toString() } });
  } catch (error) {
    console.error("PUT mock-tests error:", error);
    return NextResponse.json({ error: "Failed to update mock test." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Mock Test ID is required." }, { status: 400 });
    }

    await connectDB();
    await MockTest.findByIdAndDelete(id);
    return NextResponse.json({ message: "Mock test deleted." });
  } catch (error) {
    console.error("DELETE mock-tests error:", error);
    return NextResponse.json({ error: "Failed to delete mock test." }, { status: 500 });
  }
}
