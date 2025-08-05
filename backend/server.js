// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();
// const adminRoutes = require('./routes/adminRoutes');
// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // --- API Routes ---

// // Health Check API
// app.get('/api/ping', (req, res) => {
//   res.json({ message: 'Backend API is live!' });
// });

// // Add a placeholder for future routes
// // app.use('/api/auth', require('./routes/authRoutes')); // For JWT
// // app.use('/api/recording', require('./routes/recordingRoutes')); // For Jibri
// // app.use('/api/users', require('./routes/userRoutes')); // For Admin Panel
// // app.use('/api/rooms', require('./routes/roomRoutes')); // For Admin Panel

// app.use('/api/v1', adminRoutes); // Main API routes

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Backend server running on port ${PORT}`);
// });
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/meetings', require('./routes/meetingRoutes'));
app.use('/api/chats', require('./routes/chatRoutes'));

module.exports = app;
// Health Check API
app.get('/api/ping', (req, res) => {
  res.json({ message: 'Backend API is live!' });
} );