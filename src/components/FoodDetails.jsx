import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  BsStars,
  BsClock,
  BsCurrencyDollar,
  BsFire,
  BsNutFill,
} from "react-icons/bs";
import { FiClock, FiShoppingBag } from "react-icons/fi";
import {
  FaShoppingCart,
  FaHeart,
  FaShare,
  FaLeaf,
  FaPepperHot,
} from "react-icons/fa";
import {
  GiMeal,
  GiHotSpices,
  GiMeat,
  GiChicken,
  GiWheat,
} from "react-icons/gi"; 
import { IoMdNutrition } from "react-icons/io";
import { RiVipCrownFill } from "react-icons/ri";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const FoodDetails = () => {
  const { foodId } = useParams();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("details");

  useEffect(() => {
    const fetchFoodDetails = async () => {
      try {
        if (!foodId) {
          throw new Error("Food ID is missing");
        }
        const res = await axios.get(
          `http://localhost:5000/api/foods/get/${foodId}`
        );
        setFood(res.data);
      } catch (err) {
        console.error("Error fetching food details:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFoodDetails();
  }, [foodId]);

  const handleQuantityChange = (value) => {
    const newQuantity = quantity + value;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  if (loading)
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="md:flex gap-8">
            <div className="md:w-1/2">
              <Skeleton height={700} className="rounded-xl" />
            </div>
            <div className="md:w-1/2 mt-6 md:mt-0">
              <Skeleton width={200} height={30} />
              <Skeleton width={100} height={20} className="mt-2" />
              <Skeleton width={150} height={30} className="mt-6" />
              <Skeleton width={300} height={50} className="mt-8 rounded-lg" />
              <Skeleton height={200} className="mt-6 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="max-w-md mx-auto bg-red-50 border border-red-200 rounded-xl p-6">
          <h2 className="text-xl font-bold text-red-600 mb-2">Error</h2>
          <p className="text-red-500">{error}</p>
        </div>
      </div>
    );

  if (!food)
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="max-w-md mx-auto bg-gray-50 border border-gray-200 rounded-xl p-6">
          <GiMeal className="mx-auto text-5xl text-gray-400 mb-4" />
          <h2 className="text-xl font-bold text-gray-700 mb-2">
            Food Not Found
          </h2>
        </div>
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white py-2 px-6 flex items-center">
          <RiVipCrownFill className="mr-2" />
          <span className="font-medium">Premium Selection</span>
        </div>

        <div className="md:flex">
          <div className="md:w-1/2 p-6 relative">
            <div className="relative h-[600px] bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center shadow-inner">
              {food.images?.length > 0 ? (
                <img
                  src={`http://localhost:5000/uploads/${food.images[0].path.replace(
                    /\s/g,
                    "%20"
                  )}`}
                  alt={food.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center text-gray-400">
                  <GiMeal className="text-6xl mb-4" />
                  <span>No Image Available</span>
                </div>
              )}

              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {food.isPopular && (
                  <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <BsStars className="mr-1" /> Popular
                  </div>
                )}
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <FaLeaf className="mr-1" /> Fresh
                </div>
              </div>
            </div>

            {food.images?.length > 1 && (
              <div className="flex justify-center mt-4 space-x-2">
                {food.images.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full ${
                      index === 0 ? "bg-amber-500" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="p-8 md:w-1/2">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 font-serif">
                  {food.name}
                </h1>
                {food.category && (
                  <span className="inline-block mt-2 bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full flex items-center">
                    <GiMeat className="mr-1" /> {food.category.name}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-3 rounded-full transition-all duration-300 ${
                    isFavorite
                      ? "text-red-500 bg-red-50 shadow-inner"
                      : "text-gray-400 hover:text-red-500 hover:bg-red-50"
                  }`}
                >
                  <FaHeart className="text-xl" />
                </button>
                <button className="p-3 rounded-full text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-all duration-300">
                  <FaShare className="text-xl" />
                </button>
              </div>
            </div>

            <div className="mb-6 p-4 bg-amber-50 rounded-lg border border-amber-100">
              <div className="flex items-end gap-3">
                <span className="text-3xl font-bold text-amber-600">
                  ${food.price?.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500 mb-1">
                  + delivery fee
                </span>
              </div>
              <div className="flex items-center mt-2 text-sm text-gray-600">
                <FiShoppingBag className="mr-2" />
                <span>Free delivery on orders over $20</span>
              </div>
            </div>

           
          

            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab("details")}
                  className={`py-3 px-1 font-medium text-sm border-b-2 ${
                    activeTab === "details"
                      ? "border-amber-500 text-amber-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Details
                </button>
                <button
                  onClick={() => setActiveTab("nutrition")}
                  className={`py-3 px-1 font-medium text-sm border-b-2 ${
                    activeTab === "nutrition"
                      ? "border-amber-500 text-amber-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Nutrition
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`py-3 px-1 font-medium text-sm border-b-2 ${
                    activeTab === "reviews"
                      ? "border-amber-500 text-amber-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Reviews
                </button>
              </nav>
            </div>

            <div className="mb-8">
              {activeTab === "details" && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">
                    About this dish
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {food.description ||
                      "No description available for this delicious dish."}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">
                      Key Features
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <GiHotSpices className="mr-2 text-amber-500" /> Spicy
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <GiWheat className="mr-2 text-amber-500" /> Gluten Free{" "}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <BsFire className="mr-2 text-amber-500" /> High Protein
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <FaPepperHot className="mr-2 text-amber-500" /> Low Carb
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "nutrition" && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">
                    Nutritional Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Calories</span>
                        <span className="font-medium">450 kcal</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-amber-500 h-2 rounded-full"
                          style={{ width: "70%" }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Protein</span>
                        <span className="font-medium">35g</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: "85%" }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Carbs</span>
                        <span className="font-medium">25g</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: "40%" }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Fat</span>
                        <span className="font-medium">18g</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-red-500 h-2 rounded-full"
                          style={{ width: "30%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">
                    Customer Reviews
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-500 italic">
                      No reviews yet. Be the first to review this product!
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <div className="flex items-start">
                <div className="bg-white p-2 rounded-full mr-3 shadow-sm">
                  <GiMeal className="text-blue-500 text-xl" />
                </div>
                <div>
                  <h4 className="font-medium text-blue-800 mb-1">
                    Chef's Recommendation
                  </h4>
                  <p className="text-sm text-blue-600">
                    This dish pairs perfectly with our homemade lemonade or
                    traditional ayran.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
