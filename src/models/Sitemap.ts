import mongoose, { Schema, Document } from "mongoose";

export interface ISitemap extends Document {
  xml: string;
  generatedAt: Date;
  urlCount: number;
}

const SitemapSchema = new Schema<ISitemap>(
  {
    xml: { type: String, required: true },
    generatedAt: { type: Date, default: Date.now },
    urlCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Sitemap = mongoose.model<ISitemap>("Sitemap", SitemapSchema);
