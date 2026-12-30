import { ProductDTO } from "./product.dto";
import { productModel } from "./product.model";

export const CreateProduct = async (
  userId: string,
  data: ProductDTO,
  filename: string,
) => {
  const payload = {
    vendorId: userId,
    productName: data.productName,
    productDescription: data.productDescription,
    productCategory: data.productCategory,
    productBrand: data.productBrand,
    productImage: `/uploads/${filename}`,
    discount: data.discount,
    productPrice: data.productPrice,
    productStock: data.productStock,
    productRating: data.productRating,
    productReviews: data.productReviews,
  };

  const newProduct = await productModel.create(payload);

  return newProduct;
};

export const GetAllProducts = async () => {
  const products = await productModel.find().sort({
    createdAt: -1,
  });

  return products;
};

export const updateProduct = async (
  productId: string,
  userId: string,
  data: ProductDTO,
  filename: string,
) => {
  const product = await productModel.findOne({
    _id: productId,
    vendorId: userId,
  });
  if (!product) {
    throw new Error("Product not found for this user");
  }

  const payload = {
    productName: data.productName,
    productDescription: data.productDescription,
    productCategory: data.productCategory,
    productBrand: data.productBrand,
    productImage: `/uploads/${filename}`,
    productPrice: data.productPrice,
    discount: data.discount,
    productStock: data.productStock,
    productRating: data.productRating,
    productReviews: data.productReviews,
  };

  const updatedProduct = await productModel.findOneAndUpdate(
    { vendorId: userId },
    { $set: payload },
    { returnDocument: "after", runValidators: true },
  );
  return updatedProduct;
};

export const deleteProduct = async (userId: string, productId: string) => {
  const deletedProduct = await productModel.findOneAndDelete({
    productId: productId,
    vendorId: userId,
  });

  if (!deletedProduct) {
    throw new Error("Product not found for this user");
  }

  return deletedProduct;
};

export const imageUpdate = async (
  userId: string,
  productId: string,
  filename: string,
) => {
  const updatedProduct = await productModel.findOneAndUpdate(
    {
      _id: productId,
      vendorId: userId,
    },
    {
      $set: {
        productImage: `/uploads/${filename}`,
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!updatedProduct) {
    throw new Error("Product not found");
  }

  return updatedProduct;
};
