import mongoose, { Schema, Document, Types } from "mongoose";

export interface IPageSEO extends Document {
  entityType: "page" | "product" | "category" | "subcategory";
  entityId?: Types.ObjectId;
  pageSlug: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords?: string[];
  metaRobots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  ogType?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  canonicalUrl?: string;
  structuredData?: any;
  internalLinks?: { url: string; anchorText: string; rel?: "follow" | "nofollow" }[];
  h1?: string;
  h2s?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const PageSEOSchema = new Schema<IPageSEO>(
  {
    entityType: { type: String, enum: ["page", "product", "category", "subcategory"], required: true },
    entityId: { type: Schema.Types.ObjectId },
    pageSlug: { type: String, required: true, unique: true },
    metaTitle: { type: String, required: true },
    metaDescription: { type: String, required: true },
    metaKeywords: [{ type: String }],
    metaRobots: { type: String },
    ogTitle: { type: String },
    ogDescription: { type: String },
    ogImage: { type: String },
    ogUrl: { type: String },
    ogType: { type: String },
    twitterCard: { type: String },
    twitterTitle: { type: String },
    twitterDescription: { type: String },
    twitterImage: { type: String },
    canonicalUrl: { type: String },
    structuredData: { type: Schema.Types.Mixed },
    internalLinks: [
      {
        url: { type: String, required: true },
        anchorText: { type: String, required: true },
        rel: { type: String, enum: ["follow", "nofollow"] },
      },
    ],
    h1: { type: String },
    h2s: [{ type: String }],
  },
  { timestamps: true }
);

export const PageSEO = mongoose.model<IPageSEO>("PageSEO", PageSEOSchema);
