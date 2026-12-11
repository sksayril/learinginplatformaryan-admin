import { Schema, model, models } from "mongoose";

export interface ITransaction {
  txnId: string;
  user: string;
  email: string;
  plan: string;
  amount: number;
  method: "Razorpay" | "Stripe" | "UPI";
  status: "Success" | "Pending" | "Failed";
  dateTime: string;
  paymentId: string;
  orderId: string;
}

const TransactionSchema = new Schema<ITransaction>(
  {
    txnId: { type: String, required: true, unique: true, trim: true },
    user: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    plan: { type: String, required: true },
    amount: { type: Number, required: true, default: 0 },
    method: { type: String, enum: ["Razorpay", "Stripe", "UPI"], default: "Razorpay" },
    status: { type: String, enum: ["Success", "Pending", "Failed"], default: "Success" },
    dateTime: { type: String, default: "" },
    paymentId: { type: String, default: "" },
    orderId: { type: String, default: "" },
  },
  { timestamps: true }
);

const Transaction =
  models.Transaction || model<ITransaction>("Transaction", TransactionSchema);

export default Transaction;
