import { z } from "zod";

export const VendorDTOFile = z
  .object({
    vandorName: z
      .string()
      .min(3, "Vendor name must be at least 3 characters")
      .max(50)
      .trim(),

    vandorMobileNumber: z
      .string()
      .regex(/^[6-9]\d{9}$/, "Invalid mobile number"),

    vandorAddress: z
      .string()
      .min(5, "Vendor address must be at least 5 characters")
      .trim(),
  })
  .strict();

export type VendorDTO = z.infer<typeof VendorDTOFile>;
