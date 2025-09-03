const express = require("express");
const router = express.Router();
const multer = require("multer");
const { v2: cloudinary } = require("cloudinary");
const { authenticateToken, authorizeRole } = require("../middleware/auth");
const db = require("../db");
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Use memory storage for multer
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Helper function to wrap cloudinary upload in a Promise
const streamUpload = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "image" },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );
    stream.end(buffer);
  });
};

router.post(
  "/upload",
  authenticateToken,
  authorizeRole("Technician"),
  upload.single("scanImage"),
  async (req, res) => {
    try {
      const { patientName, patientId, scanType, region } = req.body;

      if (!req.file) {
        return res.status(400).json({ message: "Image file is required" });
      }

      // Upload image buffer to Cloudinary
      const result = await streamUpload(req.file.buffer);

      // Insert scan record into DB
      const uploadDate = new Date().toISOString();
      db.run(
        `INSERT INTO scans (patientName, patientId, scanType, region, imageUrl, uploadDate)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          patientName,
          patientId,
          scanType,
          region,
          result.secure_url,
          uploadDate,
        ],
        function (err) {
          if (err) {
            return res
              .status(500)
              .json({ message: "DB insert failed", error: err });
          }

          res.json({ message: "Upload successful", scanId: this.lastID });
        }
      );
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ message: "Server error", error });
    }
  }
);

module.exports = router;
