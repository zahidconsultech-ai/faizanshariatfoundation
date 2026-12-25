import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import {
  User,
  SiteSetting,
  Department,
  Fatwa,
  Project,
  MediaPost,
} from './models/index.js';

// Exactly 10 official departments
const DEPARTMENTS = [
  {
    number: 1,
    slug: 'darul-ifta',
    titleUr: 'دارالافتاء فیضانِ شریعت فاؤنڈیشن',
    titleEn: 'Dar-ul-Ifta Faizane Shariat',
    shortSummaryUr:
      'شرعی مسائل کے مستند جوابات، واٹس ایپ کے ذریعے روزانہ فتاویٰ کی ترسیل اور مفتی محمد اظہر مدنی کی زیرِ نگرانی تخصص فی الافتاء کی تربیت۔',
    fullDescriptionUr:
      'دارالافتاء فیضانِ شریعت فاؤنڈیشن امتِ مسلمہ کی شرعی رہنمائی کا مرکزی شعبہ ہے۔ یہاں مفتی محمد اظہر مدنی (رئیس دارالافتاء) اور ماہر مفتیانِ کرام کی نگرانی میں عبادات، معاملات، نکاح و طلاق، میراث اور جدید مسائل کے مستند و مدلل جوابات دیے جاتے ہیں۔ 30,000 سے زائد افراد واٹس ایپ کے ذریعے باقاعدہ فتاویٰ حاصل کر رہے ہیں، جبکہ نوجوان علماء کے لیے تربیتِ افتاء کا باقاعدہ نظام بھی موجود ہے۔',
    iconName: 'Scale',
    isFeatured: true,
    order: 1,
  },
  {
    number: 2,
    slug: 'khidmat-e-sadaat',
    titleUr: 'خدمتِ سادات',
    titleEn: 'Khidmat-e-Sadaat',
    shortSummaryUr:
      'مستحق سادات خاندانوں کی عزتِ نفس کے تحفظ کے ساتھ ماہانہ امداد، راشن، کپڑوں، بیواؤں کی کفالت اور بچیوں کی شادیوں میں معاونت۔',
    fullDescriptionUr:
      'اہلِ بیتِ اطہار اور ساداتِ کرام کی خدمت فاؤنڈیشن کی اولین ترجیحات میں شامل ہے۔ زکوٰۃ سے الگ خالص عطیات و صدقات کے ذریعے مستحق سادات خاندانوں کی ماہانہ کفالت، راشن، ملبوسات، بیواؤں کی نگہداشت، تعلیم اور بچیوں کی شادیوں کے انتظامات انتہائی رازداری اور احترام کے ساتھ کیے جاتے ہیں۔',
    iconName: 'HeartHandshake',
    isFeatured: true,
    order: 2,
  },
  {
    number: 3,
    slug: 'ilmi-marakiz',
    titleUr: 'علمی مراکز کا قیام',
    titleEn: 'Establishment of Educational Centers',
    shortSummaryUr:
      'پارس کاغان میں جامعہ فیضانِ شریعت للبنات کا قیام اور لاہور میں مرکزی علمی و فلاحی کمپلیکس کا منصوبہ۔',
    fullDescriptionUr:
      'دینی و عصری تعلیم کے فروغ کے لیے فاؤنڈیشن ملک بھر میں معیاری علمی مراکز قائم کر رہی ہے۔ وادیٔ کاغان کے علاقے پارس میں جامعہ فیضانِ شریعت للبنات زیرِ خدمت ہے جہاں طالبات کو دینی تعلیم دی جا رہی ہے۔ اسی سلسلے میں لاہور میں مرکزی کمپلیکس کے قیام کا اہم منصوبہ جاری ہے جہاں دارالافتاء، لائبریری، اسٹوڈیو اور فلاحی شعبے یکجا ہوں گے۔',
    iconName: 'Building2',
    isFeatured: true,
    order: 3,
  },
  {
    number: 4,
    slug: 'ilm-o-ulama',
    titleUr: 'علم و علماء کی خدمت',
    titleEn: 'Service to Knowledge & Scholars',
    shortSummaryUr:
      'طلبائے دین کے لیے مفت نصابی کتب کی فراہمی اور مستحق علماء کرام کے لیے باعزت گھروں کی تعمیر (اب تک 8+ گھر مکمل)۔',
    fullDescriptionUr:
      'فاؤنڈیشن کا یقین ہے کہ علم و علماء کا تحفظ دراصل دینِ اسلام کا تحفظ ہے۔ اس شعبے کے تحت مستحق طلباء کو مفت درسی کتب اور تعلیمی سہولیات فراہم کی جاتی ہیں۔ ساتھ ہی بے گھر اور مستحق علماء کرام کے لیے رہائشی مکانات تعمیر کیے جاتے ہیں۔ الحمدللہ اب تک 8 سے زائد گھر مکمل کیے جا چکے ہیں اور ہر سال کم از کم 1 نیا گھر بنانے کا ہدف جاری ہے۔',
    iconName: 'GraduationCap',
    isFeatured: true,
    order: 4,
  },
  {
    number: 5,
    slug: 'dukhi-insaniyat',
    titleUr: 'دکھی انسانیت کے لیے فلاحی کام',
    titleEn: 'Humanitarian Welfare Relief',
    shortSummaryUr:
      'ہر ماہ مستحق بچیوں کی شادیاں، کے پی کے پہاڑی علاقوں میں ہنگامی امداد اور بے روزگار افراد کو باعزت روزگار کی فراہمی۔',
    fullDescriptionUr:
      'بلا تفریقِ رنگ و نسل دکھی انسانیت کی خدمت کے لیے یہ شعبہ سرگرمِ عمل ہے۔ مستحق یتیم اور غریب بچیوں کی ماہانہ شادیوں کا اہتمام، خیبر پختونخوا کے دشوار گزار پہاڑی علاقوں میں موسمی و ہنگامی امداد، اور ہنر مند بے روزگار افراد کو چھوٹے کاروبار یا روزگار شروع کرنے میں عملی معاونت فراہم کی جاتی ہے۔',
    iconName: 'HandHeart',
    isFeatured: true,
    order: 5,
  },
  {
    number: 6,
    slug: 'khidmat-e-masajid',
    titleUr: 'خدمتِ مساجد',
    titleEn: 'Mosque Construction & Renovation',
    shortSummaryUr:
      'پسماندہ اور دیہی علاقوں میں نئی مساجد کی تعمیر، مرمت، صفائی، وضو خانے اور بنیادی سہولیات کی فراہمی۔',
    fullDescriptionUr:
      'مساجد اللہ کے گھر اور مسلم معاشرے کی روح ہیں۔ فیضانِ شریعت فاؤنڈیشن پسماندہ و پہاڑی علاقوں میں جہاں مسجد کی اشد ضرورت ہو وہاں نئی مساجد تعمیر کرتی ہے اور پرانی مساجد کی مرمت، صفائی، ساؤنڈ سسٹم اور وضو خانوں کی بہتری میں بھرپور تعاون فراہم کرتی ہے۔',
    iconName: 'Landmark',
    isFeatured: false,
    order: 6,
  },
  {
    number: 7,
    slug: 'khidmat-e-madaris',
    titleUr: 'خدمتِ مدارس',
    titleEn: 'Support for Seminaries (Madaris)',
    shortSummaryUr:
      'وسائل سے محروم دینی مدارس کی مالی، تعمیراتی اور انتظامی معاونت تاکہ قرآن و سنت کا فیض جاری رہے۔',
    fullDescriptionUr:
      'دینی مدارس اسلام کے قلعے ہیں۔ کئی چھوٹے اور دیہی مدارس شدید مالی مشکلات کا شکار ہوتے ہیں۔ یہ شعبہ ایسے مستحق مدارس کی ماہانہ کفالت، اساتذہ کے مشاہرے، طلباء کے کھانے اور تعمیراتی ضروریات پوری کرنے کے لیے پُرعزم انداز میں کام کر رہا ہے۔',
    iconName: 'BookOpen',
    isFeatured: false,
    order: 7,
  },
  {
    number: 8,
    slug: 'muft-ilaaj',
    titleUr: 'غرباء کا مفت علاج',
    titleEn: 'Free Medical Treatment',
    shortSummaryUr:
      'ماہر ڈاکٹروں کی زیرِ نگرانی مستحق اور غریب مریضوں کا مفت معائنہ، ادویات، ٹیسٹ اور ضروری آپریشنز میں امداد۔',
    fullDescriptionUr:
      'بیماری کی صورت میں غریب خاندان شدید آزمائش سے گزرتے ہیں۔ اس شعبے کے ذریعے ماہر و مستند ڈاکٹروں کے تعاون سے مستحق مریضوں کا مفت علاج، ادویات، لیبارٹری ٹیسٹ اور ناگزیر آپریشنز کا بندوبست کیا جاتا ہے تاکہ کوئی شخص محض غربت کے سبب علاج سے محروم نہ رہے۔',
    iconName: 'Stethoscope',
    isFeatured: true,
    order: 8,
  },
  {
    number: 9,
    slug: 'khawateen-khud-kafeel',
    titleUr: 'خواتین کو خود کفیل بنانا',
    titleEn: "Women's Vocational Empowerment",
    shortSummaryUr:
      'باپردہ ماحول میں خواتین کے لیے مختصر ہنرمندانہ کورسز: سلائی کڑھائی، بیوٹیشن اور ریڈی میڈ ڈریس ڈیزائننگ۔',
    fullDescriptionUr:
      'خواتین کو شرعی حدود اور باپردہ ماحول میں معاشی طور پر خود کفیل بنانے کے لیے فاؤنڈیشن مختصر اور عملی کورسز کروا رہی ہے جن میں سلائی کڑھائی، بیوٹیشن کورس اور ریڈی میڈ ڈریس ڈیزائننگ شامل ہیں۔ ان کورسز کے ذریعے مستحق خواتین اور بچیاں گھر بیٹھے باعزت روزگار کمانے کے قابل ہو رہی ہیں۔',
    iconName: 'Scissors',
    isFeatured: false,
    order: 9,
  },
  {
    number: 10,
    slug: 'social-media-studio',
    titleUr: 'سوشل میڈیا و اسٹوڈیو پراجیکٹ',
    titleEn: 'Social Media & Studio Project',
    shortSummaryUr:
      'مستند اسلامی رہنمائی پوسٹس، مختصر ویڈیوز، فتاویٰ کلپس کی تیاری اور مستقبل کے میڈیا اسٹوڈیو کا قیام۔',
    fullDescriptionUr:
      'دورِ حاضر کے تقاضوں کے مطابق دینِ اسلام کا صحیح، معتدل اور مستند پیغام جدید ڈیجیٹل ذرائع سے عام کرنے کے لیے سوشل میڈیا و اسٹوڈیو پراجیکٹ قائم کیا گیا ہے۔ اس کے تحت شرعی مسائل پر مختصر ویڈیوز، گرافک پوسٹس اور آگاہی مہمات چلائی جا رہی ہیں جبکہ جلد جدید ریکارڈنگ اسٹوڈیو کے قیام کا کام بھی مکمل کیا جائے گا۔',
    iconName: 'Video',
    isFeatured: false,
    order: 10,
  },
];

const SAMPLE_FATAWA = [
  {
    trackingCode: 'FSF-1001',
    questionTitle: 'قربانی کے نصاب اور زکوٰۃ کے نصاب میں کیا فرق ہے؟',
    questionBody:
      'السلام علیکم مفتی صاحب! برائے مہربانی وضاحت فرما دیں کہ قربانی واجب ہونے کے نصاب اور زکوٰۃ کے نصاب میں کیا فرق ہے؟ کیا قربانی پر بھی سال گزرنا شرط ہے؟',
    answerBody:
      'وعلیکم السلام ورحمۃ اللہ وبرکاتہ!\n\nالجواب بعون الملک الوھاب:\nزکوٰۃ واجب ہونے کے لیے صرف سونا، چاندی، نقدی یا مالِ تجارت کا نصاب کے برابر ہونا اور اس پر قمری سال گزرنا ضروری ہے۔ جبکہ صدقہ فطر اور قربانی واجب ہونے کے لیے حاجتِ اصلیہ سے زائد کسی بھی قسم کا مال (چاہے رہائش کے علاوہ اضافی مکان یا سامان ہو) نصاب کی مالیت کو پہنچنا کافی ہے، اور قربانی کے لیے اس مال پر سال گزرنا شرط نہیں ہوتا۔\n\nواللہ اعلم بالصواب۔',
    category: 'عبادات',
    isPublic: true,
    status: 'published',
    answeredBy: 'مفتی محمد اظہر مدنی — رئیس دارالافتاء فیضانِ شریعت',
    views: 428,
    publishedAt: new Date('2026-06-15'),
  },
  {
    trackingCode: 'FSF-1002',
    questionTitle: 'آن لائن کاروبار اور ڈراپ شپنگ کی شرعی حیثیت کیا ہے؟',
    questionBody:
      'کیا آج کل رائج آن لائن ڈراپ شپنگ کا کاروبار شریعت کے مطابق جائز ہے جس میں چیز قبضے میں لیے بغیر آگے فروخت کر دی جاتی ہے؟',
    answerBody:
      'وعلیکم السلام ورحمۃ اللہ وبرکاتہ!\n\nالجواب بعون الملک الوھاب:\nشریعت میں کسی بھی ایسی چیز کو بیچنا جائز نہیں جو فروخت کنندہ کی ملکیت اور قبضے میں نہ ہو۔ لہٰذا اگر ڈراپ شپنگ میں بیع سے پہلے چیز ملکیت و قبضے میں نہ آئے تو وہ بیع جائز نہیں۔ اس کے جائز متبادلات یہ ہیں کہ: (1) پہلے گاہک سے محض وعدۂ خرید لیا جائے اور چیز خرید کر قبضہ لینے کے بعد باقاعدہ بیع کی جائے، یا (2) فروخت کنندہ اصل مالک کا وکیل (ایجنٹ) بن کر کمیشن طے کرے اور گاہک کا آرڈر آگے منتقل کرے۔\n\nواللہ اعلم بالصواب۔',
    category: 'معاملات',
    isPublic: true,
    status: 'published',
    answeredBy: 'دارالافتاء فیضانِ شریعت فاؤنڈیشن',
    views: 615,
    publishedAt: new Date('2026-07-02'),
  },
  {
    trackingCode: 'FSF-1003',
    questionTitle: 'زکوٰۃ کی رقم سے مستحق خاندان کے علاج یا ادویات کا انتظام کرنا',
    questionBody:
      'کیا ہم اپنی زکوٰۃ کی رقم کسی غریب مریض کے آپریشن یا ادویات پر خرچ کر سکتے ہیں؟ براہِ کرم رہنمائی فرمائیں۔',
    answerBody:
      'وعلیکم السلام ورحمۃ اللہ وبرکاتہ!\n\nالجواب بعون الملک الوھاب:\nجی ہاں! اگر مریض شرعی طور پر مستحقِ زکوٰۃ ہو تو زکوٰۃ کی رقم اسے مالک بنا کر دے دی جائے، پھر وہ خود یا اس کے وکیل کی اجازت سے اس رقم سے علاج و ادویات کا بل ادا کیا جائے تو زکوٰۃ ادا ہو جائے گی۔ تملیک (مالک بنانا) زکوٰۃ کی ادائیگی کے لیے ضروری ہے۔\n\nواللہ اعلم بالصواب۔',
    category: 'عبادات',
    isPublic: true,
    status: 'published',
    answeredBy: 'دارالافتاء فیضانِ شریعت فاؤنڈیشن',
    views: 312,
    publishedAt: new Date('2026-07-18'),
  },
  {
    trackingCode: 'FSF-1004',
    questionTitle: 'والد کی وفات کے بعد بیوہ، بیٹوں اور بیٹیوں میں وراثت کی تقسیم',
    questionBody:
      'مرحوم کے ورثاء میں ایک بیوہ، دو بیٹے اور دو بیٹیاں ہیں۔ میراث کے حصے کس تناسب سے تقسیم ہوں گے؟',
    answerBody:
      'وعلیکم السلام ورحمۃ اللہ وبرکاتہ!\n\nالجواب بعون الملک الوھاب:\nتجہیز و تکفین اور قرض کی ادائیگی (اور جائز وصیت تہائی کے اندر) کے بعد باقی کل ترکہ 48 حصوں میں تقسیم ہوگا:\n• بیوہ کا حصہ: 1/8 یعنی 6 حصے۔\n• ہر بیٹے کا حصہ: 14 حصے (دو بیٹوں کے 28 حصے)۔\n• ہر بیٹی کا حصہ: 7 حصے (دو بیٹیوں کے 14 حصے)۔\nکل: 6 + 28 + 14 = 48 حصے۔\n\nواللہ اعلم بالصواب۔',
    category: 'میراث',
    isPublic: true,
    status: 'published',
    answeredBy: 'مفتی محمد اظہر مدنی — رئیس دارالافتاء فیضانِ شریعت',
    views: 502,
    publishedAt: new Date('2026-08-05'),
  },
  {
    trackingCode: 'FSF-1005',
    questionTitle: 'موبائل ایپ یا ایس ایم ایس کے ذریعے نکاح کی شرعی حیثیت',
    questionBody:
      'کیا ویڈیو کال یا فون پر گواہوں کی موجودگی میں ایجاب و قبول کرنے سے شرعاً نکاح منعقد ہو جاتا ہے؟',
    answerBody:
      'وعلیکم السلام ورحمۃ اللہ وبرکاتہ!\n\nالجواب بعون الملک الوھاب:\nنکاح کے انعقاد کے لیے مجلسِ واحد (ایک ہی جگہ فریقین یا ان کے وکلاء اور دو عاقل بالغ مسلمان گواہوں کا بیک وقت موجود ہونا) شرط ہے۔ محض فون یا ویڈیو کال پر الگ الگ جگہ رہ کر ایجاب و قبول کرنے سے نکاح منعقد نہیں ہوتا۔ البتہ توکیل (وکیل بنانے) کا شرعی طریقہ اختیار کر کے نکاح پڑھایا جا سکتا ہے۔\n\nواللہ اعلم بالصواب۔',
    category: 'نکاح و طلاق',
    isPublic: true,
    status: 'published',
    answeredBy: 'دارالافتاء فیضانِ شریعت فاؤنڈیشن',
    views: 389,
    publishedAt: new Date('2026-08-22'),
  },
  {
    trackingCode: 'FSF-1006',
    questionTitle: 'ڈیجیٹل والٹ اور ایزی پیسہ/جاز کیش کیش بیک کا حکم',
    questionBody:
      'موبائل اکاؤنٹ میں رقم رکھنے پر ملنے والے منٹ یا کیش بیک کا شرعی حکم کیا ہے؟',
    answerBody:
      'وعلیکم السلام ورحمۃ اللہ وبرکاتہ!\n\nالجواب بعون الملک الوھاب:\nایزی پیسہ یا جاز کیش اکاؤنٹ میں رکھی گئی رقم کمپنی کے پاس قرض کے حکم میں ہے۔ لہٰذا مخصوص بیلنس برقرار رکھنے کی شرط پر جو مفت منٹ، ایس ایم ایس یا کیش بیک ملے وہ قرض پر مشروط نفع ہونے کی وجہ سے سود کے حکم میں آتا ہے، اس سے اجتناب لازم ہے۔ البتہ عام پروموشنل ڈسکاؤنٹ جو بیلنس کی شرط کے بغیر ہو اس کی گنجائش ہے۔\n\nواللہ اعلم بالصواب۔',
    category: 'جدید مسائل',
    isPublic: true,
    status: 'published',
    answeredBy: 'دارالافتاء فیضانِ شریعت فاؤنڈیشن',
    views: 740,
    publishedAt: new Date('2026-09-10'),
  },
];

const FEATURED_PROJECTS = [
  {
    titleUr: 'جامعہ فیضانِ شریعت للبنات (پارس، کاغان)',
    titleEn: 'Jamia Faizane Shariat Lil-Banat (Paras, Kaghan)',
    slug: 'jamia-faizane-shariat-kaghan',
    location: 'پارس، وادیٔ کاغان، خیبر پختونخوا',
    category: 'jamia',
    status: 'active',
    targetAmount: 15000000,
    collectedAmount: 10200000,
    progressPercent: 68,
    galleryUrls: [],
    descriptionUr:
      'وادیٔ کاغان کے پُرفضا علاقے پارس میں طالبات کے لیے قائم دینی تعلیمی ادارہ، جہاں پہاڑی علاقوں کی بچیوں کو معیاری دینی و اخلاقی تعلیم، رہائش اور نصابی سہولیات فراہم کی جا رہی ہیں۔',
    isFeatured: true,
  },
  {
    titleUr: 'فیضانِ شریعت مرکزی کمپلیکس، لاہور',
    titleEn: 'Faizane Shariat Central Complex, Lahore',
    slug: 'lahore-central-complex',
    location: 'لاہور، پنجاب',
    category: 'lahore_center',
    status: 'active',
    targetAmount: 50000000,
    collectedAmount: 11000000,
    progressPercent: 22,
    galleryUrls: [],
    descriptionUr:
      'لاہور میں ایک جامع علمی و فلاحی مرکز کا قیام جس میں دارالافتاء، تحقیقی لائبریری، مسجد، میڈیا اسٹوڈیو، خواتین کا ہنر گاہ ونگ اور میڈیکل ڈسپنسری یکجا ہوں گے۔',
    isFeatured: true,
  },
  {
    titleUr: 'سوشل میڈیا و اسلامک ریکارڈنگ اسٹوڈیو پراجیکٹ',
    titleEn: 'Social Media & Islamic Studio Project',
    slug: 'media-studio-project',
    location: 'لاہور (آن لائن نشر و اشاعت)',
    category: 'studio',
    status: 'planned',
    targetAmount: 2500000,
    collectedAmount: 950000,
    progressPercent: 38,
    galleryUrls: [],
    descriptionUr:
      'مستند شرعی رہنمائی، مختصر ویڈیو فتاویٰ، دینی لیکچرز اور گرافک پیغامات کی معیاری پروڈکشن کے لیے جدید آڈیو/ویڈیو اسٹوڈیو کا قیام۔',
    isFeatured: true,
  },
  {
    titleUr: 'مستحق علماء کرام کے لیے گھروں کی تعمیر',
    titleEn: 'Houses for Deserving Scholars',
    slug: 'scholar-houses-project',
    location: 'پنجاب و خیبر پختونخوا',
    category: 'scholar_house',
    status: 'active',
    targetAmount: 3500000,
    collectedAmount: 2100000,
    progressPercent: 60,
    galleryUrls: [],
    descriptionUr:
      'اب تک الحمدللہ 8 سے زائد باعزت گھر تعمیر کر کے مستحق علماء کرام کے حوالے کیے جا چکے ہیں۔ ہر سال کم از کم 1 نیا گھر تعمیر کرنے کا ہدف جاری ہے۔',
    isFeatured: true,
  },
];

const SAMPLE_MEDIA = [
  {
    titleUr: 'رمضان و زکوٰۃ کے ضروری مسائل — خصوصی نشریات',
    type: 'video',
    mediaUrl: 'https://www.facebook.com/FaizaneShariatFoundation',
    descriptionUr: 'مفتی محمد اظہر مدنی کی زیرِ نگرانی زکوٰۃ کی درست ادائیگی اور جدید مسائل پر مختصر رہنمائی۔',
    tags: ['زکوٰۃ', 'رمضان', 'فتاویٰ'],
    isPublished: true,
    publishedAt: new Date('2026-09-01'),
  },
  {
    titleUr: 'جامعہ فیضانِ شریعت للبنات پارس کاغان کی تعلیمی پیش رفت',
    type: 'announcement',
    mediaUrl: '',
    descriptionUr:
      'الحمدللہ نئے تعلیمی سال کے لیے داخلوں اور طالبات کی کفالت کا سلسلہ جاری ہے۔ مخیر حضرات اس صدقہ جاریہ میں حصہ لے کر عنداللہ ماجور ہوں۔',
    tags: ['کاغان', 'تعلیم', 'اعلان'],
    isPublished: true,
    publishedAt: new Date('2026-09-12'),
  },
  {
    titleUr: 'خدمتِ سادات و مستحق علماء کے گھروں کا منصوبہ',
    type: 'article',
    mediaUrl: '',
    descriptionUr:
      '2015ء سے شروع ہونے والے اس سفر میں آپ کے اعتماد کی بدولت 8 سے زائد گھر مکمل ہو چکے ہیں۔ لاہور مرکزی کمپلیکس کے لیے تعاون کی اپیل۔',
    tags: ['سادات', 'فلاح', 'لاہور مرکز'],
    isPublished: true,
    publishedAt: new Date('2026-09-20'),
  },
];

async function seed() {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB for seeding...');

    // 1. Seed SiteSetting (upsert singleton)
    await SiteSetting.findOneAndUpdate(
      { singletonKey: 'default' },
      {
        $setOnInsert: {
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
              bankName: 'Bank Account (Update in Admin Panel)',
              accountNo: '0000-0000-0000-0000',
              iban: 'PK00XXXX0000000000000000',
              purpose: 'عام فنڈ / زکوٰۃ / صدقات / خدمتِ سادات',
            },
            {
              title: 'فیضانِ شریعت فاؤنڈیشن (EasyPaisa / JazzCash)',
              bankName: 'EasyPaisa / JazzCash',
              accountNo: '0321-4061265',
              iban: '',
              purpose: 'فوری تعاون / لاہور مرکز / مفت علاج',
            },
          ],
        },
      },
      { upsert: true, new: true }
    );
    console.log('✅ SiteSetting initialized');

    // 2. Seed all 10 Departments
    for (const dept of DEPARTMENTS) {
      await Department.findOneAndUpdate({ slug: dept.slug }, { $set: dept }, { upsert: true });
    }
    console.log(`✅ ${DEPARTMENTS.length} Departments seeded`);

    // 3. Seed sample published Fatawa (idempotent by trackingCode)
    for (const fatwa of SAMPLE_FATAWA) {
      await Fatwa.findOneAndUpdate(
        { trackingCode: fatwa.trackingCode },
        { $setOnInsert: fatwa },
        { upsert: true }
      );
    }
    console.log(`✅ ${SAMPLE_FATAWA.length} Sample Fatawa seeded`);

    // 4. Seed featured Projects
    for (const project of FEATURED_PROJECTS) {
      await Project.findOneAndUpdate(
        { slug: project.slug },
        { $setOnInsert: project },
        { upsert: true }
      );
    }
    console.log(`✅ ${FEATURED_PROJECTS.length} Featured Projects seeded`);

    // 5. Seed sample Media Posts (only if collection is empty)
    const mediaCount = await MediaPost.countDocuments();
    if (mediaCount === 0) {
      await MediaPost.insertMany(SAMPLE_MEDIA);
      console.log(`✅ ${SAMPLE_MEDIA.length} Sample Media posts seeded`);
    }

    // 6. Seed initial Super Admin user from .env
    const adminEmail = String(process.env.ADMIN_EMAIL || 'admin@faizaneshariat.org')
      .trim()
      .toLowerCase();
    const adminPassword = String(process.env.ADMIN_PASSWORD || 'ChangeMe@2026!');
    const adminName = String(process.env.ADMIN_NAME || 'Super Admin').trim();

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      await User.create({
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: 'super_admin',
        isActive: true,
      });
      console.log(`✅ Super Admin created: ${adminEmail}`);
    } else {
      console.log(`ℹ️  Super Admin already exists: ${adminEmail}`);
    }

    console.log('🎉 Seeding complete!');
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
