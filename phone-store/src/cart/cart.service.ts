import { cartModel } from "./cart.model";
import { AddToCartDTO, UpdateCartDTO } from "./cart.dto";
import { productModel } from "../product/product.model";

export const AddToCart = async (userId: string, data: AddToCartDTO) => {
  const product = await productModel.findById(data.product);

  if (!product) {
    throw new Error("Product not found");
  }

  const updated = await cartModel
    .findOneAndUpdate(
      {
        userId,
        product: data.product,
      },
      {
        $inc: { quantity: data.quantity },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    )
    .populate("product");

  if (updated) {
    return updated;
  }

  // Create new cart item
  const cart = await cartModel.create({
    userId,
    product: data.product,
    quantity: data.quantity,
  });

  return await cart.populate("product");
};

// Get Cart
export const GetCart = async (userId: string) => {
  const cart = await cartModel.find({ userId }).populate("product");

  return cart;
};

// Update Cart
export const UpdateCart = async (userId: string, data: UpdateCartDTO) => {
  const cart = await cartModel
    .findOneAndUpdate(
      {
        userId,
        product: data.product,
      },
      {
        $set: { quantity: data.quantity },
      },
      {
        new: true,
        runValidators: true,
      },
    )
    .populate("product");

  if (!cart) {
    throw new Error("Cart item not found");
  }

  return cart;
};

// Remove From Cart
export const RemoveFromCart = async (userId: string, productId: string) => {
  const cart = await cartModel.findOneAndDelete({
    userId,
    product: productId,
  });

  if (!cart) {
    throw new Error("Cart item not found");
  }

  return cart;
};
