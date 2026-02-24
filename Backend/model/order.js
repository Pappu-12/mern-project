
const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: Number,
      price: Number,
      size: String,
    }
  ],

  totalAmount: Number,

  deliveryAddress: {
    name: String,
    phone: String,
    address: String,
  },

  deliveryDate: Date,

  status: { type: String,  enum: ["Pending", "Confirmed", "Delivered Successfully", "Cancelled"], default: "Pending" },

  createdAt: { type: Date, default: Date.now },

  paymentMethod: {
  type: String,
  enum: ["COD", "UPI"],
  default: "COD",
},
paymentStatus: {
  type: String,
  default: "Pending",
},
upiReference: {
  type: String,
},



  
})

module.exports = mongoose.model("Order", orderSchema)
