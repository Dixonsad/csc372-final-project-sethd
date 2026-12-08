import * as taskModel from '../models/tasks.js';

// GET /api/tasks
export async function listTasks(req, res, next) {
  try {
    const tasks = await taskModel.getTasksByUser(req.user.id);
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

// POST /api/tasks
export async function addTask(req, res, next) {
  try {
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Task title is required' });
    }

    const task = await taskModel.createTask(title.trim(), req.user.id);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

// PUT /api/tasks/:id
export async function editTask(req, res, next) {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Task title is required' });
    }

    const updated = await taskModel.updateTask(
      id,
      title.trim(),
      Boolean(completed),
      req.user.id
    );

    if (!updated) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/tasks/:id
export async function removeTask(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await taskModel.deleteTask(id, req.user.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted', task: deleted });
  } catch (err) {
    next(err);
  }
}