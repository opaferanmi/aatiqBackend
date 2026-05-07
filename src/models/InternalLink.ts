import mongoose, { Schema, Document } from "mongoose";

export interface IInternalLink extends Document {
  fromUrl: string;
  toUrl: string;
  anchorText: string;
  rel: "follow" | "nofollow";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const InternalLinkSchema = new Schema<IInternalLink>(
  {
    fromUrl: { type: String, required: true, trim: true },
    toUrl: { type: String, required: true, trim: true },
    anchorText: { type: String, required: true, trim: true },
    rel: { type: String, enum: ["follow", "nofollow"], default: "follow" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const InternalLink = mongoose.model<IInternalLink>("InternalLink", InternalLinkSchema);
