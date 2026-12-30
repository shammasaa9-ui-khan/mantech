import mongoose, { Schema, Document } from "mongoose";

export interface IAsset extends Document {
  number: string;
  title: string;
  category: string;
  filterGroup: string;
  description: string;
  image: string;
  specs: string[];
}

const AssetSchema = new Schema<IAsset>(
  {
    number: { type: String, default: "01" },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "HEAVY DRILLING MACHINERY" },
    filterGroup: { type: String, default: "Drilling Machinery" },
    description: { type: String, default: "" },
    image: { type: String, default: "/images/assets/m1.webp" },
    specs: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.models.Asset ||
  mongoose.model<IAsset>("Asset", AssetSchema);
