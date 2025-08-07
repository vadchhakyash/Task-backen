import { Task } from '../models/Task.js';
import { APIResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// Create task
const createTask = asyncHandler(async (req, res) => {
  const { title, description } = req.body;
  
  const task = await Task.create({
    title,
    description,
    user: req.user.id
  });

  return new APIResponse(res, 201, true, 'Task created', { task });
});

// Get all tasks with average rating (aggregation)
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: null,
        tasks: { $push: '$$ROOT' },
        averageRating: { $avg: '$rating' }
      }
    },
    {
      $project: {
        _id: 0,
        tasks: 1,
        averageRating: { $round: ['$averageRating', 2] }
      }
    }
  ]);

  const result = tasks.length > 0 ? tasks[0] : { tasks: [], averageRating: null };
  return new APIResponse(res, 200, true, 'Tasks retrieved', result);
});

// Update task rating
const rateTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { rating } = req.body;

  const task = await Task.findOneAndUpdate(
    { _id: id, user: req.user._id },
    { rating },
    { new: true }
  );

  if (!task) {
    return new APIResponse(res, 404, false, 'Task not found');
  }

  return new APIResponse(res, 200, true, 'Task rated', { task });
});

// Delete task
const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const task = await Task.findOneAndDelete({ _id: id, user: req.user._id });
  if (!task) {
    return new APIResponse(res, 404, false, 'Task not found');
  }

  return new APIResponse(res, 200, true, 'Task deleted');
});

export { createTask, getTasks, rateTask, deleteTask };