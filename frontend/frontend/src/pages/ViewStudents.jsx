import React, { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function ViewStudents() {
  const [students, setStudents] = useState([]);

  // Load students on page load
 

  // Function to fetch all students
  const loadStudents = () => {
    api.get("/students").then((res) => setStudents(res.data));
  };
  useEffect(() => {
    loadStudents();
  }, []);

  // Delete student by ID
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );
    if (!confirmDelete) return;

    await api.delete(`/students/${id}`);
    alert("Student deleted successfully!");

    loadStudents(); // Refresh list
  };

  return (
    <div>
      {/* Top Navigation Bar */}
      <Navbar />

      <div className="page-container">
        <h2 className="page-title">All Students</h2>

        <div className="table-container">
          <table className="styled-table fade-in">
            <thead>
              <tr>
                <th>Name</th>
                <th>USN</th>
                <th>Email</th>
                <th>Branch</th>
                <th>Sem</th>
                <th>Action</th> {/* Delete button column */}
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr key={s._id}>
                  <td>{s.name}</td>
                  <td>{s.usn}</td>
                  <td>{s.email}</td>
                  <td>{s.branch}</td>
                  <td>{s.semester}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteStudent(s._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
