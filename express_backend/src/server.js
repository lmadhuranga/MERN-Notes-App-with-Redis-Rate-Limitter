import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';
import noteRouter from './routes/noteRouter.js';
import authRouter from './routes/authRouter.js';
import { authMiddleware } from './middleware/authMiddleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(rateLimiter);

// Auth routes
app.use('/api/auth', authRouter);

// Protected routes
app.use('/api/notes', authMiddleware, noteRouter);

// Healthcheck
app.get('/health', (_, res) => res.json({ status: 'ok' }));

// Centralized error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

// Start the server after connecting to the database
connectDB().then(() => {
  console.log("Connected to the database !");

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
