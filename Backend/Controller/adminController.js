const User = require("../model/User");
const Product = require("../model/Product");
const Order = require("../model/order");
const Rent = require("../model/Rent");

exports.getDashboardStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const products = await Product.countDocuments();
    const orders = await Order.countDocuments();
    const rents = await Rent.countDocuments();

    res.json({ users, products, orders, rents });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
