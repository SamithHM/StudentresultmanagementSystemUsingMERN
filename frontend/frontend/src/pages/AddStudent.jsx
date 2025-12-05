import React, { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function AddStudent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    usn: "",
    email: "",
    password: "",
    branch: "",
    semester: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/students", form);
      alert("Student added successfully!");
      navigate("/students"); // Redirect to Manage Students page
    } catch (err) {
      alert(err.response?.data?.msg || "Error adding student");
      console.error(err);
    }
  };

  return (
    <div>
      {/* Top Navigation Bar */}
      <Navbar />

      <div className="form-card">
        <h2>Add Student</h2>

        <form onSubmit={submit}>

          <input
            type="text"
            placeholder="Student Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="USN"
            value={form.usn}
            onChange={(e) => setForm({ ...form, usn: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          {/* Branch Dropdown */}
          <select
            value={form.branch}
            onChange={(e) => setForm({ ...form, branch: e.target.value })}
            required
          >
            <option value="">Select Branch</option>
            <option value="CSE">CSE</option>
            <option value="ISE">ISE</option>
            <option value="ECE">ECE</option>
            <option value="ME">ME</option>
            <option value="CIVIL">CIVIL</option>
          </select>

          {/* Semester Dropdown */}
          <select
            value={form.semester}
            onChange={(e) => setForm({ ...form, semester: e.target.value })}
            required
          >
            <option value="">Select Semester</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>

          <button type="submit">Add Student</button>
        </form>
      </div>
    </div>
  );
}
