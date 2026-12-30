import { z } from "zod";

export const productSchemaZod = z.object({
  productName: z
    .string()
    .min(2, "Product name must be at least 2 characters")
    .max(100),

  productDescription: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(200),

  productCategory: z.string().min(2),

  productBrand: z.string().min(2),

  discount: z.coerce.number().default(0),

  productPrice: z.coerce.number().min(0),

  productStock: z.coerce.number().min(0),

  productRating: z.coerce.number().min(0).max(5),

  productReviews: z.coerce.number().min(0),
});

export type ProductDTO = z.infer<typeof productSchemaZod>;
