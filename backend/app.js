// server.js

// Import required modules
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./models');

// Import routes
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const excelRoutes = require('./routes/excelRoutes');

// Initialize the Express app
const app = express();
const PORT =  5000;

// Middleware
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json()); // For parsing application/json
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded

// Serve uploaded images statically
app.use('/uploads/student_photos', express.static(path.join(__dirname, 'uploads', 'student_photos')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/excel', excelRoutes);

// Database synchronization
// Use { force: true } only in development to drop and re-create tables
// For production, use `npx sequelize-cli db:migrate`
db.sequelize.sync().then(() => {
  console.log('Database synced successfully!');
}).catch((err) => {
  console.error('Failed to sync database:', err);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});