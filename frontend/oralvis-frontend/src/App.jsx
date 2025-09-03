// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "../components/LoginPage";
import TechnicianDashboard from "../components/TechnicianDashboard";
import DentistDashboard from "../components/DentistDashboard";
import ProtectedRoute from "../components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected route for Technician */}
        <Route
          path="/technician"
          element={
            <ProtectedRoute role="Technician">
              <TechnicianDashboard />
            </ProtectedRoute>
          }
        />

        {/* Protected route for Dentist */}
        <Route
          path="/dentist"
          element={
            <ProtectedRoute role="Dentist">
              <DentistDashboard />
            </ProtectedRoute>
          }
        />

        {/* Redirect any unknown route to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
