import mongoose, { Schema, Document } from "mongoose";

export interface IInquiry extends Document {
  source: "contact" | "direct_inquiry" | "faq" | "quote";
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  newsletter: boolean;
  status: "new" | "read" | "replied" | "archived";
  isRead: boolean;
}

const InquirySchema = new Schema<IInquiry>(
  {
    source: {
      type: String,
      enum: ["contact", "direct_inquiry", "faq", "quote"],
      default: "contact",
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    service: { type: String, default: "" },
    message: { type: String, required: true },
    newsletter: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["new", "read", "replied", "archived"],
      default: "new",
    },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Inquiry ||
  mongoose.model<IInquiry>("Inquiry", InquirySchema);
