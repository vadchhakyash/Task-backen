import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { APIResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// User registration
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ $or: [{ username }, { email }] });
  if (existingUser) {
    return new APIResponse(res, 409, false, 'Username or email already exists');
  }

  const user = await User.create({ username, email, password });
  
  return new APIResponse(res, 201, true, 'User registered successfully', {
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  });
});

// User login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return new APIResponse(res, 401, false, 'Invalid credentials');
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );

  return new APIResponse(res, 200, true, 'Login successful', {
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  });
});

export { register, login };