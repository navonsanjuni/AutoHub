import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  year: { type: Number, required: true },
  transmission: { type: String, required: true },
  body: { type: String, required: true },
  image: { type: String }, 
  createdAt: { type: Date, default: Date.now }
});

const Car = mongoose.model("Car", carSchema);
export default Car;