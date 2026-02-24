
import React, { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchCart = async () => {
    if (!token) {
      setError("Please login first");
      return;
    }

    try {
      const res = await axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(res.data);
    } catch {
      setError("Failed to fetch cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const clearCart = async () => {
    try {
      await axios.delete("http://localhost:5000/api/cart/clear", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart({ items: [] });
    } catch {
      setError("Failed to clear cart");
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await axios.put(
        `http://localhost:5000/api/cart/${itemId}`,
        { quantity: newQuantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCart((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item._id === itemId
            ? { ...item, quantity: newQuantity }
            : item
        ),
      }));
    } catch {
      setError("Failed to update quantity");
    }
  };


  const removeItem = async (itemId) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/cart/${itemId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCart((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item._id !== itemId),
      }));
    } catch {
      setError("Failed to remove item");
    }
  };

  const total = cart.items.reduce((sum, item) => {
    const price =
      item.type === "buy"
        ? item.productId?.price
        : item.productId?.rentPrice;

    return sum + (price || 0) * item.quantity;
  }, 0);

  return (
    <div className="container mt-5">
      <h3 className="text-center fw-bold mb-4">My Cart</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      {cart.items.length === 0 && !error && (
        <div className="alert alert-info text-center">
          Your cart is empty
        </div>
      )}

      {cart.items.length > 0 && (
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Product</th>
                    <th>Size</th>
                    <th>Type</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map((item) => {
                    const price =
                      item.type === "buy"
                        ? item.productId?.price
                        : item.productId?.rentPrice;

                    return (
                      <tr key={item._id}>
                        <td>{item.productId?.name || "Product"}</td>
                        <td>{item.size || "-"}</td>
                        <td>
                          <span
                            className={`badge ${
                              item.type === "buy"
                                ? "bg-success"
                                : "bg-primary"
                            }`}
                          >
                            {item.type.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <button
                              className="btn btn-sm btn-outline-secondary me-2"
                              onClick={() =>
                                updateQuantity(item._id, item.quantity - 1)
                              }
                            >
                              -
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              className="btn btn-sm btn-outline-secondary ms-2"
                              onClick={() =>
                                updateQuantity(item._id, item.quantity + 1)
                              }
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td>₹{price || 0}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <button
                              className="btn btn-sm btn-outline-danger"
                              title="Remove item"
                              onClick={() => removeItem(item._id)}
                            >
                              ❌
                            </button>
                            <span>
                              ₹{(price || 0) * item.quantity}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <h5>Total: ₹{total}</h5>
              <button className="btn btn-danger" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
