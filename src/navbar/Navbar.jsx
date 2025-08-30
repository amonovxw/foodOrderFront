import React, { useState } from "react";
import {
  FaBars,
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import { RiAdminLine } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const navigate = useNavigate();
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const { items } = useSelector((state) => state.cart);

  const handleProfileClick = () => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    const roles = localStorage.getItem("roles");

    if (accessToken && refreshToken && roles) navigate("/profile");
    else navigate("/login");
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("roles");
    navigate("/login");
  };

  const hasAuth =
    localStorage.getItem("accessToken") &&
    localStorage.getItem("refreshToken") &&
    localStorage.getItem("roles");

  return (
    <header className="bg-gray-50 py-4 px-6 flex justify-between items-center shadow relative">
      {/* Logo + Catalog */}
      <div className="flex items-center gap-6">
        <img
          src={Logo}
          alt="Fir Bazaar"
          className="w-[110px] h-[80px] object-contain cursor-pointer transition-transform duration-300 hover:scale-105"
          onClick={() => navigate("/")}
        />

        <div className="relative">
          <button
            onClick={() => setIsCatalogOpen(!isCatalogOpen)}
            className="flex items-center gap-3 px-6 py-3 border border-black rounded-lg hover:bg-gray-100 transition duration-300 cursor-pointer hover:shadow-md hover:scale-105"
          >
            <FaBars className="w-[24px] h-[24px]" />
            <span className="text-lg font-medium">Katalog</span>
          </button>

          <AnimatePresence>
            {isCatalogOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-xl border border-gray-200 z-50"
              >
                <ul className="flex flex-col py-2">
                  <li>
                    <Link
                      to="/"
                      className="block px-6 py-3 hover:bg-gray-100 transition"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      className="block px-6 py-3 hover:bg-gray-100 transition"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="block px-6 py-3 hover:bg-gray-100 transition"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/food"
                      className="block px-6 py-3 hover:bg-gray-100 transition"
                    >
                      Foods
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/category"
                      className="block px-6 py-3 hover:bg-gray-100 transition"
                    >
                      Category
                    </Link>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-1 mx-6 max-w-3xl shadow-md rounded-lg overflow-hidden">
        <input
          type="text"
          placeholder="Katalog bo'yicha qidirish"
          className="w-full bg-[#f3f3f3] px-6 py-4 text-base text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#e30613] transition duration-300"
        />
        <button className="bg-[#e30613] cursor-pointer text-white px-6 py-4 hover:bg-red-700 transition duration-300 flex items-center justify-center">
          <FaSearch className="text-xl" />
        </button>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-8 text-sm text-gray-900">
        {/* Cart */}
        <Link to={"/cart"}>
          <div className="relative flex flex-col items-center transition duration-300 transform hover:scale-110 hover:text-[#e30613] cursor-pointer">
            <FaShoppingCart className="text-2xl mb-1" />
            <span className="absolute -top-1 -right-3 bg-[#e30613] text-white text-xs font-bold rounded-full px-[6px] py-[1px] leading-none">
              {items.length}
            </span>
            <p>Savatcha</p>
          </div>
        </Link>

        {/* Profile */}
        <div
          onClick={handleProfileClick}
          className="flex flex-col items-center transition duration-300 transform hover:scale-110 hover:text-[#e30613] cursor-pointer"
        >
          <FaUser className="text-2xl mb-1" />
          <p>Profile</p>
        </div>

        {/* Admin faqat ROLE_ADMIN bo‘lsa */}
        {localStorage.getItem("roles") === "ROLE_ADMIN" && (
          <Link to={"/admin"}>
            <div className="flex flex-col items-center transition duration-300 transform hover:scale-110 hover:text-[#e30613] cursor-pointer">
              <RiAdminLine className="text-2xl mb-1" />
              <p>Admin</p>
            </div>
          </Link>
        )}

        {hasAuth && (
          <button
            onClick={handleLogout}
            className="flex flex-col items-center text-red-600 hover:text-red-800 transition duration-300 transform hover:scale-110 cursor-pointer"
          >
            <FaSignOutAlt className="text-2xl mb-1" />
            <p>Logout</p>
          </button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
