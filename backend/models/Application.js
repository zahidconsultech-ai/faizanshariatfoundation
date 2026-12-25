import mongoose from 'mongoose';

export const APPLICATION_TYPES = [
  'medical_aid',
  'marriage_aid',
  'employment',
  'sadaat_support',
  'ifta_training',
];

export const APPLICATION_STATUSES = ['new', 'under_review', 'approved', 'rejected'];

const applicationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: APPLICATION_TYPES,
      required: true,
      index: true,
    },
    applicantName: {
      type: String,
      required: [true, 'Applicant name is required'],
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
    details: {
      type: String,
      required: [true, 'Details are required'],
      trim: true,
      maxlength: 3000,
    },
    attachmentUrl: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: 'new',
      index: true,
    },
    adminNotes: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1500,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Application || mongoose.model('Application', applicationSchema);
