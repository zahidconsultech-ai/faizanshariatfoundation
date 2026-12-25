import express from 'express';
import {
  submitApplication,
  listApplications,
  updateApplication,
  deleteApplication,
} from '../controllers/applicationController.js';
import { protect, authorize } from '../middleware/auth.js';
import { handleUpload } from '../middleware/upload.js';

const router = express.Router();

router.post('/', handleUpload, submitApplication);
router.get('/', protect, authorize('super_admin'), listApplications);
router.put('/:id', protect, authorize('super_admin'), updateApplication);
router.delete('/:id', protect, authorize('super_admin'), deleteApplication);

export default router;
