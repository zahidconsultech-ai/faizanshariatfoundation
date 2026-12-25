import mongoose from 'mongoose';

export const DONATION_PURPOSES = [
  'زکوٰۃ',
  'صدقہ',
  'خدمتِ سادات',
  'عالم دین گھر',
  'مفت علاج',
  'بچی کی شادی',
  'لاہور مرکز',
  'عام فنڈ',
];

export const PAYMENT_METHODS = ['Bank', 'EasyPaisa', 'JazzCash'];
export const DONATION_STATUSES = ['pending_verification', 'verified', 'rejected'];

const donationSchema = new mongoose.Schema(
  {
    receiptCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    donorName: {
      type: String,
      required: [true, 'Donor name is required'],
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 30,
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [1, 'Amount must be greater than 0'],
    },
    purpose: {
      type: String,
      enum: DONATION_PURPOSES,
      default: 'عام فنڈ',
      index: true,
    },
    paymentMethod: {
      type: String,
      enum: PAYMENT_METHODS,
      default: 'Bank',
    },
    receiptImageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: DONATION_STATUSES,
      default: 'pending_verification',
      index: true,
    },
    verifiedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Donation || mongoose.model('Donation', donationSchema);
