import mongoose, { Schema, Document } from "mongoose";

export interface ISEOSettings extends Document {
  siteTitle: string;
  siteDescription: string;
  siteKeywords: string[];
  siteAuthor?: string;
  siteLanguage: string;
  baseUrl: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterHandle?: string;
  enableSitemap: boolean;
  enableRobotsTxt: boolean;
  indexingEnabled: boolean;
  googleAnalyticsId?: string;
  googleSearchConsoleId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SEOSettingsSchema = new Schema<ISEOSettings>(
  {
    siteTitle: { type: String, required: true },
    siteDescription: { type: String, required: true },
    siteKeywords: [{ type: String }],
    siteAuthor: { type: String },
    siteLanguage: { type: String, default: "en" },
    baseUrl: { type: String, required: true },
    canonicalUrl: { type: String },
    ogImage: { type: String },
    ogTitle: { type: String },
    ogDescription: { type: String },
    twitterHandle: { type: String },
    enableSitemap: { type: Boolean, default: true },
    enableRobotsTxt: { type: Boolean, default: true },
    indexingEnabled: { type: Boolean, default: true },
    googleAnalyticsId: { type: String },
    googleSearchConsoleId: { type: String },
  },
  { timestamps: true }
);

export const SEOSettings = mongoose.model<ISEOSettings>("SEOSettings", SEOSettingsSchema);
