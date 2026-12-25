import { SiteSetting } from '../models/index.js';

const DEFAULT_SETTINGS = {
  singletonKey: 'default',
  fatwaSubscribers: 30000,
  housesBuilt: 8,
  lahoreCenterProgress: 22,
  activeDepartmentsCount: 10,
  yearEstablished: 2015,
  whatsappNumber: '0321-4061265',
  emails: ['FaizaneShariatFoundation@gmail.com', 'azharmadani85@gmail.com'],
  facebookUrl: 'https://www.facebook.com/FaizaneShariatFoundation',
  bankAccounts: [
    {
      title: 'فیضانِ شریعت فاؤنڈیشن پاکستان',
      bankName: 'Meezan Bank (Placeholder — Update in Admin)',
      accountNo: '0000-0000-0000-0000',
      iban: 'PK00MEZN0000000000000000',
      purpose: 'عام فنڈ / زکوٰۃ / صدقات',
    },
  ],
};

export async function getSettings(_req, res, next) {
  try {
    let settings = await SiteSetting.findOne({ singletonKey: 'default' }).lean();
    if (!settings) {
      settings = await SiteSetting.create(DEFAULT_SETTINGS);
    }
    return res.json({ settings });
  } catch (err) {
    return next(err);
  }
}

export async function updateSettings(req, res, next) {
  try {
    const allowedFields = [
      'fatwaSubscribers',
      'housesBuilt',
      'lahoreCenterProgress',
      'activeDepartmentsCount',
      'yearEstablished',
      'whatsappNumber',
      'emails',
      'facebookUrl',
      'bankAccounts',
    ];

    const update = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        update[key] = req.body[key];
      }
    }

    const settings = await SiteSetting.findOneAndUpdate(
      { singletonKey: 'default' },
      { $set: update, $setOnInsert: { singletonKey: 'default' } },
      { new: true, upsert: true, runValidators: true }
    );

    return res.json({ settings });
  } catch (err) {
    return next(err);
  }
}
