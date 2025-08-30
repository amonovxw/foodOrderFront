import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

const COLORS = ["#FF8042", "#0088FE", "#00C49F", "#FFBB28", "#AA336A"];

// 📌 Custom Tooltip (kategoriya uchun)
const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value, percent } = payload[0].payload;
    return (
      <div
        style={{
          background: "#1e1e2f",
          padding: "8px 12px",
          borderRadius: "8px",
          color: "#fff",
          fontSize: "14px",
        }}
      >
        <strong>{name}</strong>
        <div>Mahsulotlar: {value} ta</div>
        <div>Foiz: {(percent * 100).toFixed(1)}%</div>
      </div>
    );
  }
  return null;
};

const Analytics = () => {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchFood();
    fetchCategory();
  }, []);

  const fetchFood = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/foods/get");
      setFoods(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategory = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/category/get");
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 📊 Kategoriya bo‘yicha food soni
  const categoryData = categories.map((cat) => ({
    name: cat.name,
    value: foods.filter((f) => f.category?.id === cat.id).length,
  }));

  // 📈 Narxlar bo‘yicha data
  const priceData = foods.map((f) => ({
    name: f.name,
    price: f.price,
  }));

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        📊 Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-white p-4 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Narxlar taqqoslanishi</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="price" fill="#8884d8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-4 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Kategoriya bo‘yicha mahsulotlar</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {categoryData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    stroke="#fff"
                    strokeWidth={2}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomPieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
  