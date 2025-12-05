import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";

export default function Navbar() {
  const { role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">SRMS</div>

      <div className="nav-links">

        {role === "admin" && (
          <>
            <Link to="/admin/dashboard">Dashboard</Link>
            <Link to="/students">Students</Link>
            <Link to="/marks/add">Add Marks</Link>
            <Link to="/marks/view">View Marks</Link>
          </>
        )}

        {role === "student" && (
          <>
            <Link to="/student/dashboard">My Marks</Link>
          </>
        )}

        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
