import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategory,
  setCategoryName,
  addCategory,
  deleteCategory,
} from "../redux/category/categorySlice";

const Category = () => {
  const dispatch = useDispatch();
  const { category, loading, error, categoryName } = useSelector(
    (state) => state.category
  );

  const [searchTerm, setSearchTerm] = useState(""); 
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    dispatch(fetchCategory());
  }, [dispatch]);

  const handleAddCategory = () => {
    if (!categoryName.trim()) {
      alert("Kategoriya nomini kiriting!");
      return;
    }
    dispatch(addCategory());
  };

  const handleDeleteConfirm = () => {
    setDeleting(true);
    dispatch(deleteCategory(selectedCategory.id));
    setTimeout(() => {
      setDeleting(false);
      setDeleteModalOpen(false);
      setSelectedCategory(null);
    }, 700);
  };
  const handleEditOpen = (cat) => {
    setSelectedCategory(cat);
    setEditName(cat.name);
    setEditModalOpen(true);
  };

  const handleEditConfirm = () => {
    if (!editName.trim()) {
      alert("Kategoriya nomini kiriting!");
      return;
    }
    dispatch({
      type: "category/updateCategory",
      payload: { id: selectedCategory.id, name: editName },
    });
    setEditModalOpen(false);
    setSelectedCategory(null);
  };

  const filteredCategories = category.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-white p-6 rounded-xl shadow-md mb-6 flex flex-col md:flex-row items-center gap-4">
        <input
          type="text"
          placeholder="🔍 Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 shadow-sm"
        />
        <input
          type="text"
          placeholder="Category name"
          value={categoryName}
          onChange={(e) => dispatch(setCategoryName(e.target.value))}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 shadow-sm"
        />
        <button
          onClick={handleAddCategory}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg shadow-md transition-all duration-200"
        >
          ➕ Add Category
        </button>
      </div>

      {error && <div className="text-center text-red-500 py-4">{error}</div>}

      {!loading && !error && (
        <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
          <table className="min-w-full text-sm text-gray-700">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-4 px-6 text-left font-semibold">#</th>
                <th className="py-4 px-6 text-left font-semibold">
                  Category Name
                </th>
                <th className="py-4 px-6 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((cat, index) => (
                  <tr
                    key={cat.id}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="py-4 px-6">{index + 1}</td>
                    <td className="py-4 px-6 font-medium text-gray-800">
                      {cat.name}
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => {
                          setSelectedCategory(cat);
                          setDeleteModalOpen(true);
                        }}
                        className="bg-white text-red-500 border border-red-500 hover:bg-red-500 hover:text-white font-medium py-2 px-4 rounded-lg shadow-sm transition-all duration-200"
                      >
                        🗑 Delete
                      </button>
                      {/* ✏️ Edit */}
                      <button
                        onClick={() => handleEditOpen(cat)}
                        className="ml-3 bg-white text-blue-500 border border-blue-500 hover:bg-blue-500 hover:text-white font-medium py-2 px-4 rounded-lg shadow-sm transition-all duration-200"
                      >
                        ✏️ Edit
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="py-6 text-center text-gray-500">
                    No categories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {deleteModalOpen && selectedCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-96 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              O‘chirish tasdiqlang
            </h2>
            <p className="text-gray-600 mb-6">
              “<b>{selectedCategory.name}</b>” nomli kategoriyani o‘chirishni
              xohlaysizmi?
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleDeleteConfirm}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "O‘chirish"}
              </button>
            </div>
          </div>
        </div>
      )}

      {editModalOpen && selectedCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-96 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Kategoriyani tahrirlash
            </h2>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:border-blue-500 shadow-sm"
            />
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleEditConfirm}
                className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Category;
