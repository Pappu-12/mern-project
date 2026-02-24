const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  size:
  {
    type:[String] ,
    default:[]
  },
  price: Number,
  rentPrice: Number,
  stock: Number,
  image: {
    type: String, // Cloudinary URL
    required: true,
  }
});

module.exports = mongoose.model("Product", productSchema)
