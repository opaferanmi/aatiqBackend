import mongoose, { Schema, Document, Types } from "mongoose";

export interface ISubcategory extends Document {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  categoryId: Types.ObjectId;
  categoryName: string;
  displayOrder: number;
  metaDescription?: string;
  metaKeywords?: string[];
  seoId?: Types.ObjectId;
  canonicalUrl?: string;
  isActive: boolean;
  productCount: number;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const SubcategorySchema = new Schema<ISubcategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    image: { type: String },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    categoryName: { type: String, required: true },
    displayOrder: { type: Number, default: 0 },
    metaDescription: { type: String },
    metaKeywords: [{ type: String }],
    seoId: { type: Schema.Types.ObjectId, ref: "PageSEO" },
    canonicalUrl: { type: String },
    isActive: { type: Boolean, default: true },
    productCount: { type: Number, default: 0 },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Subcategory = mongoose.model<ISubcategory>("Subcategory", SubcategorySchema);
