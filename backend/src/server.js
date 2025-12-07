import express from 'express';
import noteRouter from './routes/noteRouter.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON requests
app.use(express.json());
// Apply rate limiting middleware
app.use(rateLimiter);

// Routes
app.use('/api/notes', noteRouter);

// Start the server after connecting to the database
connectDB().then(() => {
  console.log("Connected to the database !");

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});