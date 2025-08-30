import React from "react";
import { FaPhoneAlt, FaEnvelope, FaTelegramPlane } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-xl border rounded-2xl shadow-md p-10 bg-white">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Contact</h1>
        <p className="text-center text-gray-500 mb-10">Biz bilan bog‘lanish uchun quyidagi ma’lumotlardan foydalanishingiz mumkin</p>

        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 border rounded-xl">
            <div className="text-2xl text-blue-600"><FaPhoneAlt /></div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">Telefon</h3>
              <a href="tel:+998500065852" className="text-gray-600">+998 99 999 99 99</a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border rounded-xl">
            <div className="text-2xl text-green-600"><FaEnvelope /></div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">Email</h3>
              <a href="mailto:webfirdavs@gmail.com" className="text-gray-600">webfirdavs@gmail.com</a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border rounded-xl">
            <div className="text-2xl text-cyan-600"><FaTelegramPlane /></div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">Telegram</h3>
              <a href="https://t.me/devfirdavs9349" target="_blank" rel="noreferrer" className="text-gray-600">@devfirdavs9349</a>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <h3 className="text-xl font-bold text-gray-800">Admin</h3>
          <p className="text-gray-600 mt-2">Amonov Firdavs</p>
        </div>

        <footer className="mt-10 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} FirdavsWeb. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Contact;
