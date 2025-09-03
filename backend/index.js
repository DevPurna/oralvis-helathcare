// backend/index.js
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const uploadRoutes = require('./routes/upload');
const scansRoutes = require('./routes/scans');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', authRoutes);
app.use('/api', uploadRoutes);
app.use('/api', scansRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});