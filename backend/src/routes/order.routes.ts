import { Router } from "express";
import {
  createOrder,
  getBuyerOrders,
  getSellerOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
} from "../controllers/order.controller";
import { authenticate, authorize } from "../middleware/auth.middleware";
import { UserRole } from "../models/user.model";

const router = Router();

// Buyer routes
router.post("/", authenticate, authorize(UserRole.BUYER), createOrder);
router.get(
  "/buyer/my-orders",
  authenticate,
  authorize(UserRole.BUYER),
  getBuyerOrders
);

// Seller routes
router.get(
  "/seller/my-orders",
  authenticate,
  authorize(UserRole.SELLER),
  getSellerOrders
);
router.patch(
  "/:id/status",
  authenticate,
  authorize(UserRole.SELLER),
  updateOrderStatus
);

// Shared routes
router.get("/:id", authenticate, getOrderById);

// Admin routes
router.get("/", authenticate, authorize(UserRole.ADMIN), getAllOrders);

export default router;
