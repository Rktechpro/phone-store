import { cartModel } from "../cart/cart.model";
import { productModel } from "../product/product.model";
import { OrderDTO } from "./order.dto";
import { OrderStatus } from "./order.enum";
import { orderModel } from "./order.model";

export const createOrder = async (userId: string) => {
  const cart = await cartModel.findOne({ userId });
  if (!cart) throw new Error("Cart not found");

  const products = await productModel.findById(cart.product);
  if (!products) throw new Error("Product not found");

  const qunt = cart.quantity;
  const price = products.productPrice;
  const discount = products.discount;

  const grosetotal = price * qunt - discount;

  if (products.productStock < qunt)
    throw new Error("Insufficient product stock");

  const payload = {
    userId,
    product: products._id,
    price,
    discount,
    quantities: qunt,
    grossTotal: grosetotal,
    status: OrderStatus.PROCESSING,
  };

  const order = await orderModel.create(payload);

  return order;
};

export const GetAllOrders = async () => {
  return await orderModel
    .find()
    .populate("userId", "fullname email")
    .populate("product")
    .sort({ createdAt: -1 })
    .lean();
};

export const GetUserOrders = async (userId: string) => {
  return await orderModel
    .find({ userId })
    .populate("product")
    .sort({ createdAt: -1 })
    .lean();
};

export const UpdateOrderStatus = async (
  orderId: string,
  status: OrderStatus,
) => {
  const order = await orderModel.findOneAndUpdate(
    { orderId },
    { $set: { status } },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!order) {
    throw new Error("Order not found");
  }

  return order;
};

export const DeleteOrder = async (orderId: string) => {
  const order = await orderModel.findOneAndDelete({ orderId });

  if (!order) {
    throw new Error("Order not found");
  }

  return order;
};
