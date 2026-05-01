import mongoose from "mongoose";

const providerSchema = new mongoose.Schema({
  name: String,
  service: String, // Electrician, Plumber, etc.
  rating: Number,
  location: String,
  distance: Number,
  available: Boolean,
  price: Number
}, { timestamps: true });

export default mongoose.model("Provider", providerSchema);