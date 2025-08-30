import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Login = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.login);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch({
      type: "WORK/LOGIN",
      payload: {
        email: data.email,
        password: data.password,
      },
    });
    toast.success("Tizimga muvofaqqiyatli kirdingiz✅", {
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
    navigate("/")
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f6f6] px-4">
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-[#e60023] mb-6">
          Tizimga kirish
        </h2>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
          <input
            type="email"
            placeholder="Email manzilingiz"
            {...register("email", { required: "Email majburiy" })}
            className="border border-gray-300 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#e60023] transition duration-300"
          />
          {errors.email && (
            <p className="text-red-500 -mt-3 ml-1 text-sm">{errors.email.message}</p>
          )}

          <input
            type="password"
            placeholder="Parol"
            {...register("password", { required: "Parol majburiy" })}
            className="border border-gray-300 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#e60023] transition duration-300"
          />
          {errors.password && (
            <p className="text-red-500 -mt-3 ml-1 text-sm">{errors.password.message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#e60023] hover:bg-[#cc001f]"
            } text-white font-bold py-4 rounded-xl cursor-pointer text-lg transition duration-300 shadow-md hover:shadow-lg`}
          >
            {loading ? "Yuklanmoqda..." : "Kirish"}
          </button>
        </form>

        {error && (
          <p className="mt-4 text-red-500 text-center font-semibold">{error}</p>
        )}
        <Link to={"/register"}>
        <p className="mt-6 text-center text-gray-600 text-sm">
          Hisobingiz yo‘qmi?{" "}
          <span className="text-[#e60023] cursor-pointer hover:underline">
            Ro‘yxatdan o‘tish
          </span>
        </p></Link>
        
      </div>
    </div>
  );
};

export default Login;
