// src/components/DentistDashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../src/api";
import Header from "./Header";
import jsPDF from "jspdf";

export default function DentistDashboard() {
  const [scans, setScans] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchScans = async () => {
      try {
        const res = await api.get("/scans");
        setScans(res.data);
      } catch {
        setError("Failed to load scans.");
      }
    };
    fetchScans();
  }, []);

  const downloadPDF = async (scan) => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Dental Scan Report", 14, 20);

    doc.setFontSize(12);
    doc.text(`Patient Name: ${scan.patientName}`, 14, 40);
    doc.text(`Patient ID: ${scan.patientId}`, 14, 50);
    doc.text(`Scan Type: ${scan.scanType}`, 14, 60);
    doc.text(`Region: ${scan.region}`, 14, 70);
    doc.text(
      `Upload Date: ${new Date(scan.uploadDate).toLocaleString()}`,
      14,
      80
    );

    try {
      const imgData = await getImageDataUrl(scan.imageUrl);
      doc.addImage(imgData, "JPEG", 14, 90, 180, 120);
    } catch {
      // ignore image load errors
    }

    doc.save(`ScanReport_${scan.patientId}.pdf`);
  };

  const getImageDataUrl = (url) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.setAttribute("crossOrigin", "anonymous");
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/jpeg"));
      };
      img.onerror = reject;
      img.src = url;
    });

  return (
    <>
      <Header />
      <div
        style={{
          minHeight: "calc(100vh - 70px)",
          padding: "2rem",
          backgroundColor: "#f5f7fa",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#1976d2",
            marginBottom: "2rem",
          }}
        >
          Dentist Scan Viewer
        </h2>

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
        {scans.length === 0 && !error && (
          <p style={{ textAlign: "center" }}>No scans available.</p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {scans.map((scan) => (
            <div
              key={scan.id}
              style={{
                backgroundColor: "white",
                borderRadius: "10px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                padding: "1rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <img
                src={scan.imageUrl}
                alt={`Scan of ${scan.patientName}`}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "1rem",
                }}
              />
              <h3 style={{ margin: "0.5rem 0", color: "#333" }}>
                {scan.patientName}
              </h3>
              <p style={{ margin: "0.25rem 0" }}>
                <strong>Patient ID:</strong> {scan.patientId}
              </p>
              <p style={{ margin: "0.25rem 0" }}>
                <strong>Scan Type:</strong> {scan.scanType}
              </p>
              <p style={{ margin: "0.25rem 0" }}>
                <strong>Region:</strong> {scan.region}
              </p>
              <p style={{ margin: "0.25rem 0" }}>
                <strong>Upload Date:</strong>{" "}
                {new Date(scan.uploadDate).toLocaleString()}
              </p>

              <div
                style={{
                  marginTop: "1rem",
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "0.5rem",
                }}
              >
                <a
                  href={scan.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    padding: "0.5rem",
                    backgroundColor: "#1976d2",
                    color: "white",
                    borderRadius: "5px",
                    textAlign: "center",
                    textDecoration: "none",
                    fontWeight: "600",
                    transition: "background-color 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#115293")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#1976d2")
                  }
                >
                  View Full Image
                </a>

                <button
                  onClick={() => downloadPDF(scan)}
                  style={{
                    flex: 1,
                    padding: "0.5rem",
                    backgroundColor: "#4caf50",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "background-color 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#357a38")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#4caf50")
                  }
                >
                  Download Report
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
