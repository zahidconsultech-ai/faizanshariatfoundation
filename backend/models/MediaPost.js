import mongoose from 'mongoose';

export const MEDIA_TYPES = ['video', 'article', 'announcement'];

const mediaPostSchema = new mongoose.Schema(
  {
    titleUr: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 250,
    },
    type: {
      type: String,
      enum: MEDIA_TYPES,
      required: true,
      index: true,
    },
    mediaUrl: {
      type: String,
      default: '',
      trim: true,
    },
    descriptionUr: {
      type: String,
      default: '',
      trim: true,
      maxlength: 4000,
    },
    tags: {
      type: [String],
      default: [],
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.MediaPost || mongoose.model('MediaPost', mediaPostSchema);
