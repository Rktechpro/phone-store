import { Document, Types } from "mongoose";

export interface ProductInterface extends Document {
  vendorId: Types.ObjectId;
  productId: string;
  productName: string;
  productDescription: string;
  productPrice: number;
  productImage: string;
  discount: number;
  productCategory: string;
  productBrand: string;
  productStock: number;
  productRating: number;
  productReviews: number;
}
