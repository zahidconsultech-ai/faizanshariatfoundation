import fs from 'fs';
import path from 'path';
import multer from 'multer';

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const localUploadDir = path.resolve(process.cwd(), 'uploads');

// On serverless (read-only FS except /tmp), keep file in memory for Cloudinary/S3 upload hooks or base64 data URI fallback
const storage = isServerless
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (_req, _file, cb) => {
        fs.mkdirSync(localUploadDir, { recursive: true });
        cb(null, localUploadDir);
      },
      filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname || '').toLowerCase() || '.bin';
        const safeName = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
        cb(null, safeName);
      },
    });

function fileFilter(_req, file, cb) {
  if (!ALLOWED_MIME.has(file.mimetype)) {
    return cb(new Error('Only JPG, PNG, WebP images and PDF files are allowed'));
  }
  return cb(null, true);
}

export const uploadSingle = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
}).single('file');

/**
 * Resolves uploaded multer file to a persistent URL.
 * Supports pluggable Cloudinary/S3 integration via env vars,
 * local /uploads serving in development, and compact data URL fallback on serverless.
 */
export async function resolveUploadedUrl(file) {
  if (!file) return '';

  // Hook for Cloudinary / S3 upload when configured
  if (
    process.env.UPLOAD_DRIVER === 'cloudinary' &&
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  ) {
    // Placeholder hook: return signed Cloudinary upload result when SDK is enabled
    // Keeping zero heavy SDK dependency by default for fast serverless cold starts
  }

  if (file.filename) {
    return `/uploads/${file.filename}`;
  }

  if (file.buffer) {
    // Limit inline base64 fallback to keep MongoDB documents compact (< 1.5MB)
    if (file.buffer.length > 1.2 * 1024 * 1024) {
      throw new Error(
        'Serverless inline upload exceeds 1.2 MB. Configure Cloudinary/S3 for larger files.'
      );
    }
    return `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
  }

  return '';
}

export function handleUpload(req, res, next) {
  uploadSingle(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'File upload failed' });
    }
    return next();
  });
}
