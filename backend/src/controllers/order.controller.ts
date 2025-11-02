import { Response } from "express";
import { Order, OrderStatus } from "../models/order.model";
import { Product } from "../models/product.model";
import { AuthRequest } from "../middleware/auth.middleware";
import { orderSchema, updateOrderStatusSchema } from "../validators";

export const createOrder = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const validatedData = orderSchema.parse(req.body);

    // Fetch all products and verify stock
    const productIds = validatedData.items.map((item) => item.product);
    const products = await Product.find({ _id: { $in: productIds } }).populate(
      "seller"
    );

    if (products.length !== validatedData.items.length) {
      res.status(400).json({ message: "Some products not found" });
      return;
    }

    // Calculate total and prepare order items
    let totalAmount = 0;
    const orderItems = validatedData.items.map((item) => {
      const product = products.find((p) => String(p._id) === item.product);

      if (!product) {
        throw new Error(`Product ${item.product} not found`);
      }

      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.title}`);
      }

      const price = item.price || product.discountedPrice || product.price;
      totalAmount += price * item.quantity;

      return {
        product: product._id,
        title: item.title || product.title,
        price,
        quantity: item.quantity,
        image: item.image || product.images[0] || "",
      };
    });

    // Use seller from request or get from first product
    const sellerId = validatedData.seller || products[0].seller._id;

    const order = await Order.create({
      buyer: req.user._id,
      seller: sellerId,
      items: orderItems,
      totalAmount: validatedData.totalAmount || totalAmount,
      shippingAddress: validatedData.shippingAddress,
      paymentMethod: validatedData.paymentMethod,
      status: OrderStatus.PENDING_APPROVAL,
    });

    // Update product stock
    for (const item of validatedData.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    await order.populate("buyer", "name email phone");
    await order.populate("seller", "name email phone");

    res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error: any) {
    if (error.name === "ZodError") {
      res
        .status(400)
        .json({ message: "Validation error", errors: error.errors });
      return;
    }
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getBuyerOrders = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const orders = await Order.find({ buyer: req.user._id })
      .populate("seller", "name email phone")
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getSellerOrders = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { status } = req.query;
    const query: any = { seller: req.user._id };

    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate("buyer", "name email phone")
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getOrderById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("buyer", "name email phone")
      .populate("seller", "name email phone")
      .populate("items.product");

    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }

    // Check authorization
    const userId = req.user._id.toString();
    const isBuyer = order.buyer._id.toString() === userId;
    const isSeller = order.seller._id.toString() === userId;
    const isAdmin = req.user.role === "admin";

    if (!isBuyer && !isSeller && !isAdmin) {
      res.status(403).json({ message: "Not authorized to view this order" });
      return;
    }

    res.json({ order });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const updateOrderStatus = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const validatedData = updateOrderStatusSchema.parse(req.body);
    const order = await Order.findById(req.params.id);

    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }

    // Check if user is the seller
    if (order.seller.toString() !== req.user._id.toString()) {
      res.status(403).json({ message: "Not authorized to update this order" });
      return;
    }

    // Validate status transition
    const validTransitions: { [key: string]: OrderStatus[] } = {
      [OrderStatus.PENDING_APPROVAL]: [
        OrderStatus.PROCESSING,
        OrderStatus.REJECTED,
      ],
      [OrderStatus.PROCESSING]: [
        OrderStatus.OUT_FOR_DELIVERY,
        OrderStatus.CANCELLED,
      ],
      [OrderStatus.OUT_FOR_DELIVERY]: [
        OrderStatus.COMPLETED,
        OrderStatus.CANCELLED,
      ],
    };

    const allowedStatuses = validTransitions[order.status];
    if (
      !allowedStatuses ||
      !allowedStatuses.includes(validatedData.status as OrderStatus)
    ) {
      res.status(400).json({
        message: `Cannot change status from ${order.status} to ${validatedData.status}`,
      });
      return;
    }

    // Update order status and add to history
    order.status = validatedData.status as OrderStatus;
    order.statusHistory.push({
      status: validatedData.status as OrderStatus,
      timestamp: new Date(),
      note: validatedData.note,
    });

    await order.save();
    await order.populate("buyer", "name email phone");
    await order.populate("seller", "name email phone");

    res.json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error: any) {
    if (error.name === "ZodError") {
      res
        .status(400)
        .json({ message: "Validation error", errors: error.errors });
      return;
    }
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getAllOrders = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { status, seller, buyer } = req.query;
    const query: any = {};

    if (status) query.status = status;
    if (seller) query.seller = seller;
    if (buyer) query.buyer = buyer;

    const orders = await Order.find(query)
      .populate("buyer", "name email phone")
      .populate("seller", "name email phone")
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};
