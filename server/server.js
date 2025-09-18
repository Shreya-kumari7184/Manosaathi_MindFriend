const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Mental Health Support API' });
});

// Role-based dashboard routes (placeholder for now)
app.get('/api/student/dashboard', (req, res) => {
  res.json({ message: 'Student Dashboard - Under Development' });
});

app.get('/api/counselor/dashboard', (req, res) => {
  res.json({ message: 'Counselor Dashboard - Under Development' });
});

app.get('/api/admin/dashboard', (req, res) => {
  res.json({ message: 'Admin Dashboard - Under Development' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});