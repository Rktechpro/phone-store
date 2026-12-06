import { Request } from "express"
import { Rolebased } from "./auth.enum"

export interface authInterface{
    id:string
    fullname:string
    email:string
    password:string
    role:Rolebased
}

export interface AuthRequest extends Request{
    user?: authInterface
}

export interface cookieOptions {
    httpOnly: boolean;
    maxAge: number;
    domain: string | undefined;
    secure: boolean;
    sameSite: "lax" | "strict" | "none";
}