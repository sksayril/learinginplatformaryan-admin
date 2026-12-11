import { Schema, model, models } from "mongoose";

export interface IPyqQuestion {
  questionEn: string;
  questionHi: string;
  exam: string;
  post: string;
  year: string;
  shift: string;
  optionsEn: string[];
  optionsHi: string[];
  correctAnswer: "A" | "B" | "C" | "D";
  marks: number;
  negMarks: string;
  explanationEn: string;
  explanationHi: string;
  status: "Active" | "Inactive";
  addToBank: boolean;
}

const PyqQuestionSchema = new Schema<IPyqQuestion>(
  {
    questionEn: { type: String, required: true, trim: true },
    questionHi: { type: String, default: "", trim: true },
    exam: { type: String, required: true, trim: true },
    post: { type: String, required: true, trim: true },
    year: { type: String, default: "2024" },
    shift: { type: String, default: "Shift-1" },
    optionsEn: { type: [String], default: ["", "", "", ""] },
    optionsHi: { type: [String], default: ["", "", "", ""] },
    correctAnswer: { type: String, enum: ["A", "B", "C", "D"], default: "A" },
    marks: { type: Number, default: 1 },
    negMarks: { type: String, default: "-0.25" },
    explanationEn: { type: String, default: "" },
    explanationHi: { type: String, default: "" },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    addToBank: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const PyqQuestion =
  models.PyqQuestion || model<IPyqQuestion>("PyqQuestion", PyqQuestionSchema);

export default PyqQuestion;
