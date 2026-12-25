import express from 'express';
import {
  submitDonation,
  listDonations,
  updateDonationStatus,
  deleteDonation,
} from '../controllers/donationController.js';
import { protect, authorize } from '../middleware/auth.js';
import { handleUpload } from '../middleware/upload.js';

const router = express.Router();

router.post('/', handleUpload, submitDonation);
router.get('/', protect, authorize('super_admin'), listDonations);
router.put('/:id/status', protect, authorize('super_admin'), updateDonationStatus);
router.delete('/:id', protect, authorize('super_admin'), deleteDonation);

export default router;
