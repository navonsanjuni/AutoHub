import React, { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import "./OrderList.css";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { getAccessTokenSilently } = useAuth0();

  useEffect(() => {
    getAccessTokenSilently().then(token => {
      fetch("/api/orders", {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => {
          if (!res.ok) throw new Error("Failed to fetch orders");
          return res.json();
        })
        .then(data => {
          setOrders(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setOrders([]);
          setLoading(false);
        });
    });
  }, [getAccessTokenSilently]);

  if (loading) return <div>Loading orders...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="order-list-container">
      <h3>Your Orders</h3>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Date</th>
            <th>Time</th>
            <th>Location</th>
            <th>Message</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o._id}>
              <td>{o.productName}</td>
              <td>{o.quantity}</td>
              <td>{new Date(o.purchaseDate).toLocaleDateString()}</td>
              <td>{o.deliveryTime}</td>
              <td>{o.deliveryLocation}</td>
              <td>{o.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}