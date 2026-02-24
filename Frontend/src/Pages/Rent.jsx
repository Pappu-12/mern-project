

import axios from "axios";
import { useEffect, useState } from "react";

export default function Rent() {
  const [rents, setRents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedRent, setSelectedRent] = useState(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pincode, setPincode] = useState("");
  const [locality, setLocality] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [landmark, setLandmark] = useState("");

  useEffect(() => {
    fetchRents();
  }, []);

  const fetchRents = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/rent", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRents(res.data);
      setLoading(false);
    } catch {
      alert("Failed to fetch rent details");
      setLoading(false);
    }
  };

  const confirmRent = async () => {
    try {
      if (!phone || !street || !city || !state || !pincode) {
        alert("Please fill all required fields");
        return;
      }

      const token = localStorage.getItem("token");

      const fullAddress = `${name}, ${street}, ${locality}, ${city}, ${state}, ${pincode}, ${landmark}`;

      await axios.put(
        `http://localhost:5000/api/rent/confirm/${selectedRent._id}`,
        { address: fullAddress, phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Rent confirmed successfully");

      setShowModal(false);
      fetchRents();

    } catch (err) {
      console.error(err);
      alert("Failed to confirm rent");
    }
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (!rents.length) return <p className="text-center mt-5">No rented products found</p>;

  const removeRent = async (id) => {
    try {
      if (!window.confirm("Are you sure you want to remove this rent?")) return;

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login again");
        return;
      }

      const res = await axios.delete(`http://localhost:5000/api/rent/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(res.data.msg || "Rent removed");
      fetchRents();
    } catch (err) {
      console.error("REMOVE ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.msg || "Failed to remove rent");
    }
  };


  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">My Rented Products</h2>

      {showModal && (
        <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content p-4">

              <h5 className="fw-bold mb-3">Add a new address</h5>

              <div className="row g-3">
                <div className="col-md-6">
                  <input className="form-control" placeholder="Name" onChange={e => setName(e.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" placeholder="10-digit mobile number" onChange={e => setPhone(e.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" placeholder="Pincode" onChange={e => setPincode(e.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" placeholder="Locality" onChange={e => setLocality(e.target.value)} />
                </div>

                <div className="col-12">
                  <textarea className="form-control" rows="3" placeholder="Address" onChange={e => setStreet(e.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" placeholder="City" onChange={e => setCity(e.target.value)} />
                </div>

                <div className="col-md-6">
                  <select className="form-select" onChange={e => setState(e.target.value)}>
                    <option value="">--Select State--</option>
                    <option>Kerala</option>
                    <option>Tamil Nadu</option>
                    <option>Karnataka</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <input className="form-control" placeholder="Landmark (Optional)" onChange={e => setLandmark(e.target.value)} />
                </div>
              </div>

              <div className="d-flex gap-3 mt-4">
                <button className="btn btn-warning fw-semibold" onClick={confirmRent}>
                  SAVE AND DELIVER HERE
                </button>

                <button className="btn btn-link" onClick={() => setShowModal(false)}>
                  CANCEL
                </button>
              </div>

            </div>
          </div>
        </div>
      )}


      <div className="row g-4">
        {rents
          .filter(rent => rent.productId)
          .map(rent => (
            <div className="col-md-6" key={rent._id}>
              <div className="card p-3 shadow rounded-4">
                <div className="row">
                  <div className="col-4">
                    <img
                      src={rent.productId.image}
                      className="img-fluid rounded"
                    />
                  </div>

                  <div className="col-8">
                    <h5>{rent.productId.name}</h5>
                    <p>Rent / Day: ₹{rent.rentPrice}</p>
                    <p>Start: {new Date(rent.startDate).toDateString()}</p>
                    <p>End: {new Date(rent.endDate).toDateString()}</p>

                    <p className="fw-bold">Days: {rent.days}</p>
                    <p className="fw-bold text-success">
                      Total: ₹{rent.totalAmount}
                    </p>


                    <button
                      className="btn btn-info mt-2"
                      onClick={() => {
                        setSelectedRent(rent);
                        setShowModal(true);
                      }} disabled={rent.status === "Cancelled"}
                    >
                      Confirm
                    </button>
                    <button
                      className="btn btn-danger mt-2 ms-2"
                      onClick={() => removeRent(rent._id)}
                      disabled={rent.status === "Cancelled"}
                    >
                      Remove
                    </button>

                    <button
                      className="btn btn-secondary mt-2 ms-2"
                      onClick={() => window.location.href = `/trackorder/${rent._id}`}
                      disabled={rent.status === "Cancelled"}
                    >
                      Track
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
