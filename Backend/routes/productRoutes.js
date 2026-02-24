const router = require("express").Router()
const { getProducts, addProduct,viewProduct,deleteProduct  } = require("../Controller/ProductController")
const authMiddleware=require("../middleware/authMiddleware")
const adminMiddleware=require("../middleware/adminMiddleware")
const upload=require("../middleware/upload")



router.get("/", getProducts)
router.post("/",authMiddleware,adminMiddleware,upload.single("image"),addProduct)
router.get("/:id",viewProduct)
router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);
module.exports = router
