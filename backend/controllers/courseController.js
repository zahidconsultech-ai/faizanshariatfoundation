import {
  CourseRegistration,
  COURSE_NAMES,
  COURSE_STATUSES,
} from '../models/index.js';
import { csvEscape, toPositiveInt } from '../utils/sanitize.js';

export async function registerCourse(req, res, next) {
  try {
    const { courseName, batchName, studentName, phone, city, education } = req.body;
    if (!COURSE_NAMES.includes(courseName)) {
      return res.status(400).json({ message: 'Invalid course selected' });
    }
    if (!studentName || !phone || !city) {
      return res.status(400).json({ message: 'Student name, phone, and city are required' });
    }

    const registration = await CourseRegistration.create({
      courseName,
      batchName: String(batchName || 'نیا بیچ 2026').trim(),
      studentName: String(studentName).trim(),
      phone: String(phone).trim(),
      city: String(city).trim(),
      education: String(education || '').trim(),
      status: 'pending',
    });

    return res.status(201).json({
      id: registration._id,
      message: 'رجسٹریشن کامیاب ہو گئی، جلد ہی آپ سے رابطہ کیا جائے گا۔',
    });
  } catch (err) {
    return next(err);
  }
}

export async function listRegistrations(req, res, next) {
  try {
    const page = toPositiveInt(req.query.page, 1, 500);
    const limit = toPositiveInt(req.query.limit, 50, 200);
    const filter = {};

    if (req.query.courseName && req.query.courseName !== 'all' && COURSE_NAMES.includes(req.query.courseName)) {
      filter.courseName = req.query.courseName;
    }
    if (req.query.status && req.query.status !== 'all' && COURSE_STATUSES.includes(req.query.status)) {
      filter.status = req.query.status;
    }

    const [registrations, total] = await Promise.all([
      CourseRegistration.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      CourseRegistration.countDocuments(filter),
    ]);

    return res.json({
      registrations,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    return next(err);
  }
}

export async function exportRegistrationsCsv(req, res, next) {
  try {
    const filter = {};
    if (req.query.courseName && req.query.courseName !== 'all' && COURSE_NAMES.includes(req.query.courseName)) {
      filter.courseName = req.query.courseName;
    }
    if (req.query.status && req.query.status !== 'all' && COURSE_STATUSES.includes(req.query.status)) {
      filter.status = req.query.status;
    }

    const rows = await CourseRegistration.find(filter).sort({ createdAt: -1 }).lean();
    const headers = ['Course', 'Batch', 'Student Name', 'Phone', 'City', 'Education', 'Status', 'Date'];
    const csvLines = [
      headers.map(csvEscape).join(','),
      ...rows.map((r) =>
        [
          r.courseName,
          r.batchName,
          r.studentName,
          r.phone,
          r.city,
          r.education,
          r.status,
          new Date(r.createdAt).toISOString().slice(0, 10),
        ]
          .map(csvEscape)
          .join(',')
      ),
    ];

    // UTF-8 BOM ensures Urdu text opens cleanly in Microsoft Excel
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="women-courses-registrations.csv"');
    return res.send(`\uFEFF${csvLines.join('\r\n')}`);
  } catch (err) {
    return next(err);
  }
}

export async function updateRegistration(req, res, next) {
  try {
    const update = {};
    if (req.body.status !== undefined) {
      if (!COURSE_STATUSES.includes(req.body.status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      update.status = req.body.status;
    }
    if (req.body.batchName !== undefined) {
      update.batchName = String(req.body.batchName).trim();
    }

    const registration = await CourseRegistration.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }
    return res.json({ registration });
  } catch (err) {
    return next(err);
  }
}

export async function deleteRegistration(req, res, next) {
  try {
    const deleted = await CourseRegistration.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Registration not found' });
    }
    return res.json({ message: 'Registration deleted' });
  } catch (err) {
    return next(err);
  }
}
