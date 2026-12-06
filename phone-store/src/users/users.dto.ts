import { z } from "zod";

export const createUserDTO = z.object({
  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .trim(),

  mobileNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid mobile number"),

  pincode: z
    .string()
    .regex(/^[1-9][0-9]{5}$/, "Invalid pincode"),

  currentLocation: z
    .string()
    .min(2, "Current location is required")
    .trim(),
});



export type userDtoFiles = z.infer<typeof createUserDTO>;

