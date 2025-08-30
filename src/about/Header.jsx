import React from "react";
import favicon from "../assets/favicon.png";
import { FaPhoneAlt } from "react-icons/fa";
import { MdContactPage } from "react-icons/md";
import { FaWpforms } from "react-icons/fa6";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate();
  const request = () => {
    toast.success(`📞 Bog'lanish uchun qo'ng'iroq qiling: +998 50 006 5852`);
  };

  const navigateToApplication = () => {
    if (
      window.confirm(
        "Bu sahifada siz murojat va boshqa turdagi arizalar bemalol yollashingiz mum"
      )
    ) {
      navigate("/application");
      return;
    }
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <Link to={"/"}>
          <div className="flex items-center space-x-3">
            <img
              className="w-12 cursor-pointer h-12 rounded-full shadow"
              src={favicon}
              alt="Logo"
            />
            <h1 className="text-xl font-bold text-gray-800">FirdavsWeb</h1>
          </div>
        </Link>

        <nav>
          <ul className="flex space-x-8 text-gray-700 font-medium">
            <li
              onClick={request}
              className="flex items-center gap-2 hover:text-blue-600 transition cursor-pointer"
            >
              <FaPhoneAlt /> Murojat
            </li>
            <Link to={"/contact"}>
              <li className="flex items-center gap-2 hover:text-blue-600 transition cursor-pointer">
                <MdContactPage /> Contact Page
              </li>
            </Link>
            <li
              onClick={navigateToApplication}
              className="flex items-center gap-2 hover:text-blue-600 transition cursor-pointer"
            >
              <FaWpforms /> Arizalar
            </li>
          </ul>
        </nav>
        <div>
          {/* link for examle */}
          <button
            onClick={() => (window.location.href = "https://t.me//admin")}
            className="bg-blue-600 text-white px-4 cursor-pointer py-2 rounded-xl shadow hover:bg-blue-700 transition"
          >
            Developer
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
