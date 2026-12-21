import { Schema, model } from "mongoose";
import { CartItemInterface } from "./cart.interface";

const cartSchema = new Schema<CartItemInterface>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "auth",
      required: true,
      index: true,
    },
    product: {
      type: Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
    },
  },
  { timestamps: true },
);

export const cartModel = model("cart", cartSchema);
