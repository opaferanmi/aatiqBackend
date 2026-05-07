import mongoose, { Schema, Document } from "mongoose";

export interface ISiteSettings extends Document {
  businessName: string;
  businessDescription?: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  address: string;
  city?: string;
  country?: string;
  zipCode?: string;
  socialLinks: { platform: string; url: string }[];
  supportEmail?: string;
  supportPhone?: string;
  supportHours?: string;
  businessHours: { day: string; openTime: string; closeTime: string; isClosed: boolean }[];
  logoUrl?: string;
  faviconUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    businessName: { type: String, required: true },
    businessDescription: { type: String },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    alternatePhone: { type: String },
    address: { type: String, required: true },
    city: { type: String },
    country: { type: String },
    zipCode: { type: String },
    socialLinks: [
      {
        platform: { type: String, enum: ["facebook", "instagram", "twitter", "linkedin", "youtube"] },
        url: { type: String, required: true },
      },
    ],
    supportEmail: { type: String },
    supportPhone: { type: String },
    supportHours: { type: String },
    businessHours: [
      {
        day: { type: String, required: true },
        openTime: { type: String, required: true },
        closeTime: { type: String, required: true },
        isClosed: { type: Boolean, default: false },
      },
    ],
    logoUrl: { type: String },
    faviconUrl: { type: String },
  },
  { timestamps: true }
);

export const SiteSettings = mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
