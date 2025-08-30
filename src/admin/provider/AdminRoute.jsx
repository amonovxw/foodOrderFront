import React from "react";
import { Navigate } from "react-router";

const AdminRoute = ({ children }) => {
  const roles = localStorage.getItem("roles") || [];

  if (!roles.includes("ROLE_ADMIN")) {
    return <Navigate to="/not-found" replace />;
  }

  return children;
};

export default AdminRoute;
