
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import type { Application } from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import { errorHandler } from './middleware/errorHandler.js';
import connectDB from './config/database.js';

const app: Application = express();


app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

app.use(errorHandler);

connectDB();

export default app;
