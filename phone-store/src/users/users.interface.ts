import { Document, Types } from "mongoose"

export interface UserInterface extends Document{
     userId:Types.ObjectId;
     address:string;
     mobileNumber:string;
     pincode:string;
     currentLocation:string;
}