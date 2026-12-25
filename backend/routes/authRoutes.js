import express from 'express';
import {
  login,
  getMe,
  listUsers,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/authController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.get('/me', protect, getMe);
router.get('/users', protect, authorize('super_admin'), listUsers);
router.post('/users', protect, authorize('super_admin'), createUser);
router.put('/users/:id', protect, authorize('super_admin'), updateUser);
router.delete('/users/:id', protect, authorize('super_admin'), deleteUser);

export default router;
