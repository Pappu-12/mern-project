const router = require("express").Router();
const { addRent, getMyRent,confirmRent,removeRent,markRentDelivered,trackRent,getAllRentsAdmin,} = require("../Controller/rentController");
const adminMiddleware = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, addRent);
router.get("/", authMiddleware, getMyRent);
router.put("/confirm/:id", authMiddleware, confirmRent);
router.delete("/:id", authMiddleware, removeRent); 
router.put("/deliver/:id", authMiddleware, markRentDelivered);
router.get("/track/rent/:id", trackRent);
router.get("/admin/all", authMiddleware, adminMiddleware, getAllRentsAdmin);



module.exports = router;
