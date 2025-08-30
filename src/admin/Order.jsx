import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaShoppingCart,
  FaPhoneAlt,
  FaTrash,
} from "react-icons/fa";
import { toast } from "react-toastify";

const Order = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = () => {
    axios
      .get("http://localhost:5000/api/cart/all")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  };

  const getStatusColor = (status) => {
    if (status === "Completed") return "text-green-600";
    if (status === "Pending") return "text-yellow-500";
    if (status === "Cancelled") return "text-red-600";
    return "text-gray-600";
  };

  const getStatusIcon = (status) => {
    if (status === "Completed") return <FaCheckCircle />;
    if (status === "Pending") return <FaShoppingCart />;
    if (status === "Cancelled") return <FaTimesCircle />;
    return null;
  };

  const handleCartDelete = (id) => {
    console.log(id);
    axios({
      url: `http://localhost:5000/api/cart/delete/${id}`,
      method: "DELETE",
    }).then((res) => {
      fetchCart();
      toast.success("Order successfully deleted✅");
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">My Orders</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-3xl shadow-2xl p-6 hover:scale-105 transform transition duration-300"
          >
            <img
              src={`http://localhost:5000/uploads/${order.image}`}
              alt={order.title}
              className="w-full h-48 object-cover rounded-2xl mb-4"
            />

            <h2 className="text-2xl font-bold text-gray-900">{order.title}</h2>
            <p className="text-gray-600 mt-2">{order.description}</p>

            <div className="flex justify-between items-center mt-4">
              <span className="text-indigo-600 font-semibold text-lg">
                ${order.price}
              </span>
              <span
                className={`flex items-center bg-green-400 p-1 rounded-2xl text-white cursor-pointer gap-2 font-semibold ${getStatusColor(
                  order.status
                )}`}
              >
                {getStatusIcon(order.status)}{" "}
                {order.status || (order.active ? "Active" : "Pending")}
              </span>
            </div>
            <div className="flex justify-between items-center mt-4">
              <div className="flex items-center gap-2 text-gray-500">
                <FaPhoneAlt /> <span>{order.phone}</span>
              </div>
              <p className="text-gray-400 text-sm">{order.username}</p>

              <button
                onClick={() => handleCartDelete(order.id)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-red-500 text-white shadow-md hover:bg-red-600 hover:shadow-lg transition duration-300"
              >
                <FaTrash className=" cursor-pointer text-lg" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Order;
