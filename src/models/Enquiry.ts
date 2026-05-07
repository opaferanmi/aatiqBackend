import mongoose, { Schema, Document, Types } from "mongoose";

export interface IEnquiry extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  message: string;
  productId?: Types.ObjectId;
  productTitle?: string;
  status: "new" | "contacted" | "archived";
  isRead: boolean;
  adminNotes?: string;
  respondedAt?: Date;
  respondedBy?: Types.ObjectId;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    message: { type: String, required: true },
    productId: { type: Schema.Types.ObjectId, ref: "Product" },
    productTitle: { type: String },
    status: { type: String, enum: ["new", "contacted", "archived"], default: "new" },
    isRead: { type: Boolean, default: false },
    adminNotes: { type: String },
    respondedAt: { type: Date },
    respondedBy: { type: Schema.Types.ObjectId, ref: "AdminUser" },
    ipAddress: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true }
);

EnquirySchema.index({ status: 1, createdAt: -1 });
EnquirySchema.index({ email: 1 });

export const Enquiry = mongoose.model<IEnquiry>("Enquiry", EnquirySchema);
