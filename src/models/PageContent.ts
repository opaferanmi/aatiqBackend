import mongoose, { Schema, Document, Types } from "mongoose";

export interface IPageContent extends Document {
  pageSlug: string;
  pageTitle: string;
  content: string;
  seoId?: Types.ObjectId;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PageContentSchema = new Schema<IPageContent>(
  {
    pageSlug: { type: String, required: true, unique: true, trim: true },
    pageTitle: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    seoId: { type: Schema.Types.ObjectId, ref: "PageSEO" },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const PageContent = mongoose.model<IPageContent>("PageContent", PageContentSchema);
