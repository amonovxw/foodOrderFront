import axios from "axios";
import React, { useEffect, useState } from "react";

const CategoryComponent = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = () => {
    axios({
      url: "http://localhost:5000/api/category/get",
      method: "GET",
    }).then((res) => {
      setCategories(res.data);
    });
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-center text-green-700 mb-10">
        🏷 Kategoriyalar
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white text-center py-8 px-5 rounded-2xl shadow-md hover:shadow-xl border border-gray-200 hover:border-green-500 transition-all duration-300 cursor-pointer"
          >
            <h2 className="text-xl font-semibold text-gray-800 hover:text-green-600 transition">
              {cat.name}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryComponent;
