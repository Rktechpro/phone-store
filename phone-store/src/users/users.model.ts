import { Schema, model} from "mongoose";
import { UserInterface } from "./users.interface";

const userSchema = new Schema<UserInterface>({
  userId:{
    type:Schema.Types.ObjectId,
    ref:"auth",
    required:true
  },
  address:{
    type:String,
    required:true,
    trim:true
  },
  mobileNumber:{
    type:String,
    required:true,
    unique:true
  },
   pincode:{
    type:String,
    required:true
   },
   currentLocation:{
    type:String,
    required:true
   }
},
{timestamps:true})

export const userModel = model("user",userSchema)