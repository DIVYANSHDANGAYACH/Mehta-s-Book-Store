import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  addToCart,
  clearCart,
  getCart,
  removeCartItem,
  syncCart,
  updateCartItem
} from "../controllers/cartController.js";

const router = Router();

router.use(authMiddleware);
router.get("/", getCart);
router.put("/", syncCart);
router.post("/add", addToCart);
router.patch("/item/:bookId", updateCartItem);
router.delete("/item/:bookId", removeCartItem);
router.delete("/", clearCart);

export default router;

