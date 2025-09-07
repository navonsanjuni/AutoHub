import { z } from "zod";

export const purchaseSchema = z.object({
  dateOfPurchase: z.string(),
  deliveryTime: z.enum(["10 AM", "11 AM", "12 PM"]),
  deliveryLocation: z.string().min(2),
  message: z.string().max(500).optional(),
  items: z.array(
    z.object({ carId: z.string(), quantity: z.number().int().min(1) })
  ),
});

export function assertNotSundayOrPast(dateStr) {
  const d = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (isNaN(d.getTime())) throw new Error("Invalid date");
  if (d.getDay() === 0) throw new Error("Sunday not allowed");
  if (d < today) throw new Error("Past date not allowed");
}

export function validateOrder(order) {
  const { productName, quantity, purchaseDate, deliveryTime, deliveryLocation } = order;
  if (!productName) return "Product name is required.";
  if (!quantity || quantity < 1) return "Quantity must be at least 1.";
  if (!purchaseDate) return "Purchase date is required.";
  if (!["10 AM", "11 AM", "12 PM"].includes(deliveryTime)) return "Invalid delivery time.";
  if (!deliveryLocation) return "Delivery location is required.";
  return null;
}
