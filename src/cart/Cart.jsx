import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  decrementQuantity,
  fetchCartRequest,
  incrementQuantity,
} from "../redux/cart/cartSlice";
import { motion } from "framer-motion";
import axios from "axios";
import { FaTrash, FaPlus, FaMinus, FaShoppingCart } from "react-icons/fa";

const Cart = () => {
  const { items, loading, error } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [phone, setPhone] = useState("+998");
  const [telegram, setTelegram] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    dispatch(fetchCartRequest());
    localStorage.setItem("cart", items.length);
  }, [dispatch, items.length]);

  if (loading) return <p>⏳ Yuklanmoqda...</p>;
  if (error) return <p>❌ Xato: {error}</p>;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const shipping = items.length > 0 ? 5 : 0;
  const total = subtotal + shipping;

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!phone.startsWith("+998") || phone.length !== 13) {
      alert(
        "📱 Telefon raqam +998 bilan boshlanib 13 ta belgi bo‘lishi kerak!"
      );
      return;
    }
    if (!telegram.startsWith("@") || telegram.length < 5) {
      alert("💬 Telegram username @ bilan boshlanishi kerak!");
      return;
    }

    try {
      await axios.put("http://localhost:5000/api/cart/update-order", {
        phone: phone,
        username: telegram,
      });

      setSubmitted(true);
      dispatch(fetchCartRequest()); 
    } catch (err) {
      console.error("❌ Buyurtma yangilashda xatolik:", err);
    }
  };

  const handleQuantityChange = (id, type) => {
    if (type === "increase") {
      dispatch(incrementQuantity(id));
    } else if (type === "decrease") {
      dispatch(decrementQuantity(id));
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-6"
      >
        <h2 className="text-3xl font-bold text-green-600 mb-4">
          ✅ Buyurtma qabul qilindi!
        </h2>
        <p className="text-gray-600 text-lg mb-6 text-center">
          Rahmat! Operator tez orada siz bilan bog‘lanadi 📞
        </p>
        <a
          href="/"
          className="px-6 py-3 bg-purple-600 text-white rounded-xl shadow-lg hover:bg-purple-700 transition"
        >
          🛍️ Xaridni davom ettirish
        </a>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8 p-8 bg-gray-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 bg-white rounded-2xl shadow-lg p-6"
      >
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <FaShoppingCart className="text-purple-600" /> Shopping Cart
          <span className="text-gray-500 text-lg">({items.length})</span>
        </h2>
        {items.length === 0 ? (
          <p className="text-gray-500 text-center py-10">Savat bo‘sh 🛒</p>
        ) : (
          <table className="w-full text-left">
            <thead className="border-b text-gray-600">
              <tr>
                <th className="py-2">Mahsulot</th>
                <th className="py-2 text-center">Soni</th>
                <th className="py-2 text-center">Narx</th>
                <th className="py-2 text-center">Jami</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-4 flex items-center gap-3">
                    {item.image ? (
                      <img
                        src={`http://localhost:5000/uploads/${item.image.replace(
                          /\s/g,
                          "%20"
                        )}`}
                        alt={item.title}
                        className="w-16 h-16 rounded-md border object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-md border bg-gray-200 flex items-center justify-center text-gray-400">
                        🖼️
                      </div>
                    )}
                    <div>
                      <h3 className="font-medium">{item.title}</h3>
                      <p className="text-sm text-gray-500">
                        {item.description || "Ta'rifsiz"}
                      </p>
                      <button className="flex items-center gap-1 text-red-500 text-xs hover:underline">
                        <FaTrash size={14} /> O‘chirish
                      </button>
                    </div>
                  </td>
                  <td className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, "decrease")
                        }
                        className="px-2 py-1 border rounded hover:bg-gray-100"
                      >
                        <FaMinus size={12} />
                      </button>
                      <span className="font-semibold">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, "increase")
                        }
                        className="px-2 py-1 border rounded hover:bg-gray-100"
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                  </td>
                  <td className="text-center text-green-600 font-semibold">
                    ${item.price}
                  </td>
                  <td className="text-center font-bold">
                    ${(item.price * (item.quantity || 1)).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <a
          href="/"
          className="text-purple-600 mt-4 inline-block hover:underline"
        >
          ← Xarid qilishni davom ettirish
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full md:w-1/3 bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold mb-4 text-gray-700">
          Buyurtma xulosasi
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between py-2">
            <span>Mahsulotlar ({items.length})</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2">
            <span>Yetkazib berish</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg py-2 border-t">
            <span>Jami narx</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
        <form onSubmit={handleCheckout} className="space-y-4 mt-6">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={13}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-purple-500"
            required
          />
          <input
            type="text"
            placeholder="💬 Telegram username (@username)"
            value={telegram}
            onChange={(e) => setTelegram(e.target.value)}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-purple-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            BUYURTMA BERISH
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Cart;
