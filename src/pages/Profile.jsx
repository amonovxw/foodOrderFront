import React, { useState } from "react";
import { FaUser, FaUserShield } from "react-icons/fa";

const RolePage = () => {
  const [role, setRole] = useState("user"); // default holat: user

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      <div className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-2xl">
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
          {role === "admin" ? "👑 Admin Panel" : "🙋‍♂️ User Dashboard"}
        </h1>

        {/* Toggle (modern tab switcher) */}
        <div className="flex justify-center bg-gray-100 p-2 rounded-2xl mb-10">
          <button
            onClick={() => setRole("user")}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              role === "user"
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <FaUser /> User
          </button>
          <button
            onClick={() => setRole("admin")}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              role === "admin"
                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <FaUserShield /> Admin
          </button>
        </div>

        {/* Content */}
        <div className="text-center">
          {role === "admin" ? (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Xush kelibsiz, Admin 👑
              </h2>
              <p className="text-gray-600 max-w-md mx-auto">
                Siz barcha buyurtmalarni boshqarishingiz, foydalanuvchilarni
                kuzatishingiz va menyuni yangilashingiz mumkin.
              </p>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Xush kelibsiz, Foydalanuvchi 🍽
              </h2>
              <p className="text-gray-600 max-w-md mx-auto">
                Siz menyudan taomlarni tanlab buyurtma qilishingiz va ularni
                savatchaga qo‘shishingiz mumkin.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RolePage;
