import React from "react";
import about from "../assets/logo.png";
import Header from "./Header";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center">
            <img
              src={about}
              alt="About us"
              className="w-80 md:w-[400px] rounded-2xl shadow-lg hover:scale-105 transition duration-300"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 border-l-4 border-blue-600 pl-3">
              About Us
            </h2>
            <p className="text-gray-600 leading-relaxed text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Recusandae libero fugiat amet sequi, perferendis omnis
              exercitationem velit. Voluptatem doloremque quaerat eius, placeat
              id veritatis vitae provident velit saepe quos nihil, ad sed
              explicabo illo beatae dolorem! Commodi tenetur quae itaque ducimus
              quaerat asperiores, voluptates fugiat totam autem quo dolorem
              labore, expedita facilis tempora sequi, dolor aut nesciunt
              exercitationem perspiciatis molestias! Dignissimos non et numquam
              illum nesciunt, expedita dicta magni ipsa perferendis, qui saepe
              deleniti modi nostrum eveniet ullam, consectetur quibusdam ab.
              Assumenda, ea. Delectus eum ipsam ad rem? Exercitationem, ratione
              sequi voluptate rerum et suscipit nihil voluptatibus esse quos
              pariatur.
            </p>

            <button
              onClick={() => (window.location.href = "https://t.me/amonovvwx")}
              className="mt-6 bg-blue-600 cursor-pointer text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
