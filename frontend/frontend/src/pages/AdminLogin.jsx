import React, { useState } from "react";
import api from "../api/axios";
import useAuth from "../context/useAuth";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [form, setForm] = useState({ username: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/admin/login", form);
      login(res.data.token, "admin");
      navigate("/admin/dashboard");
    } catch (err) {
      setError("Invalid credentials",err);
    }
  };

  return (
    <div className="form-wrapper">
      <h2 className="login-title">Admin Login</h2>

      <form className="login-form" onSubmit={submit}>
        {error && <p className="error-text">{error}</p>}

        <input
          type="text"
          className="login-input"
          placeholder="Enter Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          className="login-input"
          placeholder="Enter Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="login-btn">Login</button>
      </form>
    </div>
  );
}
