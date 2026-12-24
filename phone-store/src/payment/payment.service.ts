import dotenv from "dotenv";
dotenv.config();
import crypto from "crypto";
import Razorpay from "razorpay";

import { PaymentStatus } from "./payment.enum";
import fs from "fs";
import path from "path";
import { authModel } from "../auth/auth.model";
import { orderModel } from "../order/order.model";
import { paymentModel } from "./payment.model";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export const createPaymentOrder = async (userId: string, orderId: string) => {
  const user = await authModel.findOne({ userId });

  if (!user) throw new Error("Customer profile not found");

  const orders = await orderModel.findOne({
    _id: orderId,
    userId: userId,
  });

  if (!orders) throw new Error("Order not found");

  if (orders.status !== "ACCEPTED")
    throw new Error("Payment is allowed only for accepted Order");

  const existingPayment = await paymentModel.findOne({ orderId: orders._id });

  if (existingPayment?.status === PaymentStatus.PAID)
    throw new Error("Booking is already paid");

  const amount = Math.round(orders.grossTotal * 100);

  const order = await razorpay.orders.create({
    amount,
    currency: process.env.CURRENCY!,
    receipt: `rec_${orders._id}`,
  });

  await paymentModel.findOneAndUpdate(
    { orderId: orders._id },
    {
      $set: {
        orderId: orders._id,
        userId: user._id,
        amount: orders.grossTotal,
        currency: process.env.CURRENCY!,
        razorpayOrderId: order.id,
        status: PaymentStatus.PENDING,
      },
    },

    {
      upsert: true,
      new: true,
      runValidators: true,
    },
  );

  return {
    orderId: orders._id,
    razorpayOrderId: order.id,
    amount,
    currency: process.env.CURRENCY!,
    keyId: process.env.RAZORPAY_KEY_ID,
  };
};

export const razorpayWebhook = async (data: string, signature: any) => {
  console.log("🔥 Razorpay webhook service called");

  // 1. Verify Razorpay webhook signature
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET!)
    .update(data, "utf8")
    .digest("hex");

  if (signature !== expectedSignature) throw new Error("Invalid request");

  console.log("✅ Webhook signature verified");

  // 2. Parse and save verified payload
  const body = JSON.parse(data);

  const filePath = path.resolve(process.cwd(), "payment.json");

  fs.writeFileSync(filePath, JSON.stringify(body, null, 2), "utf8");

  // 4. Update database status
  const paymentEntity = body.payload?.payment?.entity;
  const orderId = paymentEntity?.order_id;

  if (body.event === "payment.captured") {
    if (
      !orderId ||
      !paymentEntity?.id ||
      paymentEntity.status !== "captured" ||
      paymentEntity.captured !== true
    ) {
      throw new Error("Payment is not confirmed as captured");
    }

    const payment = await paymentModel.findOneAndUpdate(
      { razorpayOrderId: orderId },
      {
        $set: {
          status: PaymentStatus.PAID,
          razorpayPaymentId: paymentEntity.id,
        },
      },
    );

    if (!payment)
      throw new Error(`Payment record not found for order: ${orderId}`);

    console.log("✅ Payment updated:", {
      id: payment._id,
      orderId: payment.razorpayOrderId,
      paymentId: payment.razorpayPaymentId,
      status: payment.status,
    });
  } else if (body.event === "payment.failed") {
    if (!orderId || !paymentEntity?.id)
      throw new Error("Failed payment details missing");

    const payment = await paymentModel.findOneAndUpdate(
      {
        razorpayOrderId: orderId,
        status: { $ne: PaymentStatus.PAID },
      },
      {
        $set: {
          status: PaymentStatus.FAILED,
          razorpayPaymentId: paymentEntity.id,
        },
      },
    );

    console.log("Failed payment update:", {
      orderId,
      paymentId: paymentEntity.id,
      status: payment?.status ?? "No eligible record found",
    });
  } else if (body.event === "payment.authorized") {
    console.log("⏳ Payment authorized; waiting for capture");
  } else {
    console.log("No status update for event:", body.event);
  }

  return body;
};
