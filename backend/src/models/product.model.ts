import mongoose, { Document, Schema } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description: string;
  category: string;
  price: number;
  discountedPrice?: number;
  discountEndDate?: Date;
  images: string[];
  previewVideo?: string;
  seller: mongoose.Types.ObjectId;
  stock: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    discountedPrice: {
      type: Number,
      min: 0,
    },
    discountEndDate: {
      type: Date,
    },
    images: {
      type: [String],
      required: [true, "At least one image is required"],
    },
    previewVideo: {
      type: String,
    },
    seller: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search and filtering
productSchema.index({ title: "text", description: "text", category: "text" });
productSchema.index({ category: 1, price: 1 });
productSchema.index({ seller: 1 });

export const Product = mongoose.model<IProduct>("Product", productSchema);
