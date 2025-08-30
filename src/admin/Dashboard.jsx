import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FaList,
  FaUtensils,
  FaShoppingCart,
  FaUserGraduate,
} from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const Dashboard = () => {
  const [categoryCount, setCategoryCount] = useState(0);
  const [foodCount, setFoodCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [application, setApplicatoons] = useState(0);
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    fetchCategory();
    fetchFood();
    fetchOrder();
    fetchStudent();
    fetchApplications();
  }, []);

  const fetchCategory = () => {
    axios.get("http://localhost:5000/api/category/get").then((res) => {
      setCategoryCount(res.data.length);
    });
  };

  const fetchFood = () => {
    axios.get("http://localhost:5000/api/foods/get").then((res) => {
      setFoodCount(res.data.length);
    });
  };

  const fetchOrder = () => {
    axios.get("http://localhost:5000/api/cart/all").then((res) => {
      setOrderCount(res.data.length);
    });
  };

  const fetchStudent = () => {
    axios({
      url: "http://localhost:5000/api/student/get",
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    }).then((res) => {
      setStudentCount(res.data.length);
    });
  };

  const fetchApplications = () => {
    axios({
      url: "http://localhost:5000/api/application/get",
      method: "GET",
    }).then((res) => {
      console.log(res.data);
      setApplicatoons(res.data.length);
    });
  };

  const data = [
    { name: "Categories", value: categoryCount },
    { name: "Foods", value: foodCount },
    { name: "Orders", value: orderCount },
    { name: "Students", value: studentCount },
    { name: "Application", value: application },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800">📊 Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back, Admin 👋 Manage everything in one place.
        </p>
      </div>

      <div className="mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-4 bg-blue-100 text-blue-600 rounded-xl">
              <FaList className="text-3xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Categories
              </h2>
              <p className="text-gray-600 text-2xl font-bold">
                {categoryCount}
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-4 bg-green-100 text-green-600 rounded-xl">
              <FaUtensils className="text-3xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Foods</h2>
              <p className="text-gray-600 text-2xl font-bold">{foodCount}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-4 bg-yellow-100 text-yellow-600 rounded-xl">
              <FaShoppingCart className="text-3xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Orders</h2>
              <p className="text-gray-600 text-2xl font-bold">{orderCount}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-4 bg-red-100 text-red-600 rounded-xl">
              <FaUserGraduate className="text-3xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Students</h2>
              <p className="text-gray-600 text-2xl font-bold">{studentCount}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-4 bg-purple-100 text-purple-600 rounded-xl">
              <FaUserGraduate className="text-3xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Applications
              </h2>
              <p className="text-gray-600 text-2xl font-bold">{application}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          📈 Analytics Overview
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#6366F1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
