const mongoose = require("mongoose")

const rentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  startDate: Date,
  endDate: Date,
  rentPrice: Number,
  status: { type: String,  enum: ["Rented", "Confirmed", "Delivered Successfully", "Cancelled"], default: "Rented" },
  address: String,
  phone: String,
  confirmed: { type: Boolean, default: false }
})

module.exports = mongoose.model("Rent", rentSchema)
