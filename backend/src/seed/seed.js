import mongoose from "mongoose";
import { config } from "../config.js";
import { Car } from "../models/Car.js";
import fs from "fs";

(async () => {
  await mongoose.connect(config.mongoUri);
  const data = JSON.parse(
    fs.readFileSync(new URL("./cars.json", import.meta.url))
  );
  await Car.deleteMany({});
  await Car.insertMany(data);
  console.log("Seeded cars:", data.length);
  await mongoose.disconnect();
})();
