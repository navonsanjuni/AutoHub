import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  username: { type: String, required: true },
  productName: { type: String, required: true },
  quantity: { type: Number, required: true },
  message: { type: String },
  purchaseDate: { type: Date, required: true },
  deliveryTime: { type: String, enum: ["10 AM", "11 AM", "12 PM"], required: true },
  deliveryLocation: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", OrderSchema);
export default Order;