import mongoose from 'mongoose';

export const PROJECT_CATEGORIES = ['jamia', 'lahore_center', 'studio', 'scholar_house', 'relief'];
export const PROJECT_STATUSES = ['active', 'planned', 'completed'];

const projectSchema = new mongoose.Schema(
  {
    titleUr: {
      type: String,
      required: true,
      trim: true,
    },
    titleEn: {
      type: String,
      default: '',
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: PROJECT_CATEGORIES,
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: PROJECT_STATUSES,
      default: 'active',
      index: true,
    },
    targetAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    collectedAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    progressPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    galleryUrls: {
      type: [String],
      default: [],
    },
    descriptionUr: {
      type: String,
      required: true,
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model('Project', projectSchema);
