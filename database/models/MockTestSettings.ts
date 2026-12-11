import { Schema, model, models } from "mongoose";

export interface IMockTestSettings {
  totalQuestions: string;
  examDuration: string;
  totalMarks: string;
  negativeMarking: string;
  passingMarks: string;
  marksPerQuestion: string;
  questionShuffle: boolean;
  optionShuffle: boolean;
  showCorrectAnswer: boolean;
  showExplanation: boolean;
  allowReview: boolean;
  instructions: string;
  autoPublish: boolean;
  defaultStatus: "Published" | "Draft";
  makeFreeByDefault: boolean;
  subscriptionPlan: string;
}

const MockTestSettingsSchema = new Schema<IMockTestSettings>(
  {
    totalQuestions: { type: String, default: "100" },
    examDuration: { type: String, default: "60 Minutes" },
    totalMarks: { type: String, default: "100" },
    negativeMarking: { type: String, default: "0.25" },
    passingMarks: { type: String, default: "40" },
    marksPerQuestion: { type: String, default: "1" },
    questionShuffle: { type: Boolean, default: true },
    optionShuffle: { type: Boolean, default: true },
    showCorrectAnswer: { type: Boolean, default: true },
    showExplanation: { type: Boolean, default: true },
    allowReview: { type: Boolean, default: true },
    instructions: {
      type: String,
      default: `• The mock test contains 100 questions.\n• Total duration is 60 minutes.\n• Each question carries 1 mark.\n• 0.25 mark will be deducted for each wrong answer.\n• You can review and change your answers before final submission.\n• Click on "Submit Test" to finish the test.`,
    },
    autoPublish: { type: Boolean, default: false },
    defaultStatus: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Published",
    },
    makeFreeByDefault: { type: Boolean, default: false },
    subscriptionPlan: { type: String, default: "1 Month – ₹99" },
  },
  { timestamps: true }
);

const MockTestSettings =
  models.MockTestSettings ||
  model<IMockTestSettings>("MockTestSettings", MockTestSettingsSchema);

export default MockTestSettings;
