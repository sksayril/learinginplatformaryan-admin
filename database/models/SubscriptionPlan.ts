import { Schema, model, models } from "mongoose";

export interface ISubscriptionPlan {
  name: string;
  duration: string;
  price: number;
  features: string[];
  accessMockTests: boolean;
  accessPyq: boolean;
  accessPdf: boolean;
  adFree: boolean;
  ads: boolean;
  status: "Active" | "Inactive";
}

const SubscriptionPlanSchema = new Schema<ISubscriptionPlan>(
  {
    name: { type: String, required: true, trim: true },
    duration: { type: String, required: true, default: "1 Month" },
    price: { type: Number, required: true, default: 0 },
    features: { type: [String], default: [] },
    accessMockTests: { type: Boolean, default: true },
    accessPyq: { type: Boolean, default: true },
    accessPdf: { type: Boolean, default: true },
    adFree: { type: Boolean, default: false },
    ads: { type: Boolean, default: false },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const SubscriptionPlan =
  models.SubscriptionPlan ||
  model<ISubscriptionPlan>("SubscriptionPlan", SubscriptionPlanSchema);

export default SubscriptionPlan;
