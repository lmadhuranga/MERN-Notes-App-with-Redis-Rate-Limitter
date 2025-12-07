import express from 'express';
import noteRouter from './routes/noteRouter.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use('/api/notes', noteRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});