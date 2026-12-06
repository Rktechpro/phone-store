import { Document, Types } from "mongoose";

export interface VendorProfile extends Document{
    userId:Types.ObjectId
    vandorName:string
    vandorMobileNumber:string,
    vandorAddress:string
}