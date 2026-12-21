import { Schema, model } from "mongoose";
import { OrderInterface } from "./order.interface";
import { OrderStatus } from "./order.enum";
import shortid from "shortid";

const orderSchema = new Schema<OrderInterface>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "auth",
      required: true,
    },
    product: {
      type: Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    orderId: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
      required: true,
    },
    quantities: {
      type: Number,
      required: true,
    },
    grossTotal: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      default: OrderStatus.PROCESSING,
      enum: Object.values(OrderStatus),
    },
  },
  { timestamps: true },
);

orderSchema.pre("save", function () {
  this.orderId = shortid.generate().toUpperCase();
});

export const orderModel = model("order", orderSchema);
