import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h2 className="dashboard-title">Admin Dashboard</h2>

        <div className="dashboard-cards">
          <Link className="dashboard-card" to="/students">
            👨‍🎓 Manage Students
          </Link>

          <Link className="dashboard-card" to="/students/add">
            ➕ Add Student
          </Link>

          <Link className="dashboard-card" to="/marks/add">
            ➕ Add Marks
          </Link>

          <Link className="dashboard-card" to="/marks/view">
            📘 View Marks
          </Link>
        </div>
      </div>
    </>
  );
}
