import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { config } from "./config.js";
import carsRouter from "./routes/cars.js";
import authRoutes from './routes/auth.js';
import ordersRouter from './routes/orders.js';
import { authenticateToken } from "./middleware/auth.js";
import { syncUser } from "./middleware/syncUser.js";
import security from "./middleware/security.js";

const app = express();
app.use(express.json());
app.use(cors({ origin: config.corsOrigin }));
security(app);

app.use("/api/cars", carsRouter);
app.use("/api/auth", authRoutes);
app.use("/api/orders", ordersRouter);

mongoose.connect(config.mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(config.port, () => {
      console.log(`Server running on port ${config.port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });