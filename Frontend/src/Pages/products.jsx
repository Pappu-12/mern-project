// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [error, setError] = useState("");
//   console.log("products",products);
  

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/products")
//       .then((res) => setProducts(res.data))
//       .catch(() => setError("Failed to load products"));
//   }, []);

//   const addToCart = async (productId, type) => {
//     const token = localStorage.getItem("token");

//     try {
//       await axios.post(
//         "http://localhost:5000/api/cart/add",
//         {
//           productId,
//           quantity: 1,
//           type,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       alert("Added to cart");
//     } catch (err) {
//       alert("Login required");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h3 className="text-center fw-bold mb-4">Products</h3>

//       {error && <div className="alert alert-danger">{error}</div>}

//       <div className="row">
//         {products.map((product) => (
//           <div key={product._id} className="col-sm-6 col-md-4 col-lg-3 mb-4">
//             <div className="card h-100 shadow-sm border-0 rounded-4">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="card-img-top"
//                 style={{ height: "180px", objectFit: "cover" }}/>

//               <div className="card-body d-flex flex-column">
//                 <h6 className="fw-bold">{product.name}</h6>
//                 <p className="text-muted mb-1">{product.category}</p>

                

//                 <p className="mb-1">
//                   <strong>Buy:</strong> ₹{product.price}
//                 </p>
//                 <p className="mb-3">
//                   <strong>Rent:</strong> ₹{product.rentPrice}
//                 </p>

//                 <div className="mt-auto d-flex gap-2">
//                   <button
//                     className="btn btn-success btn-sm w-50"
//                     onClick={() => addToCart(product._id, "buy")}
//                   >
//                     Buy
//                   </button>

//                   <button
//                     className="btn btn-outline-primary btn-sm w-50"
//                     onClick={() => addToCart(product._id, "rent")}
//                   >
//                     Rent
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {products.length === 0 && !error && (
//         <div className="text-center text-muted mt-4">No products available</div>
//       )}
//     </div>
//   );
// }

// export default Products;
