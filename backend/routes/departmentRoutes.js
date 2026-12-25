import express from 'express';
import {
  listDepartments,
  getDepartmentBySlug,
  updateDepartment,
} from '../controllers/departmentController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', listDepartments);
router.get('/:slug', getDepartmentBySlug);
router.put('/:id', protect, authorize('super_admin'), updateDepartment);

export default router;
