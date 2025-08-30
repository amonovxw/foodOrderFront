// Customer.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const Customer = () => {
  const dispatch = useDispatch();
  const { customers } = useSelector((state) => state.customer);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    dispatch({ type: "GET/CUSTOMERS" });
  }, [dispatch]);

  const handleDelete = (id) => {
    if (!id) {
      toast.error("❌ Invalid student ID!");
      return;
    }
    if (window.confirm("🚨 Are you sure you want to delete this student?")) {
      setLoadingId(id);
      dispatch({ type: "DELETE/CUSTOMERS", payload: id });
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">📋 Students List</h2>
      <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-gray-100">
        <table className="min-w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-white border-b border-gray-200">
              <th className="py-4 text-lg px-6 text-left font-semibold text-gray-600">#</th>
              <th className="py-4 text-lg px-6 text-left font-semibold text-gray-600">Phone</th>
              <th className="py-4 text-lg px-6 text-left font-semibold text-gray-600">Email</th>
              <th className="py-4 text-lg px-6 text-center font-semibold text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.length > 0 ? (
              customers.map((student, index) => (
                <tr key={student.id || index} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="py-4 px-6 border-b border-gray-100">{index + 1}</td>
                  <td className="py-4 px-6 border-b border-gray-100 font-medium text-gray-800">{student.username}</td>
                  <td className="py-4 px-6 border-b font-medium text-gray-800 border-gray-100">{student.email}</td>
                  <td className="py-4 px-6 border-b border-gray-100 text-center">
                    <button
                      onClick={() => handleDelete(student.uuid)} 
                      disabled={loadingId === student.id}
                      className={`${
                        loadingId === student.id ? "bg-gray-400" : "bg-red-500 hover:bg-red-600"
                      } text-white font-medium py-2 px-4 rounded-lg shadow-md transition-all duration-200`}
                    >
                      {loadingId === student.id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-6 text-center text-gray-500 border-b border-gray-100">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customer;
