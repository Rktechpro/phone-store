import { Request, Response, Router } from "express";
import { authLogin, authSignup } from "./auth.dto";
import * as authService from './auth.service'

export  const authController=Router()

authController.post("/signup", async(req:Request,res:Response)=>{
      try {
       const body=req.body
       const result= authSignup.safeParse(body) 
       if (!result.success)
            return res.status(400).json({ errors: result.error.issues });
        const user=await authService.authSingup(result.data)
        res.status(200).json(user)
    } 
    catch (err) {
        if(err instanceof Error)
            res.status(500).json({message:err.message})
    }
})

authController.post("/login", async(req:Request,res:Response)=>{
      try {
       const body=req.body
       const result= authLogin.safeParse(body) 
       if (!result.success)
            return res.status(400).json({ errors: result.error.issues });
        const user=await authService.authLogin(result.data)

        res.cookie('accessToken', user.accessToken,{ 
            httpOnly: true,
            secure: process.env.NODE_ENV === "dev" ? false : true,
            sameSite: 'lax' });

        res.cookie('refreshToken', user.refreshToken,{ 
                httpOnly: true, 
                secure: process.env.NODE_ENV === "dev" ? false : true, 
                sameSite: 'lax' });

        res.status(200).json({message:"Login Successfully"})
    } 
    catch (err) {
        if(err instanceof Error)
            res.status(500).json({message:err.message})
    }
})
