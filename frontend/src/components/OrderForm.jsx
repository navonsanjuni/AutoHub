import React, { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import "./OrderForm.css";

const deliveryTimes = ["10 AM", "11 AM", "12 PM"];
const districts = ["Colombo", "Gampaha", "Kalutara", "Kandy", "Galle", "Matara", "Jaffna", "Trincomalee", "Batticaloa", "Anuradhapura", "Polonnaruwa", "Kurunegala", "Puttalam", "Hambantota", "Ratnapura", "Kegalle", "Nuwara Eliya", "Badulla", "Monaragala", "Matale", "Vavuniya", "Mannar", "Kilinochchi", "Mullaitivu", "Ampara"];
const products = ["Toyota Prius", "Honda Civic", "Nissan Leaf", "BMW i3"];

function isSunday(dateStr) {
  const date = new Date(dateStr);
  return date.getDay() === 0;
}

export default function OrderForm({ onOrderPlaced }) {
  const [form, setForm] = useState({
    productName: "",
    quantity: 1,
    message: "",
    purchaseDate: "",
    deliveryTime: deliveryTimes[0],
    deliveryLocation: districts[0]
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { user, getAccessTokenSilently } = useAuth0();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError("");
    // Prevent Sundays
    if (isSunday(form.purchaseDate)) {
      setError("Purchase date cannot be a Sunday.");
      setLoading(false);
      return;
    }
    try {
      const token = await getAccessTokenSilently();
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to place order");
      setForm({
        productName: "",
        quantity: 1,
        message: "",
        purchaseDate: "",
        deliveryTime: deliveryTimes[0],
        deliveryLocation: districts[0]
      });
      if (onOrderPlaced) onOrderPlaced();
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <h3>Purchase Product</h3>
      {user && (
        <div className="user-profile-info">
          <div><strong>Username:</strong> {user.nickname || user.name || user.email}</div>
          <div><strong>Name:</strong> {user.name || "N/A"}</div>
          <div><strong>Email:</strong> {user.email || "N/A"}</div>
          <div><strong>Contact Number:</strong> {user.phone_number || "N/A"}</div>
          <div><strong>Country:</strong> {user.country || "N/A"}</div>
        </div>
      )}
      <label>Product Name:</label>
      <select name="productName" value={form.productName} onChange={handleChange} required>
        <option value="">Select product</option>
        {products.map(p => <option key={p} value={p}>{p}</option>)}
      </select>
      <label>Quantity:</label>
      <input type="number" name="quantity" min="1" value={form.quantity} onChange={handleChange} required />
      <label>Message:</label>
      <input type="text" name="message" value={form.message} onChange={handleChange} />
      <label>Purchase Date:</label>
      <input type="date" name="purchaseDate" min={today} value={form.purchaseDate} onChange={handleChange} required />
      <label>Delivery Time:</label>
      <select name="deliveryTime" value={form.deliveryTime} onChange={handleChange} required>
        {deliveryTimes.map(t => <option key={t} value={t}>{t}</option>)}
      </select>
      <label>Delivery Location:</label>
      <select name="deliveryLocation" value={form.deliveryLocation} onChange={handleChange} required>
        {districts.map(d => <option key={d} value={d}>{d}</option>)}
      </select>
      <button type="submit" disabled={loading}>{loading ? "Placing..." : "Place Order"}</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}