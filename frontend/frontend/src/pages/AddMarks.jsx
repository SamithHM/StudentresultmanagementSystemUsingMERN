import React, { useState, useEffect } from "react";
import api from "../api/axios";
import useAuth from "../context/useAuth";
import Navbar from "../components/Navbar";

export default function AddMarks() {
  const { role } = useAuth();
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ studentId: "", subject: "", marks: "" });

  useEffect(() => {
    api.get("/students").then((res) => setStudents(res.data));
  }, []);

  if (role === "student") {
    alert("You cannot add marks!");
    return <h3 className="access-denied">Access Denied</h3>;
  }

  const submit = async (e) => {
    e.preventDefault();

    // FRONTEND VALIDATION → Marks must be between 0 and 30
    const marksValue = Number(form.marks);

    if (isNaN(marksValue) || marksValue < 0 || marksValue > 30) {
      alert("Invalid marks! Marks must be between 0 and 30.");
      return;
    }

    try {
      await api.post("/marks", form);
      alert("Marks added!");
    } catch (err) {
      alert(err.response?.data?.msg || "Error adding marks");
    }
  };

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h2 className="page-title">Add Marks</h2>

        <form className="form-container" onSubmit={submit}>
          <select
            className="input-field"
            onChange={(e) => setForm({ ...form, studentId: e.target.value })}
            required
          >
            <option>Select Student</option>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name} ({s.usn})
              </option>
            ))}
          </select>

          <input
            className="input-field"
            type="text"
            placeholder="Subject"
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            required
          />

          <input
            className="input-field"
            type="number"
            placeholder="Marks (0–30)"
            min="0"
            max="30"
            onChange={(e) => setForm({ ...form, marks: e.target.value })}
            required
          />

          <button className="primary-btn">Add Marks</button>
        </form>
      </div>
    </>
  );
}
