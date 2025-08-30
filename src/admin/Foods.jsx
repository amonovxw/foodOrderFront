import axios from "axios";
import React, { useEffect, useState } from "react";
import Rodal from "rodal";
import "rodal/lib/rodal.css";

const Foods = () => {
  const [categories, setCategories] = useState([]);
  const [visible, setVisible] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [url, setUrl] = useState(null);
  const [categoryId, setCategoryId] = useState("");

  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetchCategories();
    fetchFoods();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/category/get");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const fetchFoods = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/foods/get");
      setFoods(res.data);
    } catch (err) {
      console.error("Error fetching foods:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const foodData = {
        name,
        description,
        price,
        category: { id: categoryId },
      };

      const formData = new FormData();
      formData.append("food", JSON.stringify(foodData));
      if (url) {
        formData.append("files", url);
      }

      const res = await axios.post(
        "http://localhost:5000/api/foods/add",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      console.log("✅ Food added successfully:", res.data);
      setName("");
      setDescription("");
      setPrice("");
      setCategoryId("");
      setUrl(null);
      setVisible(false);
      fetchFoods();
    } catch (err) {
      console.error("❌ Error adding food:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/foods/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      fetchFoods();
    } catch (err) {
      console.error("❌ Error deleting food:", err);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Foods grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-6">
        {foods?.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-transform transform hover:-translate-y-1 cursor-pointer border border-gray-100"
          >
            {/* Image */}
            <div className="relative w-full h-60 bg-gray-50">
              {item.images?.length > 0 ? (
                <img
                  src={`http://localhost:5000/uploads/${item.images[0].path.replace(/\s/g, "%20")}`}
                  alt={item.name}
                  className="w-full h-full object-contain p-3"
                />
              ) : (
                <span className="flex items-center justify-center h-full text-gray-400">
                  No Image
                </span>
              )}

              {/* Badge */}
              <span className="absolute top-3 left-3 bg-pink-500 text-white text-xs font-semibold px-2 py-0.5 rounded">
                Arzon narx
              </span>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col">
              {/* Price */}
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-purple-600">
                  ${item.price}
                </span>
                <span className="text-xs text-gray-400 line-through">
                  ${Math.round(item.price * 1.1)}
                </span>
              </div>

              {/* Monthly */}
              <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-0.5 rounded w-max mt-1">
                {Math.round(item.price / 12)} $/oy
              </span>

              {/* Name */}
              <h3 className="mt-2 text-sm font-medium text-gray-800 line-clamp-2">
                {item.name}
              </h3>
              <p className="text-xs text-gray-500 line-clamp-2">
                {item.description}
              </p>

              {/* Rating */}
              <div className="flex items-center text-xs text-yellow-500 mt-2">
                ⭐⭐⭐⭐⭐ <span className="ml-1 text-gray-500">(161)</span>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(item.id)}
                className="mt-3 py-2 text-sm font-semibold bg-red-500 hover:bg-red-600 text-white rounded-lg"
              >
                🗑 O‘chirish
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add button */}
      <div className="p-6 flex justify-center">
        <button
          onClick={() => setVisible(true)}
          className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition"
        >
          🍽 Add Food
        </button>
      </div>

      {/* Modal */}
      <Rodal
        visible={visible}
        onClose={() => setVisible(false)}
        width={480}
        height={580}
        customStyles={{
          borderRadius: "1.5rem",
          padding: "2rem",
          background: "white",
          boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
        }}
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-amber-500">
          Add New Food
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Food Name"
            className="p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
            required
          />
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Description"
            className="p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm h-24 resize-none"
            required
          />
          <input
            type="number"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="Price"
            className="p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
            required
          />
          <select
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            className="p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
            required
          >
            <option value="">Select a Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <input
            type="file"
            onChange={(event) => setUrl(event.target.files[0])}
            className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-100 file:text-amber-600 hover:file:bg-amber-200"
          />
          <button
            type="submit"
            className="py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-md"
          >
            ✅ Save Food
          </button>
        </form>
      </Rodal>
    </div>
  );
};

export default Foods;
