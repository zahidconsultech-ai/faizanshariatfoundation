import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    number: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      unique: true,
    },
    titleUr: {
      type: String,
      required: true,
      trim: true,
    },
    titleEn: {
      type: String,
      required: true,
      trim: true,
    },
    shortSummaryUr: {
      type: String,
      required: true,
      trim: true,
    },
    fullDescriptionUr: {
      type: String,
      required: true,
      trim: true,
    },
    iconName: {
      type: String,
      default: 'BookOpen',
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    order: {
      type: Number,
      default: 1,
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Department || mongoose.model('Department', departmentSchema);
