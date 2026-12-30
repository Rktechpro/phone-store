import { Schema, model } from "mongoose";
import { authInterface } from "./auth.interface";

import bcrypt from "bcrypt";
import { Rolebased } from "./auth.enum";

const authSchema = new Schema<authInterface>(
  {
    fullname: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      min: 8,
    },
    role: {
      type: String,
      required: true,
      enum: Rolebased,
    },
  },
  { timestamps: true },
);

authSchema.pre("save", async function () {
  this.password = await bcrypt.hash(this.password, 12);
});

export const authModel = model("auth", authSchema);
