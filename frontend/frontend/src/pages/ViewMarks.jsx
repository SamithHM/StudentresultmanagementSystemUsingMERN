import React, { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function ViewMarks() {
  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    api.get("/students").then((res) => setStudents(res.data));
  }, []);

  const loadMarks = () => {
    if (!selectedId) return;
    api.get(`/marks/${selectedId}`).then((res) => setMarks(res.data));
  };

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h2 className="page-title">View Student Marks</h2>

        <div className="form-container">
          <select
            className="input-field"
            onChange={(e) => setSelectedId(e.target.value)}
          >
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name} ({s.usn})
              </option>
            ))}
          </select>

          <button className="primary-btn" onClick={loadMarks}>
            View Marks
          </button>
        </div>

        {marks.length > 0 && (
          <table className="styled-table fade-in">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Marks</th>
              </tr>
            </thead>

            <tbody>
              {marks.map((m) => (
                <tr key={m._id}>
                  <td>{m.subject}</td>
                  <td>{m.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {marks.length === 0 && selectedId && (
          <p className="no-data">No marks available.</p>
        )}
      </div>
    </>
  );
}
