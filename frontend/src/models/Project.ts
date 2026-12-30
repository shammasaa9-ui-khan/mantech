import mongoose, { Schema, Document } from "mongoose";

export interface IProject extends Document {
  slNo: number;
  title: string;
  scope: string;
  client: string;
  contractor: string;
  duration: string;
  certificate: string;
  category: string;
  isMajor: boolean;
  status: string;
}

const ProjectSchema = new Schema<IProject>(
  {
    slNo: { type: Number, default: 1 },
    title: { type: String, required: true, trim: true },
    scope: { type: String, default: "" },
    client: { type: String, default: "" },
    contractor: { type: String, default: "" },
    duration: { type: String, default: "" },
    certificate: { type: String, default: "YES" },
    category: { type: String, default: "HDD" },
    isMajor: { type: Boolean, default: false },
    status: { type: String, default: "Completed" },
  },
  { timestamps: true }
);

export default mongoose.models.Project ||
  mongoose.model<IProject>("Project", ProjectSchema);
