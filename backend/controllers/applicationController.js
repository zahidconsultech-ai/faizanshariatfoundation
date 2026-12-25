import { Application, APPLICATION_TYPES, APPLICATION_STATUSES } from '../models/index.js';
import { resolveUploadedUrl } from '../middleware/upload.js';
import { toPositiveInt } from '../utils/sanitize.js';

export async function submitApplication(req, res, next) {
  try {
    const { type, applicantName, phone, city, details } = req.body;
    if (!APPLICATION_TYPES.includes(type)) {
      return res.status(400).json({ message: 'Invalid application type' });
    }
    if (!applicantName || !phone || !city || !details) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    const attachmentUrl = req.file ? await resolveUploadedUrl(req.file) : '';

    const application = await Application.create({
      type,
      applicantName: String(applicantName).trim(),
      phone: String(phone).trim(),
      city: String(city).trim(),
      details: String(details).trim(),
      attachmentUrl,
      status: 'new',
    });

    return res.status(201).json({
      id: application._id,
      message: 'آپ کی درخواست کامیابی سے موصول ہو گئی ہے، جلد رابطہ کیا جائے گا۔',
    });
  } catch (err) {
    return next(err);
  }
}

export async function listApplications(req, res, next) {
  try {
    const page = toPositiveInt(req.query.page, 1, 500);
    const limit = toPositiveInt(req.query.limit, 25, 100);
    const filter = {};

    if (req.query.type && req.query.type !== 'all' && APPLICATION_TYPES.includes(req.query.type)) {
      filter.type = req.query.type;
    }
    if (req.query.status && req.query.status !== 'all' && APPLICATION_STATUSES.includes(req.query.status)) {
      filter.status = req.query.status;
    }

    const [applications, total] = await Promise.all([
      Application.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Application.countDocuments(filter),
    ]);

    return res.json({
      applications,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateApplication(req, res, next) {
  try {
    const update = {};
    if (req.body.status !== undefined) {
      if (!APPLICATION_STATUSES.includes(req.body.status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      update.status = req.body.status;
    }
    if (req.body.adminNotes !== undefined) {
      update.adminNotes = String(req.body.adminNotes).trim();
    }

    const application = await Application.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    return res.json({ application });
  } catch (err) {
    return next(err);
  }
}

export async function deleteApplication(req, res, next) {
  try {
    const deleted = await Application.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Application not found' });
    }
    return res.json({ message: 'Application deleted' });
  } catch (err) {
    return next(err);
  }
}
