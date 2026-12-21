import { Response, Router } from "express";
import { authMiddleware } from "../auth/auth.middleware";
import { AuthRequest } from "../auth/auth.interface";
import * as orderService from "./order.service";
import { OrderStatus } from "./order.enum";

export const orderController = Router();

orderController.post(
  "/create-order",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) return res.status(401).json({ message: "unauthorized" });

      const orders = await orderService.createOrder(userId);
      res
        .status(200)
        .json({ message: "Order create Sucessfull", data: orders });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

orderController.get(
  "/",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const orders = await orderService.GetAllOrders();
      res.json(orders);
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

orderController.get(
  "/my-order",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) return res.status(401).json({ message: "unauthorized" });

      const orders = await orderService.GetUserOrders(userId);
      res.status(200).json({ message: "Order Get Sucessfull", data: orders });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

orderController.patch(
  "/status/:orderId",
  async (req: AuthRequest, res: Response) => {
    try {
      const orderId = req.params.orderId;
      const { status } = req.body;

      if (typeof orderId !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid Order ID",
        });
      }

      if (!Object.values(OrderStatus).includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid order status",
        });
      }

      const data = await orderService.UpdateOrderStatus(orderId, status);

      return res.status(200).json({
        message: "Order status updated successfully",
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

orderController.delete(
  "/order-delete/:orderId",
  async (req: AuthRequest, res: Response) => {
    try {
      const orderId = req.params.orderId;

      if (typeof orderId !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid Order ID",
        });
      }

      const data = await orderService.DeleteOrder(orderId);

      return res.status(200).json({
        message: "Order deleted successfully",
        data,
      });
    } catch (error: any) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  },
);
