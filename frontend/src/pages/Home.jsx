import React, { useEffect, useState } from "react";
import api from "../api/client";
import Grid from "@mui/material/Grid";
import CarCard from "../components/CarCard";
import CreateCarForm from "../components/CreateCarForm";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import OrderForm from "../components/OrderForm";
import OrderList from "../components/OrderList";

export default function Home() {
  const [cars, setCars] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const fetchCars = async () => {
    const res = await api.get("/cars");
    setCars(res.data);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Car Products
      </Typography>
  {user?.role === 'admin' && <CreateCarForm onCreated={fetchCars} />}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {Array.isArray(cars) && cars.map(car => (
          <Grid item xs={12} sm={6} md={4} key={car._id}>
            <CarCard car={car} />
          </Grid>
        ))}
      </Grid>
      <OrderForm />
      <OrderList />
    </Box>
  );
}