import { ProductFormData } from "@/components/types/product.types";

export const createProductPayload = (data: ProductFormData) => {
  const payload = new FormData();

  payload.append("productName", data.productName);
  payload.append("productDescription", data.productDescription);
  payload.append("productPrice", String(data.productPrice));
  if (data.productImage instanceof File) {
    payload.append("productImage", data.productImage);
  }
  payload.append("discount", String(data.discount));
  payload.append("productCategory", data.productCategory);
  payload.append("productBrand", data.productBrand);
  payload.append("productStock", String(data.productStock));
  payload.append("productRating", String(data.productRating));
  payload.append("productReviews", String(data.productReviews));

  return payload;
};
