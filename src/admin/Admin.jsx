import React from "react";
import {
  FaTachometerAlt,
  FaList,
  FaUsers,
  FaChartBar,
  FaStar,
  FaUtensils,
  FaCalendarAlt,
  FaComments,
  FaWallet,
  FaHome,
  FaPaperclip,
  FaRegFileAlt,
} from "react-icons/fa";
import { TbCategory2 } from "react-icons/tb";
import { Outlet, NavLink, Link } from "react-router-dom";
import Logo from "../assets/logo.png";
import { HomeIcon } from "lucide-react";

const Admin = () => {
  return (
    <div className="flex h-screen bg-[#f5f6fa]">
      <aside className="w-[250px] bg-white border-r border-gray-200 p-6 shadow-sm flex flex-col">
        <Link to={"/"}>
          <div className="flex items-center gap-2 mb-8">
            <img src={Logo} alt="logo" className="w-10 h-10 object-contain" />
            <span className="text-xl font-bold text-[#1f2937]">Admin</span>
          </div>
        </Link>

        <hr className="mb-6" />
        <nav className="flex flex-col gap-3 text-gray-700 font-medium flex-grow">
          <SidebarItem
            to="dashboard"
            icon={<FaTachometerAlt />}
            label="Dashboard"
          />
          <SidebarItem to="orders" icon={<FaList />} label="Orders" />
          <SidebarItem to="customers" icon={<FaUsers />} label="Customers" />
          <SidebarItem to="analytics" icon={<FaChartBar />} label="Analytics" />
          <SidebarItem to="foods" icon={<FaUtensils />} label="Foods" />
          <SidebarItem
            to="calendar"
            icon={<FaCalendarAlt />}
            label="Calendar"
          />
          <SidebarItem
            to="categories"
            icon={<TbCategory2 />}
            label="Category"
          />
          <SidebarItem to="wallet" icon={<FaWallet />} label="Wallet" />
          <SidebarItem
            to="applications"
            icon={<FaRegFileAlt />}
            label="Application"
          />
          <SidebarItem to="/" icon={<FaHome />} label="Home" />
        </nav>

        <div className="mt-10 p-4 bg-green-100 rounded-lg text-center">
          <p className="text-sm mb-2 font-semibold text-gray-700">
            Please, organize your menus
          </p>
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded text-sm">
            + Add Menus
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

const SidebarItem = ({ icon, label, to }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center cursor-pointer gap-3 px-3 py-2 rounded-md transition-all duration-200 ${
        isActive
          ? "bg-[#e5f0ff] text-[#1d4ed8] font-semibold"
          : "hover:bg-[#e5f0ff] hover:text-[#1d4ed8]"
      }`
    }
  >
    {icon}
    {label}
  </NavLink>
);

export default Admin;
