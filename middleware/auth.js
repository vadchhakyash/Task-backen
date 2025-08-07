import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { APIResponse } from '../utils/apiResponse.js';

const protect = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return new APIResponse(res, 401, false, 'Not authorized, no token');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    return new APIResponse(res, 401, false, 'Not authorized, token failed');
  }
};

export { protect };