import { Response, Router } from "express";
import { AuthRequest } from "../auth/auth.interface";
import { createUserDTO } from "./users.dto";
import * as userService from './users.service'
import { authMiddleware } from "../auth/auth.middleware";
export const usersController = Router();

usersController.post("/create-profile",  authMiddleware, async (req:AuthRequest,res:Response)=>{
    try {
        const user=req.user?.id
        const body=req.body
    
        if(!user)
            return res.status(401).json({message:"Unauthorized User!"})

        const result= createUserDTO.safeParse(body)
            if (!result.success)
            return res.status(400).json({ errors: result.error.issues });
        
        const profile=await  userService.createUserProfile(user,result.data)

        res.status(200).json({message:"create user profile SuccessFull!",profile})
        
    } 
    catch (err) {
        if(err instanceof Error)
             res.status(500).json({ message: err.message });
    }
})

usersController.get("/",  authMiddleware, async (req:AuthRequest,res:Response)=>{
    try {
        const user=req.user?.id

    
        if(!user)
            return res.status(401).json({message:"Unauthorized User!"})
        
        const profile=await  userService.getUserProfile(user)

        res.status(200).json({message:"user get successfully",profile})
        
    } 
    catch (err) {
        if(err instanceof Error)
             res.status(500).json({ message: err.message });
    }
})
usersController.put("/update-profile",  authMiddleware, async (req:AuthRequest,res:Response)=>{
    try {
        const user=req.user?.id
        const body=req.body

        if(!user)
            return res.status(401).json({message:"Unauthorized User!"})
        
        const profile=await  userService.updateUserProfile(user,body)

        res.status(200).json({message:"user updated successfully",profile})
        
    } 
    catch (err) {
        if(err instanceof Error)
             res.status(500).json({ message: err.message });
    }
})

usersController.delete("/delete-profile",  authMiddleware, async (req:AuthRequest,res:Response)=>{
    try {
        const user=req.user?.id

        if(!user)
            return res.status(401).json({message:"Unauthorized User!"})
        
        const profile=await  userService.deleteUserProfile(user)

        res.status(200).json({message:"user deleted successfully",profile})
        
    } 
    catch (err) {
        if(err instanceof Error)
             res.status(500).json({ message: err.message });
    }
})