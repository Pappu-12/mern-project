

// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function AdminDashboard() {
//   const [stats, setStats] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         if (!token) {
//           navigate("/login");
//           return;
//         }

//         const res = await axios.get(
//           "http://localhost:5000/api/admin/dashboard",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         setStats(res.data);
//       } catch (err) {
//         console.error("ADMIN DASHBOARD ERROR:", err.response?.data);

//         if (err.response?.status === 401 || err.response?.status === 403) {
//           localStorage.clear();
//           navigate("/login");
//         }
//       }
//     };

//     fetchStats();
//   }, [navigate]);

//   if (!stats) return <p className="text-center mt-5">Loading...</p>;

//   return (
//     <div>
//       <h2>Admin Dashboard</h2>
//       <pre>{JSON.stringify(stats, null, 2)}</pre>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const res = await axios.get(
          "http://localhost:5000/api/admin/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setStats(res.data);
      } catch (err) {
        console.error("ADMIN DASHBOARD ERROR:", err.response?.data);

        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.clear();
          navigate("/login");
        }
      }
    };

    fetchStats();
  }, [navigate]);

  if (!stats) {
    return <p className="text-center mt-5">Loading...</p>;
  }

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      <div className="row g-4">
        <StatCard title="Users" value={stats.users} />
        <StatCard title="Products" value={stats.products} />
        <StatCard title="Orders" value={stats.orders} />
        <StatCard title="Rents" value={stats.rents} />
      </div>
    </div>
  );
}

const StatCard = ({ title, value }) => (
  <div className="col-md-3">
    <div className="card shadow rounded-4 p-4 text-center">
      <h6 className="text-muted">{title}</h6>
      <h2 className="fw-bold">{value}</h2>
    </div>
  </div>
);
