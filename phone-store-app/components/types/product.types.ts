export interface Product {
  _id?: string;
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

export type ProductFormData = Omit<Product, "_id" | "productImage"> & {
  productImage: File | null;
};
