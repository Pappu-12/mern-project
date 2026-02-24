
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProductView() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState("");

    const [showOrderModal, setShowOrderModal] = useState(false);
    const [customer, setCustomer] = useState({
        name: "",
        phone: "",
        address: "",
        quantity: 1,
    });

    const [showRentModal, setShowRentModal] = useState(false);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    useEffect(() => {
        fetchProduct();
    }, []);

    async function fetchProduct() {
        try {
            const res = await axios.get(`http://localhost:5000/api/products/${id}`);
            setProduct(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    const getAutoDeliveryDate = () => {
        const date = new Date();
        date.setDate(date.getDate() + 5);
        return date.toISOString().split("T")[0];
    };

    const confirmOrder = async () => {
        const token = localStorage.getItem("token");
        if (!token) return navigate("/login");

        if (!customer.name || !customer.phone || !customer.address) {
            return alert("Please fill all delivery details");
        }

        if (product.size?.length > 0 && !selectedSize) {
            return alert("Please select a size");
        }

        try {
            await axios.post(
                "http://localhost:5000/api/orders",
                {
                    items: [
                        {
                            productId: product._id,
                            quantity: customer.quantity,
                            price: product.price,
                            size: selectedSize,
                        },
                    ],
                    deliveryAddress: {
                        name: customer.name,
                        phone: customer.phone,
                        address: customer.address,
                    },
                    deliveryDate: getAutoDeliveryDate(),
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            alert("Order placed successfully!");
            setShowOrderModal(false);
            navigate("/myorders");
        } catch {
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
                    productId: product._id,
                    rentPrice: product.rentPrice,
                    startDate,
                    endDate,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            alert("Product rented successfully!");
            setShowRentModal(false);
            navigate("/rent");
        } catch {
            alert("Rent failed");
        }
    };

    if (!product) return <p className="text-center mt-5">Loading...</p>;

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-6">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid rounded shadow"
                        style={{
                            maxHeight: "400px",
                            width: "100%",
                            objectFit: "contain",
                        }}
                    />
                </div>

                <div className="col-md-6">
                    <h2>{product.name}</h2>
                    <p>Price: ₹{product.price}</p>
                    {product.rentPrice && <p>Rent: ₹{product.rentPrice}</p>}
                    <p>Stock: {product.stock}</p>

                    {product.size?.length > 0 && (
                        <select
                            className="form-select mb-3"
                            value={selectedSize}
                            onChange={(e) => setSelectedSize(e.target.value)}
                        >
                            <option value="">Select size</option>
                            {product.size.map((s) => (
                                <option key={s} value={s}>
                                    {s}
                                </option>
                            ))}
                        </select>
                    )}

                    <div className="d-grid gap-3">
                        <button
                            className="btn btn-success btn-lg"
                            onClick={() => setShowOrderModal(true)}
                        >
                            Buy Now
                        </button>

                        {product.rentPrice && (
                            <button
                                className="btn btn-warning btn-lg"
                                onClick={() => setShowRentModal(true)}
                            >
                                Rent Now
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {showOrderModal && (
                <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5>Delivery Details</h5>
                                <button className="btn-close" onClick={() => setShowOrderModal(false)} />
                            </div>

                            <div className="modal-body">
                                <input
                                    className="form-control mb-2"
                                    placeholder="Full Name"
                                    value={customer.name}
                                    onChange={(e) =>
                                        setCustomer({ ...customer, name: e.target.value })
                                    }
                                />
                                <input
                                    className="form-control mb-2"
                                    placeholder="Phone Number"
                                    value={customer.phone}
                                    onChange={(e) =>
                                        setCustomer({ ...customer, phone: e.target.value })
                                    }
                                />
                                <textarea
                                    className="form-control mb-2"
                                    placeholder="Full Address"
                                    value={customer.address}
                                    onChange={(e) =>
                                        setCustomer({ ...customer, address: e.target.value })
                                    }
                                />
                                <label>Quantity</label>
                                <input
                                    type="number"
                                    min="1"
                                    className="form-control"
                                    value={customer.quantity}
                                    onChange={(e) =>
                                        setCustomer({
                                            ...customer,
                                            quantity: Number(e.target.value),
                                        })
                                    }
                                />
                                <p className="mt-2 text-muted">
                                    Estimated Delivery:{" "}
                                    <strong>{getAutoDeliveryDate()}</strong>
                                </p>
                            </div>

                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowOrderModal(false)}
                                >
                                    Cancel
                                </button>
                                <button className="btn btn-success" onClick={confirmOrder}>
                                    Confirm Order
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showRentModal && (
                <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5>Select Rent Dates</h5>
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
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowRentModal(false)}
                                >
                                    Cancel
                                </button>
                                <button className="btn btn-warning" onClick={rentProduct}>
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
