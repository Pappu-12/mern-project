import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import '@fortawesome/fontawesome-free/css/all.min.css';

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Cart from "./Pages/Cart";
import Rent from "./Pages/Rent";
import AddProduct from "./Pages/Addproduct";
import MyOrders from "./Pages/Myorder";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import CategoryPage from "./Pages/Category";
import TrackOrder from "./components/Trackoder";
import WishlistPage from "./Pages/Wishlist";
import ProductView from "./Pages/ProductView";
import ChatBot from "./components/ChatBot";
import AdminRoute from "./components/AdminRoutes";
import AdminLayout from "./components/Adminlayout";
import AdminDashboard from "./admin/Admindashboard";
import AdminOrders from "./admin/Adminorder";
import AdminProducts from "./admin/Adminproduct";
import AdminRents from "./admin/Adminrent";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:category" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductView />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route path="/trackorder/:id" element={<TrackOrder />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminLayout />
    </AdminRoute>
  }
>
  <Route index element={<AdminDashboard />} />
  <Route path="orders" element={<AdminOrders />} />
  <Route path="products" element={<AdminProducts />} />
  <Route path="rents" element={<AdminRents />} />
</Route>


      </Routes>
      <ChatBot />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
