import React from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import "./CarCard.css";

export default function CarCard({ car }) {
  const navigate = useNavigate();
  return (
  <Card className="carCard">
      <CardMedia
        component="img"
        height="140"
        image={car.image || "https://via.placeholder.com/300x140?text=No+Image"}
        alt={car.name}
      />
      <CardContent>
        <Typography variant="h6">{car.name}</Typography>
        <Typography variant="body2" color="text.secondary">{car.brand} - {car.year}</Typography>
        <Typography variant="body1" color="primary">${car.price}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => navigate(`/cars/${car._id}`)}>View Details</Button>
      </CardActions>
    </Card>
  );
}