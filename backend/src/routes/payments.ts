import crypto from "node:crypto";
import { Router } from "express";
import Razorpay from "razorpay";
import { z } from "zod";
import { config } from "../config.js";
import { requireAuth } from "../middleware/auth.js";

export const paymentRouter = Router();

paymentRouter.post("/order", requireAuth, async (req, res, next) => {
  try {
    const { amount } = z.object({ amount: z.number().int().min(100).max(1000000) }).parse(req.body);
    const credentials = config.requirePaymentCredentials();
    const razorpay = new Razorpay({ key_id: credentials.keyId, key_secret: credentials.keySecret });
    const order = await razorpay.orders.create({ amount, currency: "INR", receipt: `ss_${Date.now()}` });
    res.status(201).json({ orderId: order.id, keyId: credentials.keyId, amount: order.amount, currency: order.currency });
  } catch (error) {
    next(error);
  }
});

paymentRouter.post("/verify", requireAuth, (req, res, next) => {
  try {
    const input = z.object({
      razorpay_order_id: z.string(),
      razorpay_payment_id: z.string(),
      razorpay_signature: z.string()
    }).parse(req.body);
    const { keySecret } = config.requirePaymentCredentials();
    const signature = crypto.createHmac("sha256", keySecret)
      .update(`${input.razorpay_order_id}|${input.razorpay_payment_id}`)
      .digest("hex");
    if (signature !== input.razorpay_signature) {
      res.status(400).json({ verified: false, error: "Invalid payment signature" });
      return;
    }
    res.json({ verified: true });
  } catch (error) {
    next(error);
  }
});
