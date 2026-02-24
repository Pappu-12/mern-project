

import { Link } from "react-router-dom";
import ChatBot from "../components/ChatBot";

export default function Home() {
  const categories = [
    {
      name: "Men-Collections",
      image:
        "https://devsite.clientdemoweb.com/ecommercestore/wp-content/uploads/2023/12/men-1.jpg",
      path: "/products/men",
    },
    {
      name: "Women-Collections",
      image:
        "https://vishalenterprises.co.in/wp-content/uploads/2021/07/fashion-designer-template-product-img-7.jpg",
      path: "/products/women",
    },
    {
      name: "Footwear-Collections",
      image:
        "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSm4kyr6a4XdwpNzNUnjeyJjjifvZAKBIs8nOPP1Od7AZFXZ689",
      path: "/products/footwear",
    },
    {
      name: "Accessories-Collections",
      image:
        "https://rubans.in/cdn/shop/files/rubans-rhodium-plated-emerald-green-ad-cubic-zirconia-studded-necklace-set-jewellery-set-1203248464_1800x1800.jpg?v=1762466450",
      path: "/products/accessories",
    },
  ];

  return (
    <>

      <div
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            paddingTop: "100px",
            paddingBottom: "100px",
          }}
        >
          <div className="container text-center text-white ">
            <h1 className="fw-bold mb-3">
              Zivra Fashion Store
            </h1>

            <p className=" fs-5">
              “Style is a way to say who you are without having to speak.”
            </p>

            <p className=" text-warning fst-italic">
              Discover trends. Define your look. Own your confidence.
            </p>
            <div className="container my-5"></div>
            <div className="row g-4">
              {categories.map((category, index) => (
                <div key={index} className="col-sm-6 col-md-3">
                  <Link to={category.path} className="text-decoration-none">
                    <div
                      className="card border-0 rounded-4 overflow-hidden h-100"
                      style={{ transition: "0.3s" }}
                      onMouseEnter={(e) =>
                      (e.currentTarget.style.transform =
                        "translateY(-8px) scale(1.03)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = "none")
                      }
                    >
                      <img
                        src={category.image}
                        alt={category.name}
                        className="img-fluid"
                        style={{
                          height: "260px",

                        }}
                      />
                      <div className="card-body text-center">
                        <h5 className="card-title fw-bold text-dark">
                          {category.name}
                        </h5>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container my-5">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Categories</h2>
          <p className="text-muted">
            Browse through our dreamy catalog and embrace your wishes.
          </p>
          <div
            style={{
              width: "45px",
              height: "3px",
              background: "#000",
              margin: "10px auto",
            }}
          />
        </div>

        <div className="row align-items-center mb-5">
          <div className="col-md-4">
            <p>Bridal Lehenga</p>
            <p>Designer Lehenga</p>
            <p>Gowns</p>

            <Link to="/products/women">
              <button className="btn btn-dark px-4 mt-2">
                Women
              </button>
            </Link>
          </div>

          <div className="col-md-8">
            <img
              src="https://agentestudio.com/uploads/post/image/91/main_fashion-website-design-cover.jpg"
              alt="Women"
              className="img-fluid rounded"
              style={{ maxHeight: "420px", width: "100%" }}
            />
          </div>
        </div>

        <div className="row align-items-center flex-md-row-reverse">
          <div className="col-md-4">
            <p>Sherwani</p>
            <p>Blazers</p>
            <p>Suits</p>

            <Link to="/products/men">
              <button className="btn btn-dark px-4 mt-2">
                Men
              </button>
            </Link>
          </div>

          <div className="col-md-8">
            <img
              src="https://selongkarstoriesdotcom.wordpress.com/wp-content/uploads/2017/01/italian-men-fashion-sense-sunglasses-and-cup-of-coffee.jpg?w=750"
              alt="Men"
              className="img-fluid rounded"
              style={{ maxHeight: "420px", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        <div className="row align-items-center my-5">
          <div className="col-md-4">
            <p>Sports Shoes</p>
            <p>Casual Sneakers</p>
            <p>Ethnic Mojri</p>
            <p>Heels & Sandals</p>

            <Link to="/products/footwear">
              <button className="btn btn-dark px-4 mt-2">
                Footwear
              </button>
            </Link>
          </div>

          <div className="col-md-8">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              alt="Footwear"
              className="img-fluid rounded"
              style={{ maxHeight: "420px", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        <div className="row align-items-center flex-md-row-reverse my-5">
          <div className="col-md-4">
            <p>Necklace</p>
            <p>Earrings</p>
            <p>Bracelets</p>
            <p>Rings</p>

            <Link to="/products/accessories">
              <button className="btn btn-dark px-4 mt-2">
                Accessories
              </button>
            </Link>
          </div>

          <div className="col-md-8">
            <img
              src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d"
              alt="Accessories"
              className="img-fluid rounded"
              style={{ maxHeight: "420px", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

      </div>


    </>
  );
}
