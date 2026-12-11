import { Schema, model, models } from "mongoose";

export interface ITransactionSettings {
  rzpEnabled: boolean;
  rzpKeyId: string;
  rzpKeySecret: string;
  rzpMode: "test" | "live";
  stripeEnabled: boolean;
  stripePublishableKey: string;
  stripeSecretKey: string;
  stripeMode: "test" | "live";
  upiEnabled: boolean;
  webhookUrl: string;
  webhookSecret: string;
  invoicePrefix: string;
  nextInvoiceNo: string;
  companyName: string;
  autoInvoice: boolean;
  sendReceipt: boolean;
  allowDownload: boolean;
  verification: string;
  expiryTime: string;
  retryLimit: string;
  allowPartial: boolean;
  enableRefunds: boolean;
  enablePromo: boolean;
}

const TransactionSettingsSchema = new Schema<ITransactionSettings>(
  {
    rzpEnabled: { type: Boolean, default: true },
    rzpKeyId: { type: String, default: "" },
    rzpKeySecret: { type: String, default: "" },
    rzpMode: { type: String, enum: ["test", "live"], default: "live" },
    stripeEnabled: { type: Boolean, default: true },
    stripePublishableKey: { type: String, default: "" },
    stripeSecretKey: { type: String, default: "" },
    stripeMode: { type: String, enum: ["test", "live"], default: "live" },
    upiEnabled: { type: Boolean, default: false },
    webhookUrl: { type: String, default: "https://examprep.com/api/payment/webhook" },
    webhookSecret: { type: String, default: "" },
    invoicePrefix: { type: String, default: "EXM" },
    nextInvoiceNo: { type: String, default: "1001" },
    companyName: { type: String, default: "ExamPrep EduTech" },
    autoInvoice: { type: Boolean, default: true },
    sendReceipt: { type: Boolean, default: true },
    allowDownload: { type: Boolean, default: true },
    verification: { type: String, default: "Automatic (Webhook)" },
    expiryTime: { type: String, default: "30 Minutes" },
    retryLimit: { type: String, default: "3 Times" },
    allowPartial: { type: Boolean, default: true },
    enableRefunds: { type: Boolean, default: true },
    enablePromo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const TransactionSettings =
  models.TransactionSettings ||
  model<ITransactionSettings>("TransactionSettings", TransactionSettingsSchema);

export default TransactionSettings;
