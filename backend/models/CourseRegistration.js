import mongoose from 'mongoose';

export const COURSE_NAMES = [
  'سلائی کڑھائی',
  'بیوٹیشن کورس',
  'ریڈی میڈ ڈریس ڈیزائننگ',
];

export const COURSE_STATUSES = ['pending', 'enrolled', 'completed'];

const courseRegistrationSchema = new mongoose.Schema(
  {
    courseName: {
      type: String,
      enum: COURSE_NAMES,
      required: true,
      index: true,
    },
    batchName: {
      type: String,
      default: 'نیا بیچ 2026',
      trim: true,
      maxlength: 80,
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 30,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      maxlength: 80,
    },
    education: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    status: {
      type: String,
      enum: COURSE_STATUSES,
      default: 'pending',
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.CourseRegistration ||
  mongoose.model('CourseRegistration', courseRegistrationSchema);
