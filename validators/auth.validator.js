import { body,validationResult  } from 'express-validator';
import { APIResponse } from '../utils/apiResponse.js';

export const validateRegister = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
    
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format'),
    
  body('password')
    .trim()
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return new APIResponse(
        res, 
        400, 
        false, 
        'Validation failed', 
        { errors: errors.array() }
      );
    }
    next();
  }
];

export const validateLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format'),
    
  body('password')
    .trim()
    .notEmpty().withMessage('Password is required'),
    
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return new APIResponse(
        res, 
        400, 
        false, 
        'Validation failed', 
        { errors: errors.array() }
      );
    }
    next();
  }
];