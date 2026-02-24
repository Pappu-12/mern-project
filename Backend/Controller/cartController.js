const Cart = require("../model/Cart")

exports.getCart = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id }).populate("items.productId")
  res.json(cart || { items: [] })
};


exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, type, size } = req.body;
    const qty = Number(quantity);

    if (!productId || !type) {
      return res.status(400).json({ msg: "ProductId and type are required" });
    }

    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      cart = new Cart({
        userId: req.user.id,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) =>
        item.productId.toString() === productId &&
        item.type === type&&
        item.size === size
    );

    if (existingItem) {
      existingItem.quantity += qty;
    } else {
      cart.items.push({ productId, quantity: qty, type, size });
    }

    await cart.save();
    res.json({ msg: "Added to cart" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Add to cart failed" });
  }
};


exports.clearCart = async (req, res) => {
  await Cart.findOneAndDelete({ userId: req.user.id })
  res.json({ msg: "Cart cleared" })
}
exports.updateQuantity = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (quantity <= 0) {
      return res.status(400).json({ msg: "Quantity must be greater than 0" });
    }

    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({ msg: "Cart not found" });
    }

    const item = cart.items.id(itemId);

    if (!item) {
      return res.status(404).json({ msg: "Item not found" });
    }

    item.quantity = quantity;
    await cart.save();

    res.json({ msg: "Quantity updated", cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Update quantity failed" });
  }
};


exports.removeItem = async (req, res) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) {
      return res.status(404).json({ msg: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.id.toString() !== itemId
    );

    await cart.save();
    res.json({ msg: "Item removed", cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Remove item failed" });
  }
};



