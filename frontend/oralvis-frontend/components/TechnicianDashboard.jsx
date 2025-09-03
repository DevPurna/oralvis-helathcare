// src/components/TechnicianDashboard.jsx
import React, { useState } from "react";
import api from "../src/api";
import Header from "./Header";

export default function TechnicianDashboard() {
  const [formData, setFormData] = useState({
    patientName: "",
    patientId: "",
    scanType: "RGB",
    region: "Frontal",
    scanImage: null,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    if (e.target.name === "scanImage") {
      setFormData({ ...formData, scanImage: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!formData.scanImage) {
      setError("Please upload an image file.");
      return;
    }

    const data = new FormData();
    data.append("patientName", formData.patientName);
    data.append("patientId", formData.patientId);
    data.append("scanType", formData.scanType);
    data.append("region", formData.region);
    data.append("scanImage", formData.scanImage);

    try {
      await api.post("/upload", data);
      setMessage("Upload successful!");
      setFormData({
        patientName: "",
        patientId: "",
        scanType: "RGB",
        region: "Frontal",
        scanImage: null,
      });
      e.target.reset();
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed.");
    }
  };

  return (
    <>
      <Header />
      <div
        style={{
          minHeight: "calc(100vh - 70px)", // assuming header height ~70px
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "2rem",
          backgroundColor: "#f5f7fa",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "white",
            padding: "2rem",
            borderRadius: "10px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            width: "100%",
            maxWidth: "450px",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "1rem",
              color: "#1976d2",
            }}
          >
            Technician Upload
          </h2>

          <label>Patient Name:</label>
          <input
            type="text"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            required
            placeholder="Enter patient name"
            style={{
              padding: "0.5rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />

          <label>Patient ID:</label>
          <input
            type="text"
            name="patientId"
            value={formData.patientId}
            onChange={handleChange}
            required
            placeholder="Enter patient ID"
            style={{
              padding: "0.5rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />

          <label>Scan Type:</label>
          <select
            name="scanType"
            value={formData.scanType}
            onChange={handleChange}
            style={{
              padding: "0.5rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
              fontSize: "1rem",
              backgroundColor: "white",
            }}
          >
            <option value="RGB">RGB</option>
          </select>

          <label>Region:</label>
          <select
            name="region"
            value={formData.region}
            onChange={handleChange}
            style={{
              padding: "0.5rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
              fontSize: "1rem",
              backgroundColor: "white",
            }}
          >
            <option value="Frontal">Frontal</option>
            <option value="Upper Arch">Upper Arch</option>
            <option value="Lower Arch">Lower Arch</option>
          </select>

          <label>Upload Scan Image (JPG/PNG):</label>
          <input
            type="file"
            name="scanImage"
            accept="image/png, image/jpeg"
            onChange={handleChange}
            required
            style={{ fontSize: "1rem" }}
          />

          <button
            type="submit"
            style={{
              marginTop: "1rem",
              padding: "0.75rem",
              backgroundColor: "#1976d2",
              color: "white",
              border: "none",
              borderRadius: "5px",
              fontSize: "1.1rem",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#115293")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#1976d2")}
          >
            Upload Scan
          </button>

          {message && (
            <p style={{ color: "green", textAlign: "center" }}>{message}</p>
          )}
          {error && (
            <p style={{ color: "red", textAlign: "center" }}>{error}</p>
          )}
        </form>
      </div>
    </>
  );
}
