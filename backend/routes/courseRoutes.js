import express from 'express';
import {
  registerCourse,
  listRegistrations,
  exportRegistrationsCsv,
  updateRegistration,
  deleteRegistration,
} from '../controllers/courseController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', registerCourse);
router.get('/export', protect, authorize('super_admin', 'women_courses_coord'), exportRegistrationsCsv);
router.get('/', protect, authorize('super_admin', 'women_courses_coord'), listRegistrations);
router.put('/:id', protect, authorize('super_admin', 'women_courses_coord'), updateRegistration);
router.delete('/:id', protect, authorize('super_admin', 'women_courses_coord'), deleteRegistration);

export default router;
