import { z } from "zod";
import { OrderStatus } from "./order.enum";

export const OrderSchema = z.object({
  orderId: z.string().min(1, "Order ID is required"),
  price: z.number().min(0, "Price must be positive"),
  discount: z.number().min(0, "Discount must be positive"),
  quantities: z.number().int().min(1, "Quantity must be at least 1"),
  grossTotal: z.number().min(0, "Gross total must be positive"),
  status: z.enum(OrderStatus).default(OrderStatus.PROCESSING),
});

export type OrderDTO = z.infer<typeof OrderSchema>;
