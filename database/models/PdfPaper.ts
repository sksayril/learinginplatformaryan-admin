import { Schema, model, models } from "mongoose";

export interface IPdfPaper {
  title: string;
  exam: string;
  post: string;
  year: string;
  shift: string;
  type: "Premium" | "Free";
  size: string;
  fileName: string;
  fileUrl: string;
  status: "Active" | "Inactive";
  showInPyq: boolean;
  showInStudy: boolean;
  tags: string[];
}

const PdfPaperSchema = new Schema<IPdfPaper>(
  {
    title: { type: String, required: true, trim: true },
    exam: { type: String, required: true, trim: true },
    post: { type: String, default: "", trim: true },
    year: { type: String, default: "2024" },
    shift: { type: String, default: "Shift-1" },
    type: { type: String, enum: ["Premium", "Free"], default: "Premium" },
    size: { type: String, default: "0 MB" },
    fileName: { type: String, default: "" },
    fileUrl: { type: String, default: "" },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    showInPyq: { type: Boolean, default: true },
    showInStudy: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

const PdfPaper =
  models.PdfPaper || model<IPdfPaper>("PdfPaper", PdfPaperSchema);

export default PdfPaper;
