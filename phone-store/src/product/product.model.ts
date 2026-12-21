import { Schema, model } from "mongoose";
import { ProductInterface } from "./product.interface";
import shortid from "shortid";

const productSchema = new Schema<ProductInterface>(
  {
    vendorId: {
      type: Schema.Types.ObjectId,
      ref: "auth",
      required: true,
    },

    productId: {
      type: String,
      unique: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },

    productDescription: {
      type: String,
      required: true,
      trim: true,
    },

    productCategory: {
      type: String,
      required: true,
      trim: true,
    },

    productBrand: {
      type: String,
      required: true,
      trim: true,
    },

    productImage: {
      type: String,
      required: true,
    },

    productPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    productStock: {
      type: Number,
      required: true,
      min: 0,
    },
    discount: {
      type: Number,
      required: true,
      default: 0,
    },

    productRating: {
      type: Number,
      required: true,
      min: 0,
      max: 5,
    },

    productReviews: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true },
);

productSchema.pre("save", function () {
  this.productId = shortid.generate().toUpperCase();
});

export const productModel = model("product", productSchema);
