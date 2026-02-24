const Product = require("../model/Product")

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products)
}

exports.addProduct = async (req, res) => {
  try {
    console.log("req.file:", req.file)

    if (!req.file) {
      return res.status(400).json({ msg: "Image file is missing" })
    }

    const { name, category, price, stock } = req.body
    if (!name || !category || !price || !stock) {
      return res.status(400).json({ msg: "please fill all required fields" })
    }


    let size = [];

    if (req.body.size) {
      if (Array.isArray(req.body.size)) {
        size = req.body.size.filter(s => s && s.trim() !== "");
      } else if (typeof req.body.size === "string" && req.body.size.trim() !== "") {
        size = [req.body.size];
      }
    }

    const product = await Product.create({
      name,
      category,
      price,
      rentPrice: req.body.rentPrice || null,
      stock,
      size, 
      image: req.file.path,
    });

    res.status(201).json({ msg: "Product added successfully", product });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.viewProduct=async (req,res)=>{
  try {
    const {id}=req.params
    const product=await Product.findById(id)
    res.send(product)
  } catch (error) {
    console.log(error)
  }
}
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Product deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
