import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import PyqQuestion from "@/database/models/PyqQuestion";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const exam = searchParams.get("exam")?.trim();
    const post = searchParams.get("post")?.trim();
    const year = searchParams.get("year")?.trim();

    const filter: Record<string, unknown> = {};
    if (exam) filter.exam = new RegExp(`^${exam}$`, "i");
    if (post) filter.post = new RegExp(post, "i");
    if (year) filter.year = year;

    const pyqs = await PyqQuestion.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      pyqs: pyqs.map((q) => ({ ...q, id: q._id.toString() })),
    });
  } catch (error) {
    console.error("GET pyq error:", error);
    return NextResponse.json({ error: "Failed to fetch PYQs." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.questionEn?.trim()) {
      return NextResponse.json(
        { error: "Question (English) is required." },
        { status: 400 }
      );
    }

    await connectDB();
    const created = await PyqQuestion.create({
      questionEn: body.questionEn.trim(),
      questionHi: body.questionHi?.trim() || "",
      exam: body.exam || "",
      post: body.post || "",
      year: body.year || "2024",
      shift: body.shift || "Shift-1",
      optionsEn: body.optionsEn || ["", "", "", ""],
      optionsHi: body.optionsHi || ["", "", "", ""],
      correctAnswer: body.correctAnswer || "A",
      marks: Number(body.marks) || 1,
      negMarks: body.negMarks || "-0.25",
      explanationEn: body.explanationEn || "",
      explanationHi: body.explanationHi || "",
      status: body.status === "Inactive" ? "Inactive" : "Active",
      addToBank: body.addToBank ?? true,
    });

    return NextResponse.json(
      { pyq: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST pyq error:", error);
    return NextResponse.json({ error: "Failed to create PYQ." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...rest } = body;
    if (!id) {
      return NextResponse.json({ error: "PYQ ID is required." }, { status: 400 });
    }

    await connectDB();
    const updated = await PyqQuestion.findByIdAndUpdate(id, rest, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "PYQ not found." }, { status: 404 });
    }

    return NextResponse.json({ pyq: { ...updated, id: updated._id.toString() } });
  } catch (error) {
    console.error("PUT pyq error:", error);
    return NextResponse.json({ error: "Failed to update PYQ." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "PYQ ID is required." }, { status: 400 });
    }

    await connectDB();
    await PyqQuestion.findByIdAndDelete(id);
    return NextResponse.json({ message: "PYQ deleted." });
  } catch (error) {
    console.error("DELETE pyq error:", error);
    return NextResponse.json({ error: "Failed to delete PYQ." }, { status: 500 });
  }
}
