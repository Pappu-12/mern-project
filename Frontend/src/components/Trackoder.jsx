
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function TrackOrder() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [type, setType] = useState(""); 
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    // 1️⃣ Try order first
    axios
      .get(`http://localhost:5000/api/orders/track/order/${id}`)
      .then(res => {
        setData(res.data);
        setType("ORDER");
      })
      .catch(() => {
        // 2️⃣ If order not found → try rent
        axios
          .get(`http://localhost:5000/api/rent/track/rent/${id}`)
          .then(res => {
            setData(res.data);
            setType("RENT");
          })
          .catch(() => setError("Order / Rent not found"));
      });
  }, [id]);

  if (error) return <p className="text-danger text-center mt-5">{error}</p>;
  if (!data) return null;

  // ---------------- ORDER VIEW ----------------
  if (type === "ORDER") {
    const item = data.items?.[0];
    const product = item?.productId;

    return (
      <div className="container mt-5">
        <h3 className="fw-bold text-center mb-4">Track Your Order</h3>

        <div className="border rounded p-4 col-md-6 mx-auto text-center shadow-sm">
          {product?.image && (
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded mb-3"
              style={{ maxHeight: "250px", objectFit: "cover" }}
            />
          )}

          <p><strong>Order ID:</strong> {product?._id}</p>
          <p><strong>Product:</strong> {product?.name}</p>
          <p><strong>Quantity:</strong> {item?.quantity}</p>
          <p><strong>Price:</strong> ₹{item?.price}</p>

          <p>
            <strong>Status:</strong>{" "}
            <span className="text-success">{data.status}</span>
          </p>

          <p>
            <strong>Delivery Date:</strong>{" "}
            {data.deliveryDate
              ? new Date(data.deliveryDate).toDateString()
              : "N/A"}
          </p>
        </div>
      </div>
    );
  }

  // ---------------- RENT VIEW ----------------
  if (type === "RENT") {
    const product = data.product;

    if (!product) {
    return <p className="text-center mt-5">No product data found for this rent.</p>;
  }

    return (
      <div className="container mt-5">
        <h3 className="fw-bold text-center mb-4">Track Your Rental</h3>

        <div className="border rounded p-4 col-md-6 mx-auto text-center shadow-sm">
          {product?.image && (
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded mb-3"
              style={{ maxHeight: "250px", objectFit: "cover" }}
            />
          )}

          <p><strong>Rent ID:</strong> {data.id}</p>
          <p><strong>Product:</strong> {product?.name}</p>

          <p>
            <strong>Status:</strong>{" "}
            <span className="text-success">{data.status}</span>
          </p>

          <p><strong>Start Date:</strong> {new Date(data.startDate).toDateString()}</p>
          <p><strong>End Date:</strong> {new Date(data.endDate).toDateString()}</p>
        </div>
      </div>
    );
  }

  return null;
}
