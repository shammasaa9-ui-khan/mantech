import mongoose, { Schema, Document } from "mongoose";

export interface IStatementSubsection {
  heading?: string;
  text: string;
}

export interface IStatement extends Document {
  slug: string;
  title: string;
  order: number;
  intro?: string;
  bullets?: string[];
  subsections?: IStatementSubsection[];
  outro?: string;
}

const StatementSubsectionSchema = new Schema<IStatementSubsection>(
  {
    heading: { type: String, default: "" },
    text: { type: String, required: true },
  },
  { _id: false }
);

const StatementSchema = new Schema<IStatement>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    intro: { type: String, default: "" },
    bullets: { type: [String], default: [] },
    subsections: { type: [StatementSubsectionSchema], default: [] },
    outro: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.Statement ||
  mongoose.model<IStatement>("Statement", StatementSchema);
