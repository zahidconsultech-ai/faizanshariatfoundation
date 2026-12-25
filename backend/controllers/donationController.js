import {
  Donation,
  DONATION_PURPOSES,
  PAYMENT_METHODS,
  DONATION_STATUSES,
} from '../models/index.js';
import { generateUniqueCode } from '../utils/codeGenerator.js';
import { resolveUploadedUrl } from '../middleware/upload.js';
import { toPositiveInt } from '../utils/sanitize.js';

export async function submitDonation(req, res, next) {
  try {
    const { donorName, phone, amount, purpose, paymentMethod } = req.body;
    const numericAmount = Number(amount);

    if (!donorName || !phone || !numericAmount || numericAmount <= 0) {
      return res.status(400).json({
        message: 'Donor name, phone, and a valid positive amount are required',
      });
    }

    const receiptCode = await generateUniqueCode(Donation, 'receiptCode', 'RCPT');
    const receiptImageUrl = req.file ? await resolveUploadedUrl(req.file) : '';

    const donation = await Donation.create({
      receiptCode,
      donorName: String(donorName).trim(),
      phone: String(phone).trim(),
      amount: numericAmount,
      purpose: DONATION_PURPOSES.includes(purpose) ? purpose : 'عام فنڈ',
      paymentMethod: PAYMENT_METHODS.includes(paymentMethod) ? paymentMethod : 'Bank',
      receiptImageUrl,
      status: 'pending_verification',
    });

    return res.status(201).json({
      receiptCode: donation.receiptCode,
      message: 'جزاک اللہ خیر! آپ کی رسید موصول ہو گئی ہے، تصدیق کے بعد ریکارڈ اپڈیٹ ہو جائے گا۔',
    });
  } catch (err) {
    return next(err);
  }
}

export async function listDonations(req, res, next) {
  try {
    const page = toPositiveInt(req.query.page, 1, 500);
    const limit = toPositiveInt(req.query.limit, 25, 100);
    const filter = {};

    if (req.query.status && req.query.status !== 'all' && DONATION_STATUSES.includes(req.query.status)) {
      filter.status = req.query.status;
    }
    if (req.query.purpose && req.query.purpose !== 'all' && DONATION_PURPOSES.includes(req.query.purpose)) {
      filter.purpose = req.query.purpose;
    }

    const [donations, total, verifiedAgg] = await Promise.all([
      Donation.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Donation.countDocuments(filter),
      Donation.aggregate([
        { $match: { status: 'verified' } },
        { $group: { _id: null, totalVerifiedAmount: { $sum: '$amount' } } },
      ]),
    ]);

    return res.json({
      donations,
      totalVerifiedAmount: verifiedAgg[0]?.totalVerifiedAmount || 0,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateDonationStatus(req, res, next) {
  try {
    const { status } = req.body;
    if (!DONATION_STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid donation status' });
    }

    const update = {
      status,
      verifiedAt: status === 'verified' ? new Date() : null,
    };

    const donation = await Donation.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    return res.json({ donation });
  } catch (err) {
    return next(err);
  }
}

export async function deleteDonation(req, res, next) {
  try {
    const deleted = await Donation.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    return res.json({ message: 'Donation deleted' });
  } catch (err) {
    return next(err);
  }
}
