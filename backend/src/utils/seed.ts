import mongoose from "mongoose";
import dotenv from "dotenv";
import { User, UserRole, SellerRole } from "../models/user.model";
import { Product } from "../models/product.model";
import { connectDB } from "../config/database";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    console.log("Cleared existing data");

    // Create admin user
    const admin = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "admin123",
      role: UserRole.ADMIN,
    });

    // Create seller users
    const seller1 = await User.create({
      name: "Seller One",
      email: "seller1@example.com",
      password: "seller123",
      role: UserRole.SELLER,
      sellerRole: SellerRole.MANAGER,
      phone: "01712345678",
      address: "Dhaka, Bangladesh",
    });

    const seller2 = await User.create({
      name: "Seller Two",
      email: "seller2@example.com",
      password: "seller123",
      role: UserRole.SELLER,
      sellerRole: SellerRole.MANAGER,
      phone: "01798765432",
      address: "Chittagong, Bangladesh",
    });

    // Create buyer users
    const buyer1 = await User.create({
      name: "Buyer One",
      email: "buyer1@example.com",
      password: "buyer123",
      role: UserRole.BUYER,
      phone: "01687654321",
      address: "Sylhet, Bangladesh",
    });

    const buyer2 = await User.create({
      name: "Buyer Two",
      email: "buyer2@example.com",
      password: "buyer123",
      role: UserRole.BUYER,
      phone: "01587654321",
      address: "Khulna, Bangladesh",
    });

    console.log("Created users");

    // Create sample products
    const products = [
      {
        title: "Wireless Bluetooth Headphones",
        description:
          "High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
        category: "Electronics",
        price: 3500,
        discountedPrice: 2999,
        discountEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        images: ["https://via.placeholder.com/400x400?text=Headphones"],
        seller: seller1._id,
        stock: 50,
      },
      {
        title: "Premium Cotton T-Shirt",
        description:
          "Comfortable 100% cotton t-shirt available in multiple colors. Perfect for casual wear.",
        category: "Fashion",
        price: 599,
        images: ["https://via.placeholder.com/400x400?text=T-Shirt"],
        seller: seller1._id,
        stock: 100,
      },
      {
        title: "Smart Watch Pro",
        description:
          "Advanced smartwatch with health tracking, GPS, and 7-day battery life. Compatible with iOS and Android.",
        category: "Electronics",
        price: 12000,
        discountedPrice: 9999,
        discountEndDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        images: ["https://via.placeholder.com/400x400?text=SmartWatch"],
        previewVideo: "https://via.placeholder.com/400x400?text=Video",
        seller: seller2._id,
        stock: 30,
      },
      {
        title: "Leather Wallet",
        description:
          "Genuine leather wallet with multiple card slots and RFID protection.",
        category: "Accessories",
        price: 1500,
        images: ["https://via.placeholder.com/400x400?text=Wallet"],
        seller: seller2._id,
        stock: 75,
      },
      {
        title: "Yoga Mat Premium",
        description:
          "Non-slip eco-friendly yoga mat with carrying strap. Perfect for home workouts.",
        category: "Sports",
        price: 2000,
        discountedPrice: 1599,
        discountEndDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        images: ["https://via.placeholder.com/400x400?text=YogaMat"],
        seller: seller1._id,
        stock: 40,
      },
      {
        title: "Stainless Steel Water Bottle",
        description:
          "Insulated water bottle keeps drinks cold for 24 hours and hot for 12 hours.",
        category: "Home & Kitchen",
        price: 899,
        images: ["https://via.placeholder.com/400x400?text=Bottle"],
        seller: seller2._id,
        stock: 120,
      },
    ];

    await Product.insertMany(products);

    console.log("Created products");
    console.log("\n=== Seed Data Summary ===");
    console.log("Admin: admin@example.com / admin123");
    console.log("Seller 1: seller1@example.com / seller123");
    console.log("Seller 2: seller2@example.com / seller123");
    console.log("Buyer 1: buyer1@example.com / buyer123");
    console.log("Buyer 2: buyer2@example.com / buyer123");
    console.log(`\nCreated ${products.length} products`);
    console.log("=========================\n");

    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedData();
