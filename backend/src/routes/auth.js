import express from "express";
import User from "../models/User.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.post('/sync', authenticateToken, async (req, res) => {
  const { sub, email, name } = req.auth; 
  let user = await User.findOne({ auth0Id: sub });
  if (!user) {
    user = new User({
      auth0Id: sub,
      email,
      username: name || email,
      role: "user"
    });
    await user.save();
  }
  res.json({ message: "User synced", user });
});

router.post('/register', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    const user = new User({ username, email, password, role });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const match = await user.comparePassword(password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });
    res.json({ message: "Login successful" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;