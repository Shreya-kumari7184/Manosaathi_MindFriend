const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');
const assessmentRoutes = require("./routes/assessmentRoutes");
const resourcesRoutes = require('./routes/resources');
const appointmentsRoutes = require('./routes/appointments');
const usersRoutes = require('./routes/users');
const peerChatRoutes = require('./routes/peerChat');
const chatRoutes = require('./routes/chatRoutes');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // In production, restrict this to your client URL
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
// Assessments API
app.use('/api/assessments', assessmentRoutes);
// Resources API
app.use('/api/resources', resourcesRoutes);
// Appointments API
app.use('/api/appointments', appointmentsRoutes);
// Users API
app.use('/api/users', usersRoutes);
// Peer Chat API
app.use('/api/peer-chat', peerChatRoutes);
// Chat API
app.use('/api/chat', chatRoutes);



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

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('A user connected');
  
  // Join a specific category room
  socket.on('join_category', (category) => {
    socket.join(category);
    console.log(`User joined ${category} category`);
  });
  
  // Handle new post creation
  socket.on('new_post', (postData) => {
    io.to(postData.category).emit('post_created', postData);
  });
  
  // Handle new reply
  socket.on('new_reply', (replyData) => {
    io.to(replyData.category).emit('reply_created', replyData);
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// Use server.listen instead of app.listen for Socket.io
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});