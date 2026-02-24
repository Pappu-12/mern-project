


import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Header() {
  const token = localStorage.getItem("token");
  const [wishlistCount, setWishlistCount] = useState(0);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  useEffect(() => {
    const updateCount = () => {
      const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setWishlistCount(wishlist.length);
    };

    updateCount();

    window.addEventListener("storage", updateCount);
    return () => window.removeEventListener("storage", updateCount);
  }, []);

  return (
    <>
      <style>{`
        /* MAIN MEGA MENU */
        .mega-menu {
          width: 750px;
          left: -250px;
          top: 45px;
          display: none;
          border-top: 3px solid #b02c5f;
          z-index: 1000;
        }
        .nav-item.dropdown:hover .mega-menu {
          display: block;
        }
        .mega-menu p {
          margin-bottom: 6px;
          cursor: pointer;
        }
        .mega-menu p:hover {
          color: #b02c5f;
        }

        /* TOP BAR DROPDOWN (BOOTSTRAP HOVER) */
        .dropdown-hover:hover .dropdown-menu {
          display: block;
          margin-top: 0;
        }
        .top-dropdown-menu {
          width: 800px;
          padding: 24px;
          border-top: 3px solid #b02c5f;
        }
      `}</style>

      <div className="bg-dark text-white py-2 px-4 d-flex justify-content-between align-items-center small">
        <div className="d-flex gap-4 align-items-center">

          <span>Kerala</span>

          <div className="dropdown dropdown-hover">
            <span className="dropdown-toggle">
              Support (10AM - 7PM)
            </span>

            <div className="dropdown-menu top-dropdown-menu shadow">
              <div className="row">
                <div className="col-md-4">
                  <h6 className="fw-bold">CONTACT US</h6>
                  <p className="mb-1">+91-959-959-5513</p>
                  <p className="text-success mb-0">WhatsApp Enabled</p>
                </div>
                <div className="col-md-4">
                  <h6 className="fw-bold">EMAIL US</h6>
                  <p className="mb-0">care@Zivra.com</p>
                </div>
                <div className="col-md-4">
                  <h6 className="fw-bold">STYLING SUPPORT</h6>
                  <p className="mb-0">
                    Click on the “Online” chat icon below for any fashion related queries
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="dropdown dropdown-hover">
            <span className="dropdown-toggle">
              Download App
            </span>

            <div className="dropdown-menu top-dropdown-menu shadow">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <h6 className="fw-bold">DOWNLOAD OUR APP</h6>
                  <p>
                    The convenient way to pick your favorite style on Flyrobe.
                  </p>
                  <div className="d-flex gap-2 mt-3">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                      height="40"
                      alt="Google Play"
                    />
                    <img
                      src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                      height="40"
                      alt="App Store"
                    />
                  </div>
                </div>

                <div className="col-md-6 text-center">
                  <h6 className="fw-bold">REFER AND EARN</h6>
                  <p>
                    Refer us to your gang and give them 25% off on their first purchase.
                    In return you get 25% off too.
                  </p>
                  <button className="btn btn-outline-danger">
                    Refer Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          <Link
            to="/myorders"
            className="text-white text-decoration-none"
          >
            Order
          </Link>


          <Link
            to="/rent"
            className="text-white text-decoration-none"
          >
            Rent
          </Link>
        </div>

        <div className="d-flex gap-3 align-items-center">
          <span>Our Stores</span>
          {!token ? (
            <Link to="/login" className="text-white text-decoration-none">
              Sign In
            </Link>
          ) : (
            <button onClick={logout} className="btn btn-sm btn-outline-light">
              Logout
            </button>
          )}
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-4">
        <Link className="navbar-brand fw-bold fs-4" to="/">Zivra</Link>

        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav mx-auto fw-semibold">

          </ul>

          <div className="d-flex align-items-center gap-3 fs-5">
            <Link to="/wishlist" className="text-dark text-decoration-none position-relative">
              ♡
            </Link>

            <Link to="/cart" className="text-dark text-decoration-none">🛒</Link>

            {localStorage.getItem("role") === "admin" && (
              <Link
                to="/admin"
                className="text-dark text-decoration-none"
                title="Admin Dashboard"
              >
                <i className="fas fa-tachometer-alt"></i>
              </Link>
            )}




            <span>🔍</span>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;