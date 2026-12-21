import { z } from "zod";

export const AddToCartSchema = z.object({
  product: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid product ID"),
  quantity: z.coerce.number().int().min(1).default(1),
});

export const UpdateCartSchema = z.object({
  product: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid product ID"),
  quantity: z.coerce.number().int().min(1),
});

export type AddToCartDTO = z.infer<typeof AddToCartSchema>;
export type UpdateCartDTO = z.infer<typeof UpdateCartSchema>;
