import express from 'express';
import { protect } from '../middleware/auth.js';
import { 
  createTask, 
  getTasks, 
  rateTask, 
  deleteTask 
} from '../controllers/task.controller.js';
import { 
  validateTaskCreation, 
  validateTaskRating 
} from '../validators/task.validator.js';

const router = express.Router();

// All routes protected by JWT
router.use(protect);

router.post('/', validateTaskCreation, createTask);
router.get('/', getTasks);
router.patch('/:id/rate', validateTaskRating, rateTask);
router.delete('/:id', deleteTask);

export default router;