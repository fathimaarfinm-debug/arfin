import express from "express";
import {
  getOrders,
  createOrder,
  cancelOrder
} from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Protect all order routes
router.get("/", protect, getOrders);
router.post("/", protect, createOrder);
router.put("/:id/cancel", protect, cancelOrder);

export default router;
