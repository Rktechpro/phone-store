import {z} from 'zod'
import { Rolebased } from './auth.enum'

export const authSignup=z.object({
      fullname: z
        .string()
        .min(3, "Full name must be at least 3 characters")
        .max(50, "Full name must not exceed 50 characters")
        .trim(),

    email: z
        .email("Invalid email address")
        .trim()
        .toLowerCase(),

    password: z
        .string()
        .min(6, "Password must be at least 6 characters")
        .max(50, "Password must not exceed 50 characters"),

    role: z.enum([Rolebased.ADMIN,Rolebased.CUSTOMER,Rolebased.VANDER])

}).strict()

export const authLogin=z.object({
     email: z
        .email("Invalid email address")
        .trim()
        .toLowerCase(),

    password: z
        .string()
        .min(6, "Password must be at least 6 characters")
        .max(50, "Password must not exceed 50 characters"),

    role: z.enum([Rolebased.ADMIN,Rolebased.CUSTOMER,Rolebased.VANDER])
}).strict()

export type authSingupDto=z.infer<typeof authSignup>
export type authLoginDto=z.infer<typeof authLogin>