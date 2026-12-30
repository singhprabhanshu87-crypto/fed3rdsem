require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware for JSON request body parsing
app.use(express.json());

// Routes
app.use('/students', studentRoutes);

// Health check route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Student Records REST API is running' });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
