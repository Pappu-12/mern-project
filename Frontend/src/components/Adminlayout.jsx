import { NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="d-flex min-vh-100">
      {/* Sidebar */}
      <div className="bg-dark text-white p-3" style={{ width: "230px" }}>
        <h5 className="mb-4">
          <i className="fas fa-user-shield me-2"></i>
          Admin Panel
        </h5>

        <NavLink to="/admin" end className="d-block mb-3 text-white">
          <i className="fas fa-chart-line me-2"></i>
          Dashboard
        </NavLink>

        <NavLink to="/admin/orders" className="d-block mb-3 text-white">
          <i className="fas fa-shopping-cart me-2"></i>
          Orders
        </NavLink>

        <NavLink to="/admin/products" className="d-block mb-3 text-white">
          <i className="fas fa-box-open me-2"></i>
          Products
        </NavLink>

        <NavLink to="/admin/rents" className="d-block mb-3 text-white">
          <i className="fas fa-clock me-2"></i>
          Rents
        </NavLink>
      </div>


      {/* Page Content */}
      <div className="flex-grow-1 p-4 bg-light">
        <Outlet />
      </div>
    </div>
  );
}
