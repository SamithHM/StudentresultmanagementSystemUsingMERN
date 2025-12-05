import React, { useState } from "react";
import api from "../api/axios";
import useAuth from "../context/useAuth";
import { useNavigate } from "react-router-dom";

export default function StudentLogin() {
  const [form, setForm] = useState({ usn: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/student/login", form);
      login(res.data.token, "student");
      navigate("/student/dashboard");

    } catch (err) {

      // ✅ FIX: show backend error instead of always "Invalid credentials"
      if (err.response?.data?.msg) {
        setError(err.response.data.msg);
      } else {
        setError("Something went wrong");
      }
    }
  };

  return (
    <div className="form-wrapper">
      <h2 className="login-title">Student Login</h2>

      <form className="login-form" onSubmit={submit}>
        {error && <p className="error-text">{error}</p>}

        <input
          type="text"
          className="login-input"
          placeholder="Enter USN"
          onChange={(e) => setForm({ ...form, usn: e.target.value })}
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
