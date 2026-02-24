

const Order = require("../model/order");

exports.createOrder = async (req, res) => {
  try {
    const { items, deliveryAddress,deliveryDate} = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ msg: "Order items required" });
    }

    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      userId: req.user.id,
      items,
      totalAmount,
      deliveryAddress,
      deliveryDate:deliveryDate || new Date(Date.now() + 5 * 86400000),
      status: "Pending"
    });

    res.status(201).json({
      msg: "Order Successful",
      orderId: order._id
  });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .populate("items.productId")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
exports.markOrderDelivered = async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ msg: "Order not found" });

    order.status = "Delivered Successfully";
    await order.save();

    res.json({ msg: "Order delivered", order });
}
exports.trackOrder = async (req, res) => {
    const order = await Order.findById(req.params.id).populate("items.productId");
    if (!order) return res.status(404).json({ msg: "Order not found" });

    res.json({
      type: "BUY",
      id: order._id,
      status: order.status,
      deliveryDate: order.deliveryDate,
      items: order.items
    });
  } 


exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Failed to update status" });
  }
};

exports.getAllOrdersAdmin = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .populate("items.productId", "name price");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};



