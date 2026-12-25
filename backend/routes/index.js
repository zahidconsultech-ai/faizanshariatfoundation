import express from 'express';
import authRoutes from './authRoutes.js';
import settingsRoutes from './settingsRoutes.js';
import departmentRoutes from './departmentRoutes.js';
import fatwaRoutes from './fatwaRoutes.js';
import projectRoutes from './projectRoutes.js';
import applicationRoutes from './applicationRoutes.js';
import courseRoutes from './courseRoutes.js';
import donationRoutes from './donationRoutes.js';
import mediaRoutes from './mediaRoutes.js';
import dashboardRoutes from './dashboardRoutes.js';
import contactRoutes from './contactRoutes.js';

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Faizane Shariat Foundation API',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/settings', settingsRoutes);
router.use('/departments', departmentRoutes);
router.use('/fatawa', fatwaRoutes);
router.use('/projects', projectRoutes);
router.use('/applications', applicationRoutes);
router.use('/courses', courseRoutes);
router.use('/donations', donationRoutes);
router.use('/media', mediaRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/contact', contactRoutes);

export default router;
