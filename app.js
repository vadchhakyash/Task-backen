import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import taskRoutes from './routes/task.routes.js';

dotenv.config();
const app = express();

// Database connection
connectDB();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  // Handle validation errors
  if (err.name === 'ValidationError') {
    return new APIResponse(
      res,
      400,
      false,
      'Validation Error',
      { errors: Object.values(err.errors).map(e => e.message) }
    );
  }
  
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return new APIResponse(res, 401, false, 'Invalid token');
  }
  
  // Handle other errors
  return new APIResponse(
    res,
    err.statusCode || 500,
    false,
    err.message || 'Server Error'
  );
});