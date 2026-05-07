import mongoose, { Schema, Document, Types } from "mongoose";

export interface IProductImage {
  url: string;
  caption?: string;
  isPrimary?: boolean;
  displayOrder?: number;
}

export interface IProduct extends Document {
  title: string;
  description: string;
  itemNumber: string;
  productType: "antique" | "jewelry" | "coin";
  categoryId: Types.ObjectId;
  categoryName: string;
  subcategoryId?: Types.ObjectId;
  subcategoryName?: string;
  images: IProductImage[];
  specifications: Record<string, any>;
  price: number;
  priceDisplay?: string;
  isAvailable: boolean;
  ageRangeId?: Types.ObjectId;
  ageRangeLabel?: string;
  yearEstimate?: { startYear?: number; endYear?: number };
  slug: string;
  metaDescription?: string;
  metaKeywords?: string[];
  seoId?: Types.ObjectId;
  relatedProductIds?: Types.ObjectId[];
  isFeatured: boolean;
  isHighlight: boolean;
  displayOrder?: number;
  canonicalUrl?: string;
  openGraphImage?: string;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    itemNumber: { type: String, required: true, unique: true, trim: true },
    productType: { type: String, enum: ["antique", "jewelry", "coin"], required: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    categoryName: { type: String, required: true },
    subcategoryId: { type: Schema.Types.ObjectId, ref: "Subcategory" },
    subcategoryName: { type: String },
    images: [
      {
        url: { type: String, required: true },
        caption: { type: String },
        isPrimary: { type: Boolean, default: false },
        displayOrder: { type: Number, default: 0 },
      },
    ],
    specifications: { type: Schema.Types.Mixed, default: {} },
    price: { type: Number, required: true, min: 0 },
    priceDisplay: { type: String },
    isAvailable: { type: Boolean, default: true },
    ageRangeId: { type: Schema.Types.ObjectId, ref: "AgeRange" },
    ageRangeLabel: { type: String },
    yearEstimate: { startYear: { type: Number }, endYear: { type: Number } },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    metaDescription: { type: String },
    metaKeywords: [{ type: String }],
    seoId: { type: Schema.Types.ObjectId, ref: "PageSEO" },
    relatedProductIds: [{ type: Schema.Types.ObjectId, ref: "Product" }],
    isFeatured: { type: Boolean, default: false },
    isHighlight: { type: Boolean, default: false },
    displayOrder: { type: Number },
    canonicalUrl: { type: String },
    openGraphImage: { type: String },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

ProductSchema.index({ categoryId: 1, deletedAt: 1, isAvailable: 1 });
ProductSchema.index({ subcategoryId: 1, deletedAt: 1 });
ProductSchema.index({ ageRangeId: 1, deletedAt: 1 });
ProductSchema.index({ productType: 1, deletedAt: 1 });
ProductSchema.index({ isFeatured: 1, deletedAt: 1 });

export const Product = mongoose.model<IProduct>("Product", ProductSchema);
