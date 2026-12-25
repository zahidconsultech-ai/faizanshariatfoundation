import express from 'express';
import {
  listPublicMedia,
  listAdminMedia,
  createMediaPost,
  updateMediaPost,
  deleteMediaPost,
} from '../controllers/mediaController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', listPublicMedia);
router.get('/admin/all', protect, authorize('super_admin', 'media_manager'), listAdminMedia);
router.post('/', protect, authorize('super_admin', 'media_manager'), createMediaPost);
router.put('/:id', protect, authorize('super_admin', 'media_manager'), updateMediaPost);
router.delete('/:id', protect, authorize('super_admin', 'media_manager'), deleteMediaPost);

export default router;
