import { Response } from "express";
import { Product } from "../models/product.model";
import { AuthRequest } from "../middleware/auth.middleware";
import { productSchema } from "../validators";

export const createProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const validatedData = productSchema.parse({
      ...req.body,
      price: parseFloat(req.body.price),
      discountedPrice: req.body.discountedPrice
        ? parseFloat(req.body.discountedPrice)
        : undefined,
      stock: parseInt(req.body.stock || "0"),
    });

    let images: string[] = [];
    let previewVideo: string | undefined;

    // Handle file uploads (Multer)
    if (req.files) {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };

      if (files.images) {
        images.push(...files.images.map((file) => file.path));
      }

      if (files.previewVideo && files.previewVideo[0]) {
        previewVideo = files.previewVideo[0].path;
      }
    }

    // Handle image URLs from request body
    if (req.body.images && Array.isArray(req.body.images)) {
      images = req.body.images.filter(
        (img: string) => img && img.trim() !== ""
      );
    }

    // Handle preview video URL from request body
    if (req.body.previewVideo && typeof req.body.previewVideo === "string") {
      previewVideo = req.body.previewVideo.trim();
    }

    if (images.length === 0) {
      res
        .status(400)
        .json({ message: "At least one product image is required" });
      return;
    }

    const product = await Product.create({
      ...validatedData,
      images,
      previewVideo,
      seller: req.user._id,
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error: any) {
    if (error.name === "ZodError") {
      res.status(400).json({
        message: `Validation error: ${error.message}`,
        errors: error.errors,
      });
      return;
    }
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getAllProducts = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      category,
      search,
      minPrice,
      maxPrice,
      seller,
      page = "1",
      limit = "12",
    } = req.query;

    const query: any = { isActive: true };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$text = { $search: search as string };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice as string);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice as string);
    }

    if (seller) {
      query.seller = seller;
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate("seller", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Product.countDocuments(query),
    ]);

    res.json({
      products,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getProductById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "seller",
      "name email phone"
    );

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.json({ product });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const updateProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    // Check if user is the seller or has manager role
    if (product.seller.toString() !== req.user._id.toString()) {
      res
        .status(403)
        .json({ message: "Not authorized to update this product" });
      return;
    }

    const updateData: any = { ...req.body };

    if (req.body.price) updateData.price = parseFloat(req.body.price);
    if (req.body.discountedPrice)
      updateData.discountedPrice = parseFloat(req.body.discountedPrice);
    if (req.body.stock !== undefined)
      updateData.stock = parseInt(req.body.stock);

    // Handle file uploads (Multer)
    if (req.files) {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };

      if (files.images) {
        updateData.images = files.images.map((file) => file.path);
      }

      if (files.previewVideo && files.previewVideo[0]) {
        updateData.previewVideo = files.previewVideo[0].path;
      }
    }

    // Handle image URLs from request body
    if (req.body.images && Array.isArray(req.body.images)) {
      updateData.images = req.body.images.filter(
        (img: string) => img && img.trim() !== ""
      );
    }

    // Handle preview video URL from request body
    if (req.body.previewVideo && typeof req.body.previewVideo === "string") {
      updateData.previewVideo = req.body.previewVideo.trim() || undefined;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const deleteProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    // Check if user is the seller or has manager role
    if (product.seller.toString() !== req.user._id.toString()) {
      res
        .status(403)
        .json({ message: "Not authorized to delete this product" });
      return;
    }

    // Soft delete by setting isActive to false
    await Product.findByIdAndUpdate(req.params.id, { isActive: false });

    res.json({ message: "Product deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getSellerProducts = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const products = await Product.find({ seller: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({ products });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};
