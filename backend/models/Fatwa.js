import mongoose from 'mongoose';

export const FATWA_CATEGORIES = [
  'عبادات',
  'معاملات',
  'نکاح و طلاق',
  'میراث',
  'جدید مسائل',
  'متفرقات',
];

export const FATWA_STATUSES = ['pending', 'in_review', 'answered', 'published'];

const fatwaSchema = new mongoose.Schema(
  {
    trackingCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    questionTitle: {
      type: String,
      required: [true, 'Question title is required'],
      trim: true,
      maxlength: 250,
    },
    questionBody: {
      type: String,
      required: [true, 'Question body is required'],
      trim: true,
      maxlength: 5000,
    },
    answerBody: {
      type: String,
      default: '',
      trim: true,
      maxlength: 15000,
    },
    category: {
      type: String,
      enum: FATWA_CATEGORIES,
      default: 'متفرقات',
      index: true,
    },
    askerName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    // Private contact field — excluded from all public queries
    askerContact: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
      select: false,
    },
    isPublic: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: FATWA_STATUSES,
      default: 'pending',
      index: true,
    },
    answeredBy: {
      type: String,
      default: 'دارالافتاء فیضانِ شریعت فاؤنڈیشن',
      trim: true,
    },
    pdfUrl: {
      type: String,
      default: '',
      trim: true,
    },
    views: {
      type: Number,
      default: 0,
      min: 0,
    },
    publishedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  { timestamps: true }
);

fatwaSchema.index({ isPublic: 1, status: 1, publishedAt: -1 });
fatwaSchema.index({ questionTitle: 'text', questionBody: 'text', answerBody: 'text' });

export default mongoose.models.Fatwa || mongoose.model('Fatwa', fatwaSchema);
