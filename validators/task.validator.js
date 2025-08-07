import { body, param,validationResult } from 'express-validator';
import { APIResponse } from '../utils/apiResponse.js';

export const validateTaskCreation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 100 }).withMessage('Title must be less than 100 characters'),
    
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description must be less than 500 characters'),
    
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

export const validateTaskRating = [
  param('id')
    .isMongoId().withMessage('Invalid task ID'),
    
  body('rating')
    .notEmpty().withMessage('Rating is required')
    .isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    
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