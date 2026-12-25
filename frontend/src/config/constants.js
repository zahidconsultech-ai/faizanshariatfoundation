export const FOUNDATION = {
  nameUr: 'فیضانِ شریعت فاؤنڈیشن پاکستان',
  nameEn: 'Faizane Shariat Foundation Pakistan',
  shortUr: 'فیضانِ شریعت فاؤنڈیشن',
  founderUr: 'مفتی محمد اظہر مدنی',
  founderTitleUr: 'رئیس دارالافتاء فیضانِ شریعت',
  founderEn: 'Mufti Muhammad Azhar Madani',
  foundedDateUr: '9 جولائی 2015ء (21 رمضان المبارک 1436ھ)',
  foundedDateEn: '9 July 2015 (21 Ramadan 1436 AH)',
  defaultWhatsapp: '0321-4061265',
  defaultWhatsappIntl: '923214061265',
  defaultEmails: ['FaizaneShariatFoundation@gmail.com', 'azharmadani85@gmail.com'],
  defaultFacebook: 'https://www.facebook.com/FaizaneShariatFoundation',
  facebookHandle: '@FaizaneShariatFoundation',
};

export const FATWA_CATEGORIES = [
  'عبادات',
  'معاملات',
  'نکاح و طلاق',
  'میراث',
  'جدید مسائل',
  'متفرقات',
];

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

export const APPLICATION_TYPES = [
  { value: 'medical_aid', labelUr: 'مفت علاج / طبی امداد', labelEn: 'Free Medical Aid' },
  { value: 'marriage_aid', labelUr: 'بچی کی شادی میں معاونت', labelEn: 'Marriage Support' },
  { value: 'sadaat_support', labelUr: 'خدمتِ سادات امداد', labelEn: 'Sadaat Family Support' },
  { value: 'employment', labelUr: 'روزگار کی معاونت', labelEn: 'Employment Assistance' },
  { value: 'ifta_training', labelUr: 'تربیتِ افتاء / تخصص داخلہ', labelEn: 'Ifta Training' },
];

export const VOCATIONAL_COURSES = [
  {
    name: 'سلائی کڑھائی',
    enName: 'Stitching & Embroidery',
    duration: '8 ہفتے',
    summary: 'بنیادی و جدید سلائی، کٹنگ، ہاتھ و مشین کی کڑھائی تاکہ خواتین گھر بیٹھے آمدنی حاصل کر سکیں۔',
    fee: 'مستحقین کے لیے فری / رعایتی',
  },
  {
    name: 'بیوٹیشن کورس',
    enName: 'Beautician Course',
    duration: '6 ہفتے',
    summary: 'باپردہ ماحول میں ماہر ٹرینرز کی نگرانی میں پروفیشنل بیوٹیشن اسکلز اور عملی مشق۔',
    fee: 'مستحقین کے لیے فری / رعایتی',
  },
  {
    name: 'ریڈی میڈ ڈریس ڈیزائننگ',
    enName: 'Readymade Dress Designing',
    duration: '8 ہفتے',
    summary: 'جدید فیشن اور شرعی حدود کے مطابق ریڈی میڈ کپڑوں کی ڈیزائننگ، فنشنگ اور مارکیٹنگ کی تربیت۔',
    fee: 'مستحقین کے لیے فری / رعایتی',
  },
];

export const ROLE_LABELS = {
  super_admin: { ur: 'سپر ایڈمن', en: 'Super Admin' },
  mufti_editor: { ur: 'مفتی ایڈیٹر (دارالافتاء)', en: 'Mufti Editor' },
  media_manager: { ur: 'میڈیا منیجر', en: 'Media Manager' },
  women_courses_coord: { ur: 'خواتین کورسز کوآرڈینیٹر', en: 'Women Courses Coordinator' },
};

export function formatWhatsappHref(phone = '') {
  const digits = String(phone || FOUNDATION.defaultWhatsappIntl).replace(/\D/g, '');
  const intl = digits.startsWith('0') ? `92${digits.slice(1)}` : digits || FOUNDATION.defaultWhatsappIntl;
  return `https://wa.me/${intl}`;
}

export function formatPKR(num = 0) {
  return new Intl.NumberFormat('en-PK').format(Number(num) || 0);
}
