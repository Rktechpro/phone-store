import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import express, { Request, Response } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { authController } from "./auth/auth.controller";
import { usersController } from "./users/users.controller";
import { vendorController } from "./vendor/vendor.controller";
import { productController } from "./product/product.controller";
import { cartController } from "./cart/cart.controller";
import { orderController } from "./order/order.controller";

const app = express();

const ENV = `${process.env.MONGO_URL}/${process.env.DB}`;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use("/uploads", express.static("uploads"));

app.use("/auth", authController);
app.use("/userProfile", usersController);
app.use("/vendor", vendorController);
app.use("/product", productController);
app.use("/cart", cartController);
app.use("/order", orderController);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Api is Working" });
});

app.listen(process.env.PORT, () => {
  try {
    console.log(`Server is Running on Port ${process.env.PORT}`);
    mongoose.connect(ENV!);
    console.log("Database connected");
  } catch (err) {
    if (err instanceof Error) console.log("Connections Error - ", err.message);
  }
});

process.on("SIGINT", async () => {
  console.log("Shutdown");
  await mongoose.disconnect();
  process.exit(0);
});
