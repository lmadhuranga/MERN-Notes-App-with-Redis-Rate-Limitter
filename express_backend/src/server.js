import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';
import noteRouter from './routes/noteRouter.js';
import authRouter from './routes/authRouter.js';
import { authMiddleware } from './middleware/authMiddleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: 'http://localhost:5173', // Adjust according to your frontend's address
}))

// Middleware to parse JSON requests
app.use(express.json());
// Apply rate limiting middleware
app.use(rateLimiter);

// Auth routes
app.use('/api/auth', authRouter);

// Protected routes
app.use('/api/notes', authMiddleware, noteRouter);

// Start the server after connecting to the database
connectDB().then(() => {
  console.log("Connected to the database !");

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});