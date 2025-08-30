import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const FoodsComponent = () => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = () => {
    axios({
      url: "http://localhost:5000/api/foods/get",
      method: "GET",
    }).then((res) => {
      setFoods(res.data);
    });
  };

  return (
    <div className="p-10 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 min-h-screen">
      <h1 className="text-4xl font-extrabold text-center text-green-700 mb-10 drop-shadow">
        🍽 Bizning Maxsus Taomlar
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {foods.map((food) => (
          <div
            key={food.id}
            className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
          >
            {food.images?.length > 0 && (
              <div className="relative">
                <img
                  src={`http://localhost:5000/uploads/${food.images[0].path}`}
                  alt={food.name}
                  className="w-full h-56 object-cover"
                />
                <span className="absolute top-3 right-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full shadow">
                  {food.category?.name}
                </span>
              </div>
            )}
            <div className="p-6 flex flex-col justify-between h-[250px]">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {food.name}
                </h2>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {food.description}
                </p>
              </div>

              <div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xl font-extrabold text-green-600">
                    ${food.price}
                  </span>
                </div>
                <Link to={"/"}>
                  <button className="mt-5 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                    Savatga qo‘shish 🛒
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodsComponent;
