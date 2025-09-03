// backend/routes/scans.js
const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRole } = require("../middleware/auth");
const db = require("../db");

router.get(
  "/scans",
  authenticateToken,
  authorizeRole("Dentist"),
  (req, res) => {
    db.all("SELECT * FROM scans ORDER BY uploadDate DESC", [], (err, rows) => {
      if (err) return res.status(500).json({ message: "DB query error" });
      res.json(rows);
    });
  }
);

module.exports = router;
