import { Response, Router } from "express";
import { authMiddleware } from "../auth/auth.middleware";
import { AuthRequest } from "../auth/auth.interface";
import { productSchemaZod } from "./product.dto";
import * as productService from "./product.service";
import { upload } from "../lib/upload";

export const productController = Router();

productController.post(
  "/create-product",
  authMiddleware,
  upload.single("productImage"),
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const body = req.body;
      const filename = req.file?.filename;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!filename) {
        return res.status(400).json({
          message: "Product image is required",
        });
      }

      const result = productSchemaZod.safeParse(body);
      if (!result.success)
        return res.status(401).json({ message: result.error.issues });
      const product = await productService.CreateProduct(
        userId,
        result.data,
        filename,
      );
      res
        .status(200)
        .json({ message: "Create Product SuccessFull", data: product });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

productController.get(
  "/",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const product = await productService.getAllProducts(userId);
      res
        .status(200)
        .json({ message: "Product Get SuccessFull", data: product });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

productController.put(
  "/update-product",
  authMiddleware,
  upload.single("productImage"),
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const body = req.body;
      const filename = req.file?.filename;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!filename) {
        return res.status(400).json({
          message: "Product image is required",
        });
      }

      const result = productSchemaZod.safeParse(body);
      if (!result.success)
        return res.status(401).json({ message: result.error.issues });
      const product = await productService.updateProduct(
        userId,
        result.data,
        filename,
      );
      res
        .status(200)
        .json({ message: "Product Update SuccessFull", data: product });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

productController.delete(
  "/delete-product/:id",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const { id } = req.params;

      if (!userId) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }

      if (typeof id !== "string") {
        return res.status(400).json({
          message: "Invalid product ID",
        });
      }

      const deletedProduct = await productService.deleteProduct(userId, id);

      return res.status(200).json({
        message: "Product deleted successfully",
        data: deletedProduct,
      });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

productController.patch(
  "/image-update/:id",
  authMiddleware,
  upload.single("productImage"),
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const productId = req.params.id;
      const filename = req.file?.filename;

      if (!userId) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }

      if (typeof productId !== "string") {
        return res.status(400).json({
          message: "Invalid product ID",
        });
      }

      if (!filename) {
        return res.status(400).json({
          message: "Product image is required",
        });
      }

      await productService.imageUpdate(userId, productId, filename);
      return res.status(200).json({
        message: "Product update successfully",
      });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);
