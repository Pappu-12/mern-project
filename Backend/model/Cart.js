const mongoose = require("mongoose")

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User",required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: { type: Number, default: 1 },
       size: { type: String },
      type: { type: String, enum: ["buy", "rent"] }
    }
  ]
});

module.exports = mongoose.model("Cart", cartSchema)
