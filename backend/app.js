import path from 'path';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import apiRoutes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Trust Vercel / reverse proxy headers for accurate rate-limit client IP
app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);

const allowedOrigins = String(process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      // Allow non-browser / same-origin / Capacitor local origins
      if (
        !origin ||
        allowedOrigins.includes('*') ||
        allowedOrigins.includes(origin) ||
        origin.startsWith('http://localhost') ||
        origin.startsWith('capacitor://localhost') ||
        origin.startsWith('https://localhost')
      ) {
        return cb(null, true);
      }
      return cb(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Global rate limit for API routes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again shortly.' },
});

// Stricter rate limit for auth login and public submissions
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts, please try again in 15 minutes.' },
});

app.use('/api', apiLimiter);
app.use('/api/auth/login', authLimiter);

// Ensure MongoDB connection before handling DB-backed API routes
app.use('/api', async (req, res, next) => {
  if (req.path === '/health' || req.path === '/contact') return next();
  try {
    await connectDB();
    return next();
  } catch (err) {
    console.error('[DB Connection Error]', err.message);
    return res.status(503).json({
      message: 'Database service temporarily unavailable. Please verify MONGODB_URI.',
    });
  }
});

// Local development uploads directory
if (!process.env.VERCEL) {
  app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));
}

app.use('/api', apiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
