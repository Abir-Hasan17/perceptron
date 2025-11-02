import { Router } from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getSellerProducts,
} from "../controllers/product.controller";
import { authenticate, authorize } from "../middleware/auth.middleware";
import { UserRole } from "../models/user.model";
import { upload } from "../middleware/upload.middleware";

const router = Router();

// Public routes
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Seller routes
router.post(
  "/",
  authenticate,
  authorize(UserRole.SELLER),
  upload.fields([
    { name: "images", maxCount: 5 },
    { name: "previewVideo", maxCount: 1 },
  ]),
  createProduct
);

router.put(
  "/:id",
  authenticate,
  authorize(UserRole.SELLER),
  upload.fields([
    { name: "images", maxCount: 5 },
    { name: "previewVideo", maxCount: 1 },
  ]),
  updateProduct
);

router.delete("/:id", authenticate, authorize(UserRole.SELLER), deleteProduct);
router.get(
  "/seller/my-products",
  authenticate,
  authorize(UserRole.SELLER),
  getSellerProducts
);

export default router;
