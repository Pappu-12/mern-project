
const Product = require("../model/Product");

exports.chatBot = async (req, res) => {
  try {
    let { message } = req.body;
    message = message.toLowerCase().trim();

    if (["hi", "hello", "hey"].includes(message)) {
      return res.json({
        reply:
          "Hi 👋 Welcome to Zivra Fashion Store!\n\n" +
          "👉 Type:\nmen | women | footwear | accessories",
      });
    }

    const categoryMap = {
      men: "Men-Collections",
      women: "Women-Collections",
      footwear: "Footwear-Collections",
      accessories: "Accessories-Collections",
    };

    if (categoryMap[message]) {
      const products = await Product.find({
        category: categoryMap[message],
      });

      if (!products.length) {
        return res.json({ reply: "No products found 😔" });
      }

      let reply = `🛍 ${message.toUpperCase()} COLLECTIONS\n\n`;
      products.forEach((p) => {
        reply += `• ${p.name}\n`;
      });

      reply += "\n👉 Type product name to view details";
      return res.json({ reply });
    }

    const product = await Product.findOne({
      name: { $regex: message, $options: "i" },
    });

    if (product) {
      return res.json({
        reply:
          `🛒 ${product.name}\n\n` +
          `💵 Buy: ₹${product.price}\n` +
          `💰 Rent: ₹${product.rentPrice}/day\n` +
          `📦 Stock: ${product.stock > 0 ? "✅ In Stock" : "❌ Out of Stock"}\n` +
          `📏 Sizes: ${
            product.size?.length ? product.size.join(", ") : "Free Size"
          }`,
        productLink: `/product/${product._id}`, 
      });
    }

    return res.json({
      reply:
        "Sorry 😕 I couldn't find that.\n\n" +
        "👉 Try:\nmen | women | footwear | accessories",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      reply: "Something went wrong 😢 Please try again later.",
    });
  }
};
