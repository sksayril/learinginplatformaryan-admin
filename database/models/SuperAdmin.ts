import mongoose, { Schema, model, models } from "mongoose";

export interface ISuperAdmin {
  name: string;
  email: string;
  mobile?: string;
  password: string;
  role: string;
  createdAt: Date;
}

const SuperAdminSchema = new Schema<ISuperAdmin>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    mobile: {
      type: String,
      trim: true,
      default: "",
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "SUPER_ADMIN",
    },
  },
  {
    timestamps: true,
  }
);

const SuperAdmin =
  models.SuperAdmin || model<ISuperAdmin>("SuperAdmin", SuperAdminSchema);

export default SuperAdmin;
