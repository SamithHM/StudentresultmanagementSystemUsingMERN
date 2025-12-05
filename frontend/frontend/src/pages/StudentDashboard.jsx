import React, { useEffect, useState } from "react";
import useAuth from "../context/useAuth";
import api from "../api/axios";
import Navbar from "../components/Navbar";   // ✅ Added Navbar

export default function StudentDashboard() {
  const { userId } = useAuth();
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    if (!userId) return;

    api.get(`/marks/${userId}`).then((res) => setMarks(res.data));
  }, [userId]);

  return (
    <div>
      {/* TOP NAVBAR */}
      <Navbar />

      <div className="student-dashboard-container">

        <h2 className="student-dashboard-title">My Marks</h2>

        <div className="marks-card">
          <table className="styled-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Marks</th>
              </tr>
            </thead>

            <tbody>
              {marks.length === 0 ? (
                <tr>
                  <td colSpan="2" style={{ textAlign: "center", padding: "20px" }}>
                    No marks added yet.
                  </td>
                </tr>
              ) : (
                marks.map((m) => (
                  <tr key={m._id}>
                    <td>{m.subject}</td>
                    <td>{m.marks}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
