


const router = require("express").Router();
const { createOrder, getMyOrders,markOrderDelivered,trackOrder,updateOrderStatus, getAllOrdersAdmin} = require("../Controller/orderController");
const adminMiddleware = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createOrder);
router.get("/my", authMiddleware, getMyOrders);
router.put("/deliver/:id", authMiddleware, markOrderDelivered);
router.get("/track/order/:id", trackOrder);
router.put("/:id/status", authMiddleware, updateOrderStatus);
router.get("/admin/all", authMiddleware, adminMiddleware, getAllOrdersAdmin);





module.exports = router;
