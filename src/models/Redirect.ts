import mongoose, { Schema, Document } from "mongoose";

export interface IRedirect extends Document {
  fromUrl: string;
  toUrl: string;
  type: "301" | "302";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const RedirectSchema = new Schema<IRedirect>(
  {
    fromUrl: { type: String, required: true, unique: true, trim: true },
    toUrl: { type: String, required: true, trim: true },
    type: { type: String, enum: ["301", "302"], default: "301" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Redirect = mongoose.model<IRedirect>("Redirect", RedirectSchema);
