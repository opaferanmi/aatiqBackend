import mongoose, { Schema, Document } from "mongoose";

export interface IAgeRange extends Document {
  label: string;
  slug: string;
  description?: string;
  startYear: number;
  endYear: number;
  displayOrder: number;
  isActive: boolean;
  productCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const AgeRangeSchema = new Schema<IAgeRange>(
  {
    label: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    startYear: { type: Number, required: true },
    endYear: { type: Number, required: true },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    productCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const AgeRange = mongoose.model<IAgeRange>("AgeRange", AgeRangeSchema);
