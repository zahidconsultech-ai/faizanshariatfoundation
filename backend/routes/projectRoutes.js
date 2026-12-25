import express from 'express';
import {
  listProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', listProjects);
router.get('/:slug', getProjectBySlug);
router.post('/', protect, authorize('super_admin', 'media_manager'), createProject);
router.put('/:id', protect, authorize('super_admin', 'media_manager'), updateProject);
router.delete('/:id', protect, authorize('super_admin'), deleteProject);

export default router;
