import { Router, Request, Response } from "express";
import { AddToCartSchema, UpdateCartSchema } from "./cart.dto";
import * as cartService from "./cart.service";
import { authMiddleware } from "../auth/auth.middleware";
import { AuthRequest } from "../auth/auth.interface";

export const cartController = Router();

// Add to Cart
cartController.post(
  "/add",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) return res.status(401).json({ message: "unauthraized" });

      const validation = AddToCartSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validation.error.issues,
        });
      }

      const data = await cartService.AddToCart(userId, validation.data);

      return res.status(201).json({
        success: true,
        message: "Product added to cart successfully",
        data,
      });
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
  },
);

// Get Cart
cartController.get(
  "/",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) return res.status(401).json({ message: "unauthraized" });
      const data = await cartService.GetCart(userId);

      return res.status(200).json({
        success: true,
        message: "Cart fetched successfully",
        data,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
);

// Update Cart
cartController.put(
  "/update",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) return res.status(401).json({ message: "unauthraized" });
      const validation = UpdateCartSchema.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validation.error.issues,
        });
      }

      const data = await cartService.UpdateCart(userId, validation.data);

      return res.status(200).json({
        success: true,
        message: "Cart updated successfully",
        data,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
);

// Remove Product
cartController.delete(
  "/remove/:productId",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const productId = req.params.productId;

      if (!userId) return res.status(401).json({ message: "unauthraized" });

      if (typeof productId !== "string") {
        return res.status(400).json({
          message: "Invalid product ID",
        });
      }
      const data = await cartService.RemoveFromCart(userId, productId);

      return res.status(200).json({
        success: true,
        message: "Product removed from cart",
        data,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
);
