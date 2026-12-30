import mongoose, { Schema, Document } from "mongoose";

export interface ITestimonial extends Document {
  brand: string;
  brandIcon: string;
  headline: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  order: number;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    brand: { type: String, required: true, trim: true },
    brandIcon: { type: String, default: "apex" },
    headline: { type: String, required: true },
    quote: { type: String, required: true },
    author: { type: String, required: true },
    role: { type: String, default: "" },
    image: { type: String, default: "/images/testimonials/client-executive-1.webp" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Testimonial ||
  mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);
