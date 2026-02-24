import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminRents() {
  const [rents, setRents] = useState([]);

  useEffect(() => {
    fetchRents();
  }, []);

  const fetchRents = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get("http://localhost:5000/api/rent", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setRents(res.data);
  };

  const markDelivered = async (id) => {
    const token = localStorage.getItem("token");
    await axios.put(
      `http://localhost:5000/api/rent/deliver/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchRents();
  };

  return (
    <div className="container mt-5">
      <h3 className="fw-bold mb-4">Manage Rents</h3>

      {rents.map(rent => (
        <div key={rent._id} className="card p-3 mb-3">
          <h6>{rent.productId?.name}</h6>
          <p>Status: {rent.status}</p>
          <button
            className="btn btn-success"
            onClick={() => markDelivered(rent._id)}
          >
            Mark Delivered
          </button>
        </div>
      ))}
    </div>
  );
}
