import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import PdfPaper from "@/database/models/PdfPaper";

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

    const pdfs = await PdfPaper.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      pdfs: pdfs.map((p) => ({ ...p, id: p._id.toString() })),
    });
  } catch (error) {
    console.error("GET pdfs error:", error);
    return NextResponse.json({ error: "Failed to fetch PDFs." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title?.trim()) {
      return NextResponse.json({ error: "PDF Title is required." }, { status: 400 });
    }

    await connectDB();
    const created = await PdfPaper.create({
      title: body.title.trim(),
      exam: body.exam || "",
      post: body.post || "",
      year: body.year || "2024",
      shift: body.shift || "Shift-1",
      type: body.type === "Free" ? "Free" : "Premium",
      size: body.size || "0 MB",
      fileName: body.fileName || "",
      fileUrl: body.fileUrl || "",
      status: body.status === "Inactive" ? "Inactive" : "Active",
      showInPyq: body.showInPyq ?? true,
      showInStudy: body.showInStudy ?? false,
      tags: body.tags || [],
    });

    return NextResponse.json(
      { pdf: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST pdfs error:", error);
    return NextResponse.json({ error: "Failed to save PDF." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...rest } = body;
    if (!id) {
      return NextResponse.json({ error: "PDF ID is required." }, { status: 400 });
    }

    await connectDB();
    const updated = await PdfPaper.findByIdAndUpdate(id, rest, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "PDF not found." }, { status: 404 });
    }

    return NextResponse.json({ pdf: { ...updated, id: updated._id.toString() } });
  } catch (error) {
    console.error("PUT pdfs error:", error);
    return NextResponse.json({ error: "Failed to update PDF." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "PDF ID is required." }, { status: 400 });
    }

    await connectDB();
    await PdfPaper.findByIdAndDelete(id);
    return NextResponse.json({ message: "PDF deleted." });
  } catch (error) {
    console.error("DELETE pdfs error:", error);
    return NextResponse.json({ error: "Failed to delete PDF." }, { status: 500 });
  }
}
