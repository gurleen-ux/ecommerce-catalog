import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  addReview,
  updateStock,
  getCatalogStats
} from "../controllers/productController.js";

const router = express.Router();

// IMPORTANT: Do NOT pass next manually
router.post("/", createProduct);
router.get("/", getProducts);
router.get("/stats/catalog", getCatalogStats);
router.get("/:id", getProductById);
router.post("/:id/review", addReview);
router.put("/:id/stock", updateStock);

export default router;