import mongoose, { Schema, Document, Types } from "mongoose";

export interface ICategory extends Document {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentCategoryId?: Types.ObjectId;
  displayOrder: number;
  metaDescription?: string;
  metaKeywords?: string[];
  seoId?: Types.ObjectId;
  canonicalUrl?: string;
  isActive: boolean;
  productCount: number;
  subcategoryCount: number;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    image: { type: String },
    parentCategoryId: { type: Schema.Types.ObjectId, ref: "Category" },
    displayOrder: { type: Number, default: 0 },
    metaDescription: { type: String },
    metaKeywords: [{ type: String }],
    seoId: { type: Schema.Types.ObjectId, ref: "PageSEO" },
    canonicalUrl: { type: String },
    isActive: { type: Boolean, default: true },
    productCount: { type: Number, default: 0 },
    subcategoryCount: { type: Number, default: 0 },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Category = mongoose.model<ICategory>("Category", CategorySchema);
