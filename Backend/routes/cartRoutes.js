const router = require("express").Router()
const { getCart, addToCart, clearCart,updateQuantity,removeItem } = require("../Controller/cartController")
const authMiddleware = require("../middleware/authMiddleware")

router.get("/", authMiddleware, getCart)
router.post("/", authMiddleware, addToCart)
router.delete("/clear", authMiddleware, clearCart)
router.put("/:itemId", authMiddleware, updateQuantity); 
router.delete("/:itemId", authMiddleware, removeItem);


module.exports = router
