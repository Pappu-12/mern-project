import React, { useEffect, useState } from "react";
import axios from "axios";

export default function WishlistPage() {
  const [products, setProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);

  useEffect(() => {
    const ids = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlistIds(ids);

    const fetchProducts = async () => {
      const res = await axios.get("http://localhost:5000/api/products");
      const filtered = res.data.filter(p => ids.includes(p._id));
      setProducts(filtered);
    };

    if (ids.length > 0) fetchProducts();
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlistIds.filter(pid => pid !== id);
    setWishlistIds(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    setProducts(products.filter(p => p._id !== id));
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">My Wishlist ❤️</h2>

      {products.length === 0 && (
        <p className="text-center text-muted">Your wishlist is empty.</p>
      )}

      <div className="row g-4">
        {products.map(p => (
          <div key={p._id} className="col-md-3">
            <div className="card h-100 shadow-sm">

              <img
                src={p.image}
                alt={p.name}
                className="card-img-top"
                style={{ height: "350px"}}
              />

              <div className="card-body text-center">
                <h6>{p.name}</h6>
                <p className="text-muted">₹{p.price}</p>

                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removeFromWishlist(p._id)}
                >
                  Remove ❤️
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
