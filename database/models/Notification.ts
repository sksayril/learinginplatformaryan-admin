import { Schema, model, models } from "mongoose";

export interface INotification {
  title: string;
  message: string;
  type: "Push" | "Announcement" | "Scheduled";
  target: string;
  status: "Sent" | "Published" | "Scheduled" | "Draft";
  actionText?: string;
  actionLink?: string;
  dateTime: string;
}

const NotificationSchema = new Schema<INotification>(
  {
    title: { type: String, required: true, trim: true },
    message: { type: String, default: "" },
    type: {
      type: String,
      enum: ["Push", "Announcement", "Scheduled"],
      default: "Push",
    },
    target: { type: String, default: "All Users" },
    status: {
      type: String,
      enum: ["Sent", "Published", "Scheduled", "Draft"],
      default: "Sent",
    },
    actionText: { type: String, default: "" },
    actionLink: { type: String, default: "" },
    dateTime: { type: String, default: "" },
  },
  { timestamps: true }
);

const Notification =
  models.Notification ||
  model<INotification>("Notification", NotificationSchema);

export default Notification;
