import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const Application = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const onSubmit = (data) => {
    const formData = {
      phone: data.phone,
      email: data.email,
      description: data.description,
    };
    axios({
      url: "http://localhost:5000/api/application/add",
      method: "POST",
      data: formData,
    }).then(() => {
      toast.success("Ariza muvofaqqiyatli yuborildi✅");
      navigate("/");
    });
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-10 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
          📩 Ariza yuborish
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-left font-medium text-gray-700 mb-2">
              Elektron pochta
            </label>
            <input
              {...register("email", {
                required: "Email kiritish shart!",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Email no'togri formatda!",
                },
              })}
              type="email"
              placeholder="example@mail.com"
              className="w-full px-4 py-3 border rounded-xl text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            />
            {errors.email && (
              <p className="text-red-400 text-sm">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-left font-medium text-gray-700 mb-2">
              Telefon raqam
            </label>
            <input
              {...register("phone", {
                required: "Telefon raqam kirish shart!",
                validate: {
                  startsWith: (value) =>
                    value.startsWith("+998") ||
                    "Raqam +998 bilan boshlanishi kerak!",
                  length: (value) =>
                    value.length === 13 ||
                    "Raqam uzunligi 13ta bo'lishi shart!",
                },
              })}
              type="tel"
              maxLength={13}
              defaultValue={"+998"}
              placeholder="+998 90 123 45 67"
              className="w-full px-4 py-3 border rounded-xl text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-left font-medium text-gray-700 mb-2">
              Asosiy mavzu
            </label>
            <textarea
              rows="4"
              {...register("description", {
                required: "Ariza bo'lishi shart!",
                minLength: {
                  value: 10,
                  message: "Kamida 10ta belgi yozing!",
                },
              })}
              placeholder="Arizangizni shu yerda yozing..."
              className="w-full px-4 py-3 border rounded-xl text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm resize-none"
            ></textarea>
            {errors.description && (
              <p className="text-red-500 text-sm">
                {errors.description.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-lg transition transform hover:scale-105"
          >
            Yuborish
          </button>
        </form>
      </div>
    </div>
  );
};

export default Application;
