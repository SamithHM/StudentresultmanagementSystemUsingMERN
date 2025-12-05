import React from "react";
import { Routes, Route } from "react-router-dom";

import AdminLogin from "./pages/AdminLogin";
import StudentLogin from "./pages/StudentLogin";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import ViewStudents from "./pages/ViewStudents";
import AddStudent from "./pages/AddStudent";
import AddMarks from "./pages/AddMarks";
import ViewMarks from "./pages/ViewMarks";

import ProtectedRoute from "./components/ProtectedRoute"; // ✅ ADD THIS

export default function App() {
  return (
    <Routes>
      {/* ---------- PUBLIC ROUTES ---------- */}
      <Route path="/" element={<AdminLogin />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/student/login" element={<StudentLogin />} />

      {/* ---------- ADMIN PROTECTED ROUTES ---------- */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/students"
        element={
          <ProtectedRoute role="admin">
            <ViewStudents />
          </ProtectedRoute>
        }
      />

      <Route
        path="/students/add"
        element={
          <ProtectedRoute role="admin">
            <AddStudent />
          </ProtectedRoute>
        }
      />

      <Route
        path="/marks/add"
        element={
          <ProtectedRoute role="admin">
            <AddMarks />
          </ProtectedRoute>
        }
      />

      <Route
        path="/marks/view"
        element={
          <ProtectedRoute role="admin">
            <ViewMarks />
          </ProtectedRoute>
        }
      />

      {/* ---------- STUDENT PROTECTED ROUTE ---------- */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
