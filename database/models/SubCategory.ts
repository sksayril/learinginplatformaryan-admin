import { Schema, model, models } from "mongoose";

export interface ISubCategory {
  name: string;
  parentCategoryId: string;
  parentCategoryName: string;
  logoUrl: string;
  syllabus: string;
  examPattern: string;
  mockTests: number;
  pyqQuestions: number;
  status: "Active" | "Inactive";
}

const SubCategorySchema = new Schema<ISubCategory>(
  {
    name: { type: String, required: true, trim: true },
    parentCategoryId: { type: String, required: true },
    parentCategoryName: { type: String, required: true, trim: true },
    logoUrl: { type: String, default: "" },
    syllabus: { type: String, default: "" },
    examPattern: { type: String, default: "" },
    mockTests: { type: Number, default: 0 },
    pyqQuestions: { type: Number, default: 0 },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const SubCategory =
  models.SubCategory || model<ISubCategory>("SubCategory", SubCategorySchema);

export default SubCategory;
