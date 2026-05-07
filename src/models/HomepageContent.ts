import mongoose, { Schema, Document, Types } from "mongoose";

export interface IHomepageContent extends Document {
  heroSlideshow: { image: string; title?: string; subtitle?: string; displayOrder: number }[];
  sections: {
    title: string;
    subtitle?: string;
    description?: string;
    image?: string;
    content?: string;
    sectionType: string;
    displayOrder: number;
    isVisible: boolean;
  }[];
  featuredProductIds: Types.ObjectId[];
  ctaButtons: { text: string; url: string; style?: "primary" | "secondary" }[];
  seoId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const HomepageContentSchema = new Schema<IHomepageContent>(
  {
    heroSlideshow: [
      {
        image: { type: String, required: true },
        title: { type: String },
        subtitle: { type: String },
        displayOrder: { type: Number, default: 0 },
      },
    ],
    sections: [
      {
        title: { type: String, required: true },
        subtitle: { type: String },
        description: { type: String },
        image: { type: String },
        content: { type: String },
        sectionType: { type: String, required: true },
        displayOrder: { type: Number, default: 0 },
        isVisible: { type: Boolean, default: true },
      },
    ],
    featuredProductIds: [{ type: Schema.Types.ObjectId, ref: "Product" }],
    ctaButtons: [
      {
        text: { type: String, required: true },
        url: { type: String, required: true },
        style: { type: String, enum: ["primary", "secondary"] },
      },
    ],
    seoId: { type: Schema.Types.ObjectId, ref: "PageSEO" },
  },
  { timestamps: true }
);

export const HomepageContent = mongoose.model<IHomepageContent>("HomepageContent", HomepageContentSchema);
