import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 mt-5">
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">About Fashion Store</h5>
            <p>
              Fashion Store is your one-stop destination for buying and renting the latest fashion trends.
              Explore exclusive collections, enjoy AI-assisted virtual try-ons, and shop with confidence!
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="text-light text-decoration-none">Home</Link>
              </li>
              <li>
                <Link to="/rent" className="text-light text-decoration-none">Rent</Link>
              </li>
              <li>
                <Link to="/cart" className="text-light text-decoration-none">Cart</Link>
              </li>
              <li>
                <Link to="/myorders" className="text-light text-decoration-none">My Orders</Link>
              </li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact Us</h5>
            <p>Email: care@Zivra.com</p>
            <p>Phone: +91-959-959-5513</p>
            <p>Address: ZivraFashion, 27, Lotus Palace, MG Road , Palakkad, Kerala – 682016  </p>

            <div className="d-flex gap-3 mt-2">
              <a href="#" className="text-light fs-5">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-light fs-5">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-light fs-5">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-light fs-5">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

        </div>

        <hr className="bg-light" />

        <div className="text-center pb-3">
          © 2026 Zivra Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
