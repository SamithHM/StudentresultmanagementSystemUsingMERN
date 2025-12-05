import React from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../context/useAuth";

export default function ProtectedRoute({ children, role }) {
  const { token, role: userRole } = useAuth();   // ✅ FIXED HERE

  // If not logged in → redirect to login page
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  // If role mismatch → deny access
  if (role && userRole !== role) {
    return (
      <h2 style={{ textAlign: "center", color: "red", marginTop: "50px" }}>
        Access Denied
      </h2>
    );
  }

  return children;
}
