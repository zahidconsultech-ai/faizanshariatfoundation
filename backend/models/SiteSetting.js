import mongoose from 'mongoose';

const bankAccountSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    bankName: { type: String, required: true, trim: true },
    accountNo: { type: String, required: true, trim: true },
    iban: { type: String, default: '', trim: true },
    purpose: { type: String, default: 'عام فنڈ', trim: true },
  },
  { _id: true }
);

const siteSettingSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'default',
      unique: true,
      immutable: true,
    },
    fatwaSubscribers: {
      type: Number,
      default: 30000,
      min: 0,
    },
    housesBuilt: {
      type: Number,
      default: 8,
      min: 0,
    },
    lahoreCenterProgress: {
      type: Number,
      default: 22,
      min: 0,
      max: 100,
    },
    activeDepartmentsCount: {
      type: Number,
      default: 10,
      min: 1,
    },
    yearEstablished: {
      type: Number,
      default: 2015,
    },
    whatsappNumber: {
      type: String,
      default: '0321-4061265',
      trim: true,
    },
    emails: {
      type: [String],
      default: ['FaizaneShariatFoundation@gmail.com', 'azharmadani85@gmail.com'],
    },
    facebookUrl: {
      type: String,
      default: 'https://www.facebook.com/FaizaneShariatFoundation',
      trim: true,
    },
    bankAccounts: {
      type: [bankAccountSchema],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteSetting || mongoose.model('SiteSetting', siteSettingSchema);
