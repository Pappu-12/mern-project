const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
require("dotenv").config()

const authRoutes = require("./routes/authRoutes")
const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/orderRoutes")
const rentRoutes = require("./routes/rentRoutes")
const cartRoutes=require("./routes/cartRoutes")

const app=express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://leeni9074:leeni9074@cluster0.t9hnsrh.mongodb.net/fashionDB?appName=Cluster0")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))


app.use("/uploads", express.static("uploads")); 

app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/rent", rentRoutes)
app.use("/api/cart",cartRoutes)

const chatRoutes = require("./routes/chatRoutes");
app.use("/api/chat", chatRoutes);

app.use("/api/admin", require("./routes/adminRoutes"));




const PORT=5000
app.listen(PORT,()=>console.log(`server running on ${PORT}`))