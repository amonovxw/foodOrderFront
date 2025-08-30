import axios from "axios";
import React, { useEffect, useState } from "react";
import { AiOutlineShoppingCart, AiOutlineHeart } from "react-icons/ai";
import { FiClock } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { addToCartRequest } from "../redux/cart/cartSlice";

export default function FoodComponents() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <FoodCard />
      </div>
    </div>
  );
}

function FoodCard() {
  const [foods, setFoods] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/foods/get");
      setFoods(res.data);
    } catch (err) {
      console.error("Error fetching foods:", err);
    }
  };

  const handleDetailsClick = (foodId) => {
    navigate(`/food-details/${foodId}`);
  };

  const handleAddCart = (food) => {
    dispatch(addToCartRequest(food));
  };

  return (
    <>
      {foods.map((item, index) => (
        <div
          key={item._id || index}
          className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
        >
          {/* Image */}
          <div
            className="relative cursor-pointer w-full h-60 bg-gray-50 flex items-center justify-center group"
            onClick={() => handleDetailsClick(item._id)}
          >
            {item.images?.length > 0 ? (
              <img
                src={`http://localhost:5000/uploads/${item.images[0].path.replace(
                  /\s/g,
                  "%20"
                )}`}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="text-gray-400 flex items-center justify-center h-full w-full bg-gray-100">
                No Image Available
              </div>
            )}

            {item.discount && (
              <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                -{item.discount}% OFF
              </div>
            )}
            {item.isPopular && (
              <div className="absolute bottom-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center">
                <BsStars className="mr-1" /> Popular
              </div>
            )}
          </div>
          <div className="p-4 flex flex-col flex-grow">
            <div className="flex justify-between items-start mb-2">
              <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">
                {item.name}
              </h2>
              {item.preparationTime && (
                <div className="flex items-center text-gray-500 text-xs">
                  <FiClock className="mr-1" />
                  {item.preparationTime} min
                </div>
              )}
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {item.description ||
                "Delicious food item with premium ingredients"}
            </p>

            <div className="mt-auto">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl font-bold text-green-600">
                  {item.price?.toLocaleString()} $
                </span>
                {item.oldPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    {item.oldPrice.toLocaleString()} $
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleDetailsClick(item.id)}
                  className="w-full bg-pink-600 hover:bg-pink-700 text-white font-medium rounded-lg py-2 px-3 text-sm"
                >
                  Tavsifi
                </button>
                <button
                  onClick={() => handleAddCart(item)}
                  className="flex items-center justify-center gap-1 bg-gray-100 hover:bg-gray-200 rounded-lg py-2 px-3 text-sm text-gray-700 border"
                >
                  <AiOutlineShoppingCart size={18} /> Savatga
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
