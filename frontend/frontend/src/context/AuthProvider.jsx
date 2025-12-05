import React, { useState, useEffect } from "react";
import AuthContext from "./AuthContext";
import { jwtDecode } from "jwt-decode";

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [userId, setUserId] = useState(null);

  // Restore auth from localStorage on refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("srms_token");
    const savedRole = localStorage.getItem("srms_role");

    if (savedToken && savedRole) {
      const decoded = jwtDecode(savedToken);

      setToken(savedToken);
      setRole(savedRole);
      setUserId(decoded.id);
    }
  }, []);

  // Login function
  const login = (jwt, r) => {
    const decoded = jwtDecode(jwt);

    setToken(jwt);
    setRole(r);
    setUserId(decoded.id);

    localStorage.setItem("srms_token", jwt);
    localStorage.setItem("srms_role", r);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("srms_token");
    localStorage.removeItem("srms_role");

    setToken(null);
    setRole(null);
    setUserId(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
