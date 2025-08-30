import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./navbar/Navbar";
import Login from "./auth/Login";
import Register from "./auth/Register";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Profile from "./pages/Profile";
import NotFound from "./utils/NotFound";
import AdminRoute from "./admin/provider/AdminRoute";
import Admin from "./admin/Admin";
import Dashboard from "./admin/Dashboard";
import Order from "./admin/Order";
import Customer from "./admin/Customer";
import Analytics from "./admin/Analytics";
import Category from "./admin/Category";
import Foods from "./admin/Foods";
import Calendar from "./admin/Calendar";
import Wallet from "./admin/Wallet";
import FoodDetails from "./components/FoodDetails";
import Wishlist from "./pages/Wishlist";
import FoodsComponent from "./pages/Foods";
import CategoryComponent from "./pages/Category";
import Cart from "./cart/Cart";
import PrivateRoute from "./cart/PrivateRoute";
import About from "./about/About";
import Contact from "./pages/Contact";
import Application from "./application/Application";
import Applications from "./admin/Applications";
const App = () => {
  return (
    <div>
      <ToastContainer newestOnTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="/food-details/:foodId" element={<FoodDetails />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/food" element={<FoodsComponent />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/category" element={<CategoryComponent />} />
        <Route path="/application" element={<Application />} />

        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="orders" element={<Order />} />
          <Route path="customers" element={<Customer />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="categories" element={<Category />} />
          <Route path="foods" element={<Foods />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="applications" element={<Applications />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
