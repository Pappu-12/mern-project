
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/orders/my", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setOrders(res.data))
      .catch(() => setError("Login required or failed to fetch orders"));
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending": return "warning";
      case "Confirmed": return "info";
      case "Delivered Successfully": return "success";
      case "Cancelled": return "danger";
      default: return "secondary";
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/orders/${orderId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? res.data : o))
      );
    } catch (err) {
      alert("Failed to update order status");
    }
  };

  const handleTrackOrder = async (orderId, status) => {
    if (status === "Pending") {
      await updateStatus(orderId, "Confirmed");
    }
    navigate(`/trackorder/${orderId}`);
  };

  return (
    <div className="container mt-5">
      <h3 className="text-center fw-bold mb-4">My Orders</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        {orders.map((order) => (
          <div key={order._id} className="col-md-6 col-lg-4 mb-4">
            <div className="card shadow-sm border-0 rounded-4 h-100">
              <div className="card-body">

                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-bold mb-0">
                    Order #{order._id.slice(-6)}
                  </h6>
                  <span className={`badge bg-${getStatusBadge(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                <p><strong>Total:</strong> ₹{order.totalAmount}</p>

                {order.deliveryDate && (
                  <p>
                    <strong>Delivery Date:</strong>{" "}
                    {new Date(order.deliveryDate).toDateString()}
                  </p>
                )}

                {order.deliveryAddress && (
                  <>
                    <p><strong>Name:</strong> {order.deliveryAddress.name}</p>
                    <p><strong>Phone:</strong> {order.deliveryAddress.phone}</p>
                    <p><strong>Address:</strong> {order.deliveryAddress.address}</p>
                  </>
                )}

                <hr />
                <h6>Items</h6>

                {order.items.map((item, i) => (
                  <div key={i} className="d-flex align-items-center mb-2">
                    {item.productId?.image && (
                      <img
                        src={item.productId.image}
                        alt=""
                        width="50"
                        height="50"
                        className="me-2 rounded"
                      />
                    )}
                    <span>
                      {item.productId?.name} × {item.quantity}
                    </span>
                  </div>
                ))}

                {order.status === "Pending" && (
                  <button
                    className="btn btn-success btn-sm mt-3 me-2"
                    onClick={() => updateStatus(order._id, "Confirmed")}
                  >
                    Confirm Order
                  </button>
                )}

                <button
                  className="btn btn-outline-primary btn-sm mt-3"
                  onClick={() => handleTrackOrder(order._id, order.status)}
                >
                  Track Order
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

