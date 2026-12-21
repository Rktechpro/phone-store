import { Types } from "mongoose";
export interface OrderInterface {
  userId: Types.ObjectId;
  product: Types.ObjectId;
  orderId: string;
  price: number;
  discount: number;
  quantities: number;
  grossTotal: number;
  status: string;
}
