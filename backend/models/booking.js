import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  providerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Provider"
  },
  service: String,
  price: Number,
  status: {
    type: String,
    default: "confirmed"
  }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);