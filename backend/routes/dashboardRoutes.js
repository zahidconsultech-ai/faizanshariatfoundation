import express from 'express';
import { getOverview } from '../controllers/dashboardController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/overview', protect, getOverview);

export default router;
