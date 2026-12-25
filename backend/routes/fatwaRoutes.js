import express from 'express';
import {
  listPublicFatawa,
  getPublicFatwa,
  submitQuestion,
  trackFatwa,
  listAdminFatawa,
  createAdminFatwa,
  updateAdminFatwa,
  deleteAdminFatwa,
} from '../controllers/fatwaController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes (private Fatawa & askerContact strictly excluded)
router.get('/', listPublicFatawa);
router.post('/ask', submitQuestion);
router.get('/track/:trackingCode', trackFatwa);

// Admin routes (must precede /:id wildcard)
router.get('/admin/all', protect, authorize('super_admin', 'mufti_editor'), listAdminFatawa);
router.post('/admin', protect, authorize('super_admin', 'mufti_editor'), createAdminFatwa);
router.put('/admin/:id', protect, authorize('super_admin', 'mufti_editor'), updateAdminFatwa);
router.delete('/admin/:id', protect, authorize('super_admin', 'mufti_editor'), deleteAdminFatwa);

router.get('/:id', getPublicFatwa);

export default router;
