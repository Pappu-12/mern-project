
import React, { useState } from "react"
import axios from "axios"

const CLOTHING_SIZES = ["S", "M", "L", "XL", "XXL"];
const FOOTWEAR_SIZES = ["6", "7", "8", "9", "10", "11", "12"];


function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    rentPrice: "",
    stock: "",
    size: [],
    image: null,
  })

  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const token = localStorage.getItem("token")

  const handleChange = (e) => {
    const { name, value, files } = e.target

    if (name === "image") {
      setForm({ ...form, image: files[0] })
    } else {
      setForm({ ...form, [name]: value })
    }
  }

  const handleSizeChange = (e) => {
    const { value, checked } = e.target

    setForm((prev) => ({
      ...prev,
      size: checked
        ? [...prev.size, value]
        : prev.size.filter((size) => size !== value),
    }))
  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!form.image) {
      setError("Please upload an image.");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("category", form.category);
      formData.append("price", form.price);
      formData.append("rentPrice", form.rentPrice);
      formData.append("stock", form.stock);
      formData.append("image", form.image);

      if (
        form.category === "Men-Collections" ||
        form.category === "Women-Collections" ||
        form.category === "Footwear-Collections"
      ) {

        form.size.forEach((s) => {
          formData.append("size", s);
        });
      }

        await axios.post("http://localhost:5000/api/products", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setMessage("Product added successfully!");
        setForm({
          name: "",
          category: "",
          price: "",
          rentPrice: "",
          stock: "",
          size: [],
          image: null,
        });
      } catch (err) {
        setError(err.response?.data?.msg || "Failed to add product.");
      }
    };


    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4">
                <h3 className="text-center mb-4 fw-bold">Add New Product</h3>

                {message && <div className="alert alert-success">{message}</div>}
                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit} encType="multipart/form-data">

                  <div className="mb-3">
                    <label className="form-label">Product Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Category</label>
                    <select
                      name="category"
                      className="form-select"
                      value={form.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select category</option>
                      <option value="Men-Collections">Men Collections</option>
                      <option value="Women-Collections">Women Collections</option>
                      <option value="Footwear-Collections">Footwear Collections</option>
                      <option value="Accessories-Collections">Accessories Collections</option>
                    </select>
                  </div>

                  {["Men-Collections", "Women-Collections"].includes(form.category) && (
                    <div className="mb-3">
                      <label>Sizes</label>
                      <div className="d-flex gap-3 flex-wrap">
                        {CLOTHING_SIZES.map((s) => (
                          <label key={s}>
                            <input type="checkbox" value={s} onChange={handleSizeChange} /> {s}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}


                  {form.category === "Footwear-Collections" && (
                    <div className="mb-3">
                      <label>Footwear Sizes</label>
                      <div className="d-flex gap-3 flex-wrap">
                        {FOOTWEAR_SIZES.map((s) => (
                          <label key={s}>
                            <input type="checkbox" value={s} onChange={handleSizeChange} /> {s}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Price</label>
                      <input
                        type="number"
                        name="price"
                        className="form-control"
                        value={form.price}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Rent Price</label>
                      <input
                        type="number"
                        name="rentPrice"
                        className="form-control"
                        value={form.rentPrice}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Stock Quantity</label>
                    <input
                      type="number"
                      name="stock"
                      className="form-control"
                      value={form.stock}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Product Image</label>
                    <input
                      type="file"
                      name="image"
                      className="form-control"
                      accept="image/*"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="d-grid">
                    <button type="submit" className="btn btn-primary btn-lg">
                      Add Product
                    </button>
                  </div>

                </form>
              </div>
            </div>

            <p className="text-center text-muted mt-3">
              Admin Product Management Panel
            </p>
          </div>
        </div>
      </div>
    )
  }

  export default AddProduct
