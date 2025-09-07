import express from 'express';
import Cart from '../models/Cart.js';
import Car from '../models/Car.js';
import { authenticateToken } from '../middleware/auth.js';
const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate('items.car');
  res.json(cart || { items: [] });
});

router.post('/add', authenticateToken, async (req, res) => {
  const { carId, quantity } = req.body;
  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) cart = new Cart({ user: req.user.id, items: [] });
  const idx = cart.items.findIndex(i => i.car.toString() === carId);
  if (idx > -1) {
    cart.items[idx].quantity += quantity || 1;
  } else {
    cart.items.push({ car: carId, quantity: quantity || 1 });
  }
  await cart.save();
  res.json(cart);
});

router.post('/update', authenticateToken, async (req, res) => {
  const { carId, quantity } = req.body;
  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) return res.status(404).json({ error: 'Cart not found' });
  const idx = cart.items.findIndex(i => i.car.toString() === carId);
  if (idx > -1) {
    cart.items[idx].quantity = quantity;
    await cart.save();
    res.json(cart);
  } else {
    res.status(404).json({ error: 'Item not found in cart' });
  }
});

router.post('/remove', authenticateToken, async (req, res) => {
  const { carId } = req.body;
  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) return res.status(404).json({ error: 'Cart not found' });
  cart.items = cart.items.filter(i => i.car.toString() !== carId);
  await cart.save();
  res.json(cart);
});

router.post('/checkout', authenticateToken, async (req, res) => {

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) return res.status(404).json({ error: 'Cart not found' });
  cart.items = [];
  await cart.save();
  res.json({ message: 'Order placed', orderId: 'demo123' });
});

export default router;
