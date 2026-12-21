import { Types } from "mongoose";
export interface CartItemInterface {
  userId: Types.ObjectId;
  product: Types.ObjectId;
  quantity: number;
}
