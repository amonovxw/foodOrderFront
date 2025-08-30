import React from "react";
import { Navigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const accessToken = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");
  const roles = localStorage.getItem("roles");

  if (!accessToken || !refreshToken || !roles) {
    return <Navigate to={"/login"} replace />;
  }

  return children;
};

export default PrivateRoute;
