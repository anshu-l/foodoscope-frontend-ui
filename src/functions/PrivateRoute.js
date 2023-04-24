import React, { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute() {
  const { authenticateUser } = useAuth();
  return authenticateUser() ? <Outlet /> : <Navigate to="/login" />;
}
