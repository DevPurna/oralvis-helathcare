// frontend/src/components/Header.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <header
      style={{ padding: "1rem", backgroundColor: "#1976d2", color: "white" }}
    >
      <h1>OralVis Healthcare</h1>
      <button
        onClick={logout}
        style={{ float: "right", padding: "0.5rem 1rem" }}
      >
        Logout
      </button>
    </header>
  );
}
