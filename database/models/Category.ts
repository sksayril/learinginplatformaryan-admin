import { Schema, model, models } from "mongoose";

export interface ICategory {
  name: string;
  subtitle: string;
  logoUrl: string;
  mockTests: number;
  pyqQuestions: number;
  status: "Active" | "Inactive";
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "", trim: true },
    logoUrl: { type: String, default: "" },
    mockTests: { type: Number, default: 0 },
    pyqQuestions: { type: Number, default: 0 },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const Category = models.Category || model<ICategory>("Category", CategorySchema);

export default Category;
