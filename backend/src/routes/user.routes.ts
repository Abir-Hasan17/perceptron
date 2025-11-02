import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  updateUserStatus,
  updateProfile,
} from "../controllers/user.controller";
import { authenticate, authorize } from "../middleware/auth.middleware";
import { UserRole } from "../models/user.model";

const router = Router();

// Admin routes
router.get("/", authenticate, authorize(UserRole.ADMIN), getAllUsers);
router.get("/:id", authenticate, getUserById);
router.patch(
  "/:id/status",
  authenticate,
  authorize(UserRole.ADMIN),
  updateUserStatus
);

// User profile routes
router.patch("/profile/me", authenticate, updateProfile);

export default router;
