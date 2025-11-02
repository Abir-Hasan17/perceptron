import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["buyer", "seller", "admin"]).default("buyer"),
  sellerRole: z.enum(["manager", "accountant", "inventory_staff"]).optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const productSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.string().min(2, "Category is required"),
  price: z.number().positive("Price must be positive"),
  discountedPrice: z.number().positive().optional(),
  discountEndDate: z.string().datetime().optional(),
  stock: z.number().min(0, "Stock cannot be negative").default(0),
});

export const orderSchema = z.object({
  seller: z.string().optional(), // For multi-seller support
  items: z
    .array(
      z.object({
        product: z.string(),
        quantity: z.number().min(1, "Quantity must be at least 1"),
        title: z.string().optional(),
        price: z.number().optional(),
        image: z.string().optional(),
      })
    )
    .min(1, "At least one item is required"),
  shippingAddress: z.object({
    name: z.string().min(2, "Name is required"),
    phone: z.string().min(10, "Valid phone number is required"),
    address: z.string().min(10, "Complete address is required"),
  }),
  paymentMethod: z.enum(["cash_on_delivery", "bkash"]),
  totalAmount: z.number().optional(),
});

export const reviewSchema = z.object({
  product: z.string(),
  order: z.string(),
  rating: z.number().min(1).max(5, "Rating must be between 1 and 5"),
  comment: z.string().min(10, "Comment must be at least 10 characters"),
});

export const updateUserStatusSchema = z.object({
  status: z.enum(["active", "suspended", "banned"]),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    "pending_approval",
    "processing",
    "out_for_delivery",
    "completed",
    "cancelled",
    "rejected",
  ]),
  note: z.string().optional(),
});
