import { Schema, model, models } from "mongoose";

export interface IMockQuestionOption {
  label: "A" | "B" | "C" | "D";
  en: string;
  hi: string;
}

export interface IMockQuestion {
  questionEn: string;
  questionHi: string;
  options: IMockQuestionOption[];
  correctAnswer: "A" | "B" | "C" | "D";
  marks: string;
  negativeMarks: string;
  explanationEn: string;
  explanationHi: string;
}

export interface IMockTest {
  name: string;
  category: string;
  subCategory: string;
  year: string;
  totalQuestions: number;
  totalMarks: number;
  duration: string;
  questions: IMockQuestion[];
  negativeMarking: boolean;
  negativeValue: string;
  passingEnabled: boolean;
  passingValue: string;
  questionShuffle: boolean;
  optionShuffle: boolean;
  instructions: string;
  isFreeTest: boolean;
  status: "Published" | "Draft" | "Unpublished";
}

const MockTestSchema = new Schema<IMockTest>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    subCategory: { type: String, required: true, trim: true },
    year: { type: String, default: "2024" },
    totalQuestions: { type: Number, default: 100 },
    totalMarks: { type: Number, default: 100 },
    duration: { type: String, default: "60 Minutes" },
    questions: { type: Schema.Types.Mixed, default: [] },
    negativeMarking: { type: Boolean, default: true },
    negativeValue: { type: String, default: "0.25" },
    passingEnabled: { type: Boolean, default: true },
    passingValue: { type: String, default: "40" },
    questionShuffle: { type: Boolean, default: true },
    optionShuffle: { type: Boolean, default: true },
    instructions: { type: String, default: "" },
    isFreeTest: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["Published", "Draft", "Unpublished"],
      default: "Draft",
    },
  },
  { timestamps: true }
);

const MockTest = models.MockTest || model<IMockTest>("MockTest", MockTestSchema);

export default MockTest;
