import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, success, error } = useSelector((state) => state.register);

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const fullPhone = `+998${data.phone}`;
    const finalData = { ...data, phone: fullPhone };
    dispatch({ type: "REGISTER/START", payload: finalData });
  };

  useEffect(() => {
    if (success) {
      toast.success("Muvofaqqiyatli ro'yhatdan o‘tdingiz ✅", {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        icon: "✅",
        className: "custom-toast",
        bodyClassName: "custom-toast-body",
      });
      reset();
      navigate("/login");
    }

    if (error) {
      toast.error(error);
    }
  }, [success, error, navigate, reset]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f6f6] px-4">
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-[#e60023] mb-6">
          Ro‘yxatdan o‘tish
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div>
            <input
              type="email"
              placeholder="Email manzilingiz"
              {...register("email", { required: "Email majburiy" })}
              className="w-full border border-gray-300 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#e60023]"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Parol"
              {...register("password", {
                required: "Parol majburiy",
                minLength: {
                  value: 6,
                  message: "Parol kamida 6 ta belgidan iborat bo'lishi kerak",
                },
              })}
              className="w-full border border-gray-300 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#e60023] pr-12"
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 cursor-pointer text-gray-500"
            >
              {showPassword ? <FaEyeSlash size={22} /> : <FaEye size={22} />}
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Foydalanuvchi nomi"
              {...register("username", { required: "Foydalanuvchi nomi kerak" })}
              className="w-full border border-gray-300 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#e60023]"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>
          <div className="relative">
            <div className="flex items-center">
              <span className="px-4 py-4 text-lg border border-gray-300 bg-gray-100 rounded-l-xl">
                +998
              </span>
              <input
                type="text"
                placeholder="90 123 45 67"
                {...register("phone", {
                  required: "Telefon raqam kerak",
                  pattern: {
                    value: /^\d{9}$/,
                    message: "9 ta raqam kiriting: masalan, 901234567",
                  },
                })}
                className="w-full border border-l-0 border-gray-300 rounded-r-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#e60023]"
              />
            </div>
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`bg-[#e60023] hover:bg-[#cc001f] text-white font-bold py-4 rounded-xl text-lg transition duration-300 shadow-md hover:shadow-lg ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Yuklanmoqda..." : "Ro‘yxatdan o‘tish"}
          </button>
        </form>

        <Link to="/login">
          <p className="mt-6 text-center text-gray-600 text-sm">
            Hisobingiz bormi?{" "}
            <span className="text-[#e60023] cursor-pointer hover:underline">
              Kirish
            </span>
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Register;
