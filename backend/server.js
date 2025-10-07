import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

import { initFirebase } from './firebase/firebaseAdminInit.js';
import leadRouter from './controllers/leadController.js';
import authRouter from './controllers/authController.js';
import quizRouter from './controllers/quizController.js';
import leaderboardRouter from './controllers/leaderboardController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: true, // Allow all origins in development
  credentials: true
}));

// Routes
app.use('/api/leads', leadRouter);
app.use('/api/auth', authRouter);
app.use('/api/quiz', quizRouter);
app.use('/api/leaderboard', leaderboardRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'FinLearn API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

const PORT = process.env.PORT || 4000;
async function start() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');
  // Initialize Firebase when importing leadRouter
  app.listen(PORT, () => console.log('Server running on', PORT));
}
start().catch(err => console.error(err));
