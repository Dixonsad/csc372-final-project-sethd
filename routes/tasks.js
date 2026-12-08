import { Router } from 'express';
import { ensureAuth } from './auth.js';
import {
  listTasks,
  addTask,
  editTask,
  removeTask
} from '../controllers/tasks.js';

const router = Router();

router.use(ensureAuth);

router.get('/', listTasks);
router.post('/', addTask);
router.put('/:id', editTask);
router.delete('/:id', removeTask);

export default router;