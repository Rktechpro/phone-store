import { Schema, model } from "mongoose";
import { VendorProfile } from "./vendor.interface";

const vendorSchema = new Schema<VendorProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "auth",
      required: true,
    },

    vandorName: {
      type: String,
      required: true,
      trim: true,
    },

    vandorAddress: {
      type: String,
      required: true,
      trim: true,
    },

    vandorMobileNumber: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true },
);

export const vendorModel = model("vendor", vendorSchema);
