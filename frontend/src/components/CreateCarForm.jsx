import React, { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import "./CreateCarForm.css";

const initialState = {
  name: "",
  brand: "",
  price: "",
  year: "",
  transmission: "",
  body: "",
  image: ""
};

const CreateCarForm = ({ onCreated }) => {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user, getAccessTokenSilently } = useAuth0();

  const isAdmin = user?.['https://dev-cqspxi77o88ut6a8.us.auth0.com/roles']?.includes('admin');
  if (!isAdmin) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const token = await getAccessTokenSilently();
      const res = await fetch("/api/cars", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ ...form, price: Number(form.price), year: Number(form.year) })
      });
      if (!res.ok) throw new Error((await res.json()).error || "Failed to create car");
      setForm(initialState);
      if (onCreated) onCreated();
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <form className="create-car-form" onSubmit={handleSubmit}>
      <h3>Create New Car</h3>
      <input type="text" name="name" placeholder="Car Name" value={form.name} onChange={handleChange} required />
      <input type="text" name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} required />
      <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
      <input type="number" name="year" placeholder="Year" value={form.year} onChange={handleChange} required />
      <input type="text" name="transmission" placeholder="Transmission" value={form.transmission} onChange={handleChange} required />
      <input type="text" name="body" placeholder="Body Type" value={form.body} onChange={handleChange} required />
      <input type="text" name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
      <div className="form-actions">
        <button type="submit" disabled={loading}>{loading ? "Adding..." : "Add Car"}</button>
      </div>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default CreateCarForm;