import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  return (
    <div className="container mt-5">
      <h3 className="fw-bold mb-4">All Products</h3>

      <div className="row g-4">
        {products.map(p => (
          <div key={p._id} className="col-md-3">
            <div className="card shadow-sm">
              <img
                src={p.image}
                alt={p.name}
                className="card-img-top"
                style={{
                  height: "220px",
                  width: "100%"
                }}
              />
              <div className="card-body text-center">
                <h6>{p.name}</h6>
                <p>₹{p.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
