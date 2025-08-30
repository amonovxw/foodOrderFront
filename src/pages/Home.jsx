import React, { useState } from "react";
import Navbar from "../navbar/Navbar";
import FoodComponents from "../components/FoodComponents";

const Home = () => {

  return (
    <div>
      <Navbar />
      <FoodComponents />
    </div>
  );
};

export default Home;
