import express from "express";
import Order from "../models/Order.js";
import { authenticateToken } from "../middleware/auth.js";
import { syncUser } from "../middleware/syncUser.js";
import { validateOrder } from "../utils/validate.js";

const router = express.Router();

router.post("/", authenticateToken, syncUser, async (req, res) => {
  try {
    const { productName, quantity, message, purchaseDate, deliveryTime, deliveryLocation } = req.body;
    const error = validateOrder({ productName, quantity, purchaseDate, deliveryTime, deliveryLocation });
    if (error) return res.status(400).json({ error });

    const date = new Date(purchaseDate);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (date < today) return res.status(400).json({ error: "Purchase date must be today or later." });
    if (date.getDay() === 0) return res.status(400).json({ error: "Sunday is not allowed." });

    const order = new Order({
      user: req.dbUser._id,
      username: req.dbUser.username,
      productName,
      quantity,
      message,
      purchaseDate: date,
      deliveryTime,
      deliveryLocation
    });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", authenticateToken, syncUser, async (req, res) => {
  const orders = await Order.find({ user: req.dbUser._id }).sort({ purchaseDate: -1 });
  res.json(orders);
});

export default router;