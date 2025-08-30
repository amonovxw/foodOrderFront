import axios from "axios";
import React, { useEffect, useState, useMemo } from "react";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt, FaUserCircle } from "react-icons/fa";
import { IoRefresh, IoTrash } from "react-icons/io5";

const Applications = () => {
  const [arr, setArr] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const fetchApplications = async () => {
    try {
      setErr("");
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/application/get");
      setArr(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      setErr("Ma'lumotlarni olib kelishda xatolik yuz berdi. Qayta urinib ko‘ring.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Haqiqatan ham ushbu arizani o‘chirmoqchimisiz?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/application/delete/${id}`);
      setArr((prev) => prev.filter((item) => item.id !== id));
    } catch (e) {
      console.error(e);
      alert("O‘chirishda xatolik yuz berdi!");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const list = useMemo(() => {
    const clone = [...arr];
    clone.sort((a, b) => {
      const ad = new Date(a?.createdAt || 0).getTime();
      const bd = new Date(b?.createdAt || 0).getTime();
      return bd - ad;
    });
    return clone;
  }, [arr]);

  return (
    <div className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
            📋 Applications
          </h1>
          <button
            onClick={fetchApplications}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:shadow-sm active:scale-[0.98] transition"
          >
            <IoRefresh className="text-lg" />
            Yangilash
          </button>
        </div>
        {err && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {err}
          </div>
        )}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gray-100 animate-pulse" />
                  <div className="flex-1">
                    <div className="h-4 w-40 bg-gray-100 rounded animate-pulse mb-2" />
                    <div className="h-3 w-24 bg-gray-100 rounded animate-pulse" />
                  </div>
                </div>
                <div className="h-3 w-48 bg-gray-100 rounded animate-pulse mb-3" />
                <div className="h-3 w-56 bg-gray-100 rounded animate-pulse" />
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-16">
            <FaUserCircle className="text-5xl text-gray-300 mb-3" />
            <p className="text-gray-600">Hozircha arizalar yo‘q.</p>
            <p className="text-gray-400 text-sm">Yangi ariza tushganda shu yerda ko‘rasiz.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((item, index) => (
              <div
                key={item?.id ?? index}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
              >
                <button
                  onClick={() => handleDelete(item?.id)}
                  className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition"
                >
                  <IoTrash />
                </button>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100" />
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                    <FaUserCircle className="text-2xl" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-gray-900">
                      Application {index + 1}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {item?.createdAt
                        ? new Date(item.createdAt).toLocaleString()
                        : "Yangi ariza"}
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-700">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100">
                      <FaPhoneAlt className="text-sm" />
                    </span>
                    <span className="truncate font-medium">
                      {item?.phone || "—"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100">
                      <MdEmail className="text-base" />
                    </span>
                    <span className="truncate">{item?.email || "—"}</span>
                  </div>
                  {item?.description && (
                    <div className="mt-2 rounded-xl border border-gray-100 bg-gray-50/60 p-3 text-sm text-gray-600 line-clamp-3">
                      {item.description}
                    </div>
                  )}
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-gray-900/0 transition group-hover:ring-1 group-hover:ring-gray-900/5" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications;
