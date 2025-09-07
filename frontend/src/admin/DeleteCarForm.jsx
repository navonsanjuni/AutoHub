import React, { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

const DeleteCarForm = ({ onDeleted }) => {
  const [carId, setCarId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user, getAccessTokenSilently } = useAuth0();

  const isAdmin = user?.['https://dev-cqspxi77o88ut6a8.us.auth0.com/roles']?.includes('admin');
  if (!isAdmin) return null;

  const handleDelete = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const token = await getAccessTokenSilently();
      const res = await fetch(`/api/cars/${carId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error((await res.json()).error || "Failed to delete car");
      setCarId("");
      if (onDeleted) onDeleted();
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleDelete}>
      <h3>Delete Car</h3>
      <input type="text" placeholder="Car ID" value={carId} onChange={e => setCarId(e.target.value)} required />
      <button type="submit" disabled={loading}>{loading ? "Deleting..." : "Delete Car"}</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default DeleteCarForm;