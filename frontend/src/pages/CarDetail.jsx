import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/client";
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

export default function CarDetail() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    api.get(`/cars/${id}`).then(res => setCar(res.data));
  }, [id]);

  if (!car) return <div>Loading...</div>;

  const handleAddToCart = () => {
    dispatch(addToCart({ car, quantity: 1 }));
    navigate('/cart');
  };

  return (
    <div>
      <img src={car.image} alt={car.name} style={{ width: 300 }} />
      <h2>{car.name}</h2>
      <p>Brand: {car.brand}</p>
      <p>Year: {car.year}</p>
      <p>Transmission: {car.transmission}</p>
      <p>Body: {car.body}</p>
      <p>Price: ${car.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
      <button onClick={() => navigate("/checkout", { state: { car } })}>Checkout</button>
    </div>
  );
}