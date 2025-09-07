import { Router } from "express";
import Car from "../models/Car.js";
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = Router();

router.get("/", async (req, res) => {
  const { transmission, body, minYear, maxYear, minPrice, maxPrice } = req.query;
  const q = {};
  if (transmission) q.transmission = transmission;
  if (body) q.body = body;
  if (minYear || maxYear) q.year = { ...(minYear ? { $gte: Number(minYear) } : {}), ...(maxYear ? { $lte: Number(maxYear) } : {}) };
  if (minPrice || maxPrice) q.price = { ...(minPrice ? { $gte: Number(minPrice) } : {}), ...(maxPrice ? { $lte: Number(maxPrice) } : {}) };

  const cars = await Car.find(q).sort({ createdAt: -1 });
  res.json(cars);
});

router.get("/:id", async (req, res) => {
  const car = await Car.findById(req.params.id);
  if (!car) return res.status(404).json({ error: "Car not found" });
  res.json(car);
});

router.post("/", authenticateToken, requireRole('admin'), async (req, res) => {
  try {
    const car = new Car(req.body);
    await car.save();
    res.status(201).json(car);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', authenticateToken, requireRole('admin'), async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ error: 'Car not found' });
    res.json({ message: 'Car deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;