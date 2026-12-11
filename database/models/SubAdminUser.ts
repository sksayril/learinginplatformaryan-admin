import { Schema, model, models } from "mongoose";

export interface ISubAdminUser {
  name: string;
  email: string;
  userId: string;
  password: string;
  roleName: string;
  status: "Active" | "Inactive";
  lastLogin: string;
}

const SubAdminUserSchema = new Schema<ISubAdminUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    userId: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    roleName: { type: String, required: true, trim: true },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    lastLogin: { type: String, default: "Never" },
  },
  { timestamps: true }
);

const SubAdminUser =
  models.SubAdminUser || model<ISubAdminUser>("SubAdminUser", SubAdminUserSchema);

export default SubAdminUser;
