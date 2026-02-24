
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function CategoryPage() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [showRentModal, setShowRentModal] = useState(false);
  const [rentProductData, setRentProductData] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [wishlist, setWishlist] = useState(new Set());


  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderProductData, setOrderProductData] = useState(null);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    quantity: 1,
  });


  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlist(new Set(stored.map(String)));
  }, []);




  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        const filtered = res.data.filter(
          (p) => p.category.toLowerCase() === `${category}-collections`
        );
        setProducts(filtered);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, [category]);

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const getAutoDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toISOString().split("T")[0];
  };


  const confirmOrder = async () => {
    const token = localStorage.getItem("token");

    if (!customer.name || !customer.phone || !customer.address) {
      alert("Please fill all delivery details");
      return;
    }

    const deliveryDate = getAutoDeliveryDate();

    try {
      await axios.post(
        "http://localhost:5000/api/orders",
        {
          items: [
            {
              productId: orderProductData._id,
              quantity: customer.quantity,
              price: orderProductData.price,
              size: selectedSizes[orderProductData._id],
            },
          ],
          deliveryAddress: {
            name: customer.name,
            phone: customer.phone,
            address: customer.address,
          },
          deliveryDate,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Order placed successfully!");
      setShowOrderModal(false);
      setCustomer({ name: "", phone: "", address: "", quantity: 1 });
      navigate("/myorders");
    } catch (err) {
      alert("Failed to place order");
    }
  };


  const rentProduct = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    if (!startDate || !endDate) return alert("Select rent dates");

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) return alert("End date must be after start date");
    try {
      await axios.post(
        "http://localhost:5000/api/rent",
        {
          productId: rentProductData._id,
          rentPrice: rentProductData.rentPrice,
          startDate,
          endDate,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Product rented successfully!");
      setShowRentModal(false);
      setStartDate("");
      setEndDate("");
      navigate("/rent");
    } catch {
      alert("Rent failed");
    }
  };

  const addToCart = async (productId) => {
    const token = localStorage.getItem("token");
    const product = products.find(p => p._id === productId);

    if (!token) return navigate("/login");
    if (Array.isArray(product.size) && product.size.length > 0 && !selectedSizes[productId]) {
      return alert("Please select a size");
    }

    try {
      await axios.post(
        "http://localhost:5000/api/cart/",
        { productId, quantity: 1, size: selectedSizes[productId], type: "buy" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/cart");
    } catch {
      alert("Failed to add product to cart");
    }
  };

  const toggleWishlist = (productId) => {
  const id = String(productId);
  let added = false;

  setWishlist((prev) => {
    const newSet = new Set(prev);

    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
      added = true;
    }

    const updatedWishlist = Array.from(newSet);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    window.dispatchEvent(new Event("storage"));

    return newSet;
  });

  if (added) {
    alert("Added to Wishlist ❤️");
  }
};

function handleProductView(productId){
  navigate(`/product/${productId}`)
}


  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4 text-capitalize">
        {category} Collections
      </h1>

      <div className="row g-4">
        {products.length === 0 && <p className="text-center">No products found.</p>}

        {products.map((p) => (
          <div key={p._id} className="col-sm-6 col-md-3">
            <div className="card h-100 shadow-sm rounded-4 overflow-hidden">

              <div className="position-relative">
                <img
                  src={p.image}
                  alt={p.name}
                  className="card-img-top"
                  style={{ height: "350px" }}
                />
                <span
                  onClick={() => toggleWishlist(p._id)}
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    fontSize: "22px",
                    cursor: "pointer",
                    color: wishlist.has(p._id) ? "red" : "#ccc",
                    background: "white",
                    borderRadius: "50%",
                    padding: "4px 8px",
                    boxShadow: "0 0 5px rgba(0,0,0,0.2)",
                  }}
                >
                  {wishlist.has(String(p._id)) ? "❤️" : "🤍"}
                </span>
              </div>


              <div className="card-body text-center d-flex flex-column">
                <h5 className="card-title" onClick={()=>handleProductView(p._id)}>{p.name}</h5>
                <p className="text-muted mb-1">Price: ₹{p.price}</p>
                {p.rentPrice && <p className="text-muted mb-2">Rent: ₹{p.rentPrice}</p>}
                <p className="text-muted">Stock: {p.stock}</p>


                {Array.isArray(p.size) && p.size.length > 0 && (
                  <div className="mb-2">
                    <label className="form-label fw-semibold">Select Size</label>
                    <select
                      className="form-select"
                      value={selectedSizes[p._id] || ""}
                      onChange={(e) => handleSizeSelect(p._id, e.target.value)}
                    >
                      <option value="">Select size</option>
                      {p.size.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="mt-auto d-grid gap-2">
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => addToCart(p._id)}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => { setRentProductData(p); setShowRentModal(true); }}
                  >
                    Rent Now
                  </button>

                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => {
                      if (p.size.length > 0 && !selectedSizes[p._id]) {
                        return alert("Select a size");
                      }
                      setOrderProductData(p);
                      setShowOrderModal(true);
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showRentModal && (
        <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Select Rent Dates</h5>
                <button className="btn-close" onClick={() => setShowRentModal(false)} />
              </div>
              <div className="modal-body">
                <input
                  type="date"
                  className="form-control mb-2"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                <input
                  type="date"
                  className="form-control"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowRentModal(false)}>Cancel</button>
                <button className="btn btn-warning" onClick={rentProduct}>Book Now</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showOrderModal && (
        <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Delivery Details</h5>
                <button className="btn-close" onClick={() => setShowOrderModal(false)} />
              </div>
              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  placeholder="Full Name"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                />
                <input
                  className="form-control mb-2"
                  placeholder="Phone Number"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                />
                <textarea
                  className="form-control mb-2"
                  placeholder="Full Address"
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                />

                <label className="form-label">Quantity</label>
                <input
                  type="number"
                  min="1"
                  className="form-control mb-2"
                  value={customer.quantity}
                  onChange={(e) => setCustomer({ ...customer, quantity: Number(e.target.value) })}
                />

                <p className="mt-2 text-muted">
                  Estimated Delivery: <strong>{getAutoDeliveryDate()}</strong>
                </p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowOrderModal(false)}>Cancel</button>
                <button className="btn btn-success" onClick={confirmOrder}>Confirm Order</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
