import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import MockTest from "@/database/models/MockTest";
import PdfPaper from "@/database/models/PdfPaper";
import PyqQuestion from "@/database/models/PyqQuestion";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const exam = searchParams.get("exam")?.trim();
    const post = searchParams.get("post")?.trim();

    const mockFilter: Record<string, unknown> = {};
    const pyqFilter: Record<string, unknown> = { status: "Active" };
    const pdfFilter: Record<string, unknown> = { status: "Active" };

    if (exam) {
      const examRegex = new RegExp(`^${exam}$`, "i");
      mockFilter.category = examRegex;
      pyqFilter.exam = examRegex;
      pdfFilter.exam = examRegex;
    }

    if (post) {
      const postRegex = new RegExp(post, "i");
      mockFilter.subCategory = postRegex;
      pyqFilter.post = postRegex;
      pdfFilter.post = postRegex;
    }

    const [totalMocks, pyqYears, pdfYears, totalPyqQuestions, totalPdfs] =
      await Promise.all([
        MockTest.countDocuments(mockFilter),
        PyqQuestion.distinct("year", pyqFilter),
        PdfPaper.distinct("year", pdfFilter),
        PyqQuestion.countDocuments(pyqFilter),
        PdfPaper.countDocuments(pdfFilter),
      ]);

    const mergedYears = Array.from(
      new Set([...pyqYears, ...pdfYears].filter(Boolean).map(String))
    ).sort((a, b) => b.localeCompare(a));

    return NextResponse.json({
      exam: exam || null,
      post: post || null,
      totalMocks,
      totalPyqYears: mergedYears.length,
      pyqYears: mergedYears,
      totalPyqQuestions,
      totalPdfs,
    });
  } catch (error) {
    console.error("GET goal-summary error:", error);
    return NextResponse.json(
      { error: "Failed to fetch goal summary." },
      { status: 500 }
    );
  }
}
