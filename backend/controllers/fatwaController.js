import { Fatwa, FATWA_CATEGORIES, FATWA_STATUSES } from '../models/index.js';
import { generateUniqueCode } from '../utils/codeGenerator.js';
import { escapeRegex, toPositiveInt } from '../utils/sanitize.js';

// Public fields never include askerContact
const PUBLIC_FATWA_PROJECTION =
  'trackingCode questionTitle questionBody answerBody category isPublic status answeredBy pdfUrl views publishedAt createdAt';

export async function listPublicFatawa(req, res, next) {
  try {
    const page = toPositiveInt(req.query.page, 1, 500);
    const limit = toPositiveInt(req.query.limit, 12, 50);
    const category = String(req.query.category || '').trim();
    const q = String(req.query.q || '').trim();

    const filter = { isPublic: true, status: 'published' };
    if (category && category !== 'all' && FATWA_CATEGORIES.includes(category)) {
      filter.category = category;
    }
    if (q) {
      const rx = new RegExp(escapeRegex(q), 'i');
      filter.$or = [
        { questionTitle: rx },
        { questionBody: rx },
        { answerBody: rx },
        { trackingCode: rx },
      ];
    }

    const [items, total] = await Promise.all([
      Fatwa.find(filter)
        .select(PUBLIC_FATWA_PROJECTION)
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Fatwa.countDocuments(filter),
    ]);

    return res.json({
      fatawa: items,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getPublicFatwa(req, res, next) {
  try {
    const idOrCode = String(req.params.id || '').trim();
    const isCode = /^FSF-/i.test(idOrCode);
    const filter = isCode
      ? { trackingCode: idOrCode.toUpperCase(), isPublic: true, status: 'published' }
      : { _id: idOrCode, isPublic: true, status: 'published' };

    const fatwa = await Fatwa.findOneAndUpdate(
      filter,
      { $inc: { views: 1 } },
      { new: true }
    )
      .select(PUBLIC_FATWA_PROJECTION)
      .lean();

    if (!fatwa) {
      return res.status(404).json({ message: 'Fatwa not found' });
    }
    return res.json({ fatwa });
  } catch (err) {
    return next(err);
  }
}

export async function submitQuestion(req, res, next) {
  try {
    const { questionTitle, questionBody, category, askerName, askerContact } = req.body;
    if (!questionTitle || !questionBody) {
      return res.status(400).json({ message: 'Question title and details are required' });
    }

    const trackingCode = await generateUniqueCode(Fatwa, 'trackingCode', 'FSF');
    const safeCategory = FATWA_CATEGORIES.includes(category) ? category : 'متفرقات';

    await Fatwa.create({
      trackingCode,
      questionTitle: String(questionTitle).trim(),
      questionBody: String(questionBody).trim(),
      category: safeCategory,
      askerName: String(askerName || '').trim(),
      askerContact: String(askerContact || '').trim(),
      isPublic: false,
      status: 'pending',
    });

    return res.status(201).json({
      trackingCode,
      message: 'آپ کا سوال موصول ہو گیا ہے، ٹریکنگ کوڈ محفوظ کر لیں۔',
    });
  } catch (err) {
    return next(err);
  }
}

export async function trackFatwa(req, res, next) {
  try {
    const code = String(req.params.trackingCode || '').trim().toUpperCase();
    if (!code) {
      return res.status(400).json({ message: 'Tracking code is required' });
    }

    // Never expose askerContact or askerName on public tracking endpoint
    const fatwa = await Fatwa.findOne({ trackingCode: code })
      .select('trackingCode questionTitle category status answeredBy pdfUrl publishedAt createdAt updatedAt answerBody isPublic')
      .lean();

    if (!fatwa) {
      return res.status(404).json({ message: 'کوئی فتویٰ اس ٹریکنگ کوڈ کے ساتھ نہیں ملا۔' });
    }

    // Only include answerBody once answered or published
    const canShowAnswer = fatwa.status === 'answered' || fatwa.status === 'published';
    return res.json({
      fatwa: {
        trackingCode: fatwa.trackingCode,
        questionTitle: fatwa.questionTitle,
        category: fatwa.category,
        status: fatwa.status,
        answeredBy: fatwa.answeredBy,
        pdfUrl: canShowAnswer ? fatwa.pdfUrl : '',
        answerBody: canShowAnswer ? fatwa.answerBody : '',
        isPublic: fatwa.isPublic,
        publishedAt: fatwa.publishedAt,
        createdAt: fatwa.createdAt,
        updatedAt: fatwa.updatedAt,
      },
    });
  } catch (err) {
    return next(err);
  }
}

// --- Admin endpoints ---
export async function listAdminFatawa(req, res, next) {
  try {
    const status = String(req.query.status || '').trim();
    const category = String(req.query.category || '').trim();
    const q = String(req.query.q || '').trim();
    const page = toPositiveInt(req.query.page, 1, 500);
    const limit = toPositiveInt(req.query.limit, 25, 100);

    const filter = {};
    if (status && status !== 'all' && FATWA_STATUSES.includes(status)) filter.status = status;
    if (category && category !== 'all' && FATWA_CATEGORIES.includes(category)) {
      filter.category = category;
    }
    if (q) {
      const rx = new RegExp(escapeRegex(q), 'i');
      filter.$or = [{ trackingCode: rx }, { questionTitle: rx }, { questionBody: rx }];
    }

    const [fatawa, total] = await Promise.all([
      Fatwa.find(filter)
        .select('+askerContact')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Fatwa.countDocuments(filter),
    ]);

    return res.json({
      fatawa,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    return next(err);
  }
}

export async function createAdminFatwa(req, res, next) {
  try {
    const {
      questionTitle,
      questionBody,
      answerBody,
      category,
      answeredBy,
      isPublic,
      status,
      pdfUrl,
    } = req.body;

    if (!questionTitle || !questionBody) {
      return res.status(400).json({ message: 'Question title and body are required' });
    }

    const trackingCode = await generateUniqueCode(Fatwa, 'trackingCode', 'FSF');
    const safeStatus = FATWA_STATUSES.includes(status) ? status : answerBody ? 'published' : 'pending';
    const safePublic = Boolean(isPublic && safeStatus === 'published');

    const fatwa = await Fatwa.create({
      trackingCode,
      questionTitle: String(questionTitle).trim(),
      questionBody: String(questionBody).trim(),
      answerBody: String(answerBody || '').trim(),
      category: FATWA_CATEGORIES.includes(category) ? category : 'متفرقات',
      answeredBy: String(answeredBy || 'دارالافتاء فیضانِ شریعت فاؤنڈیشن').trim(),
      isPublic: safePublic,
      status: safeStatus,
      pdfUrl: String(pdfUrl || '').trim(),
      publishedAt: safeStatus === 'published' ? new Date() : null,
    });

    return res.status(201).json({ fatwa });
  } catch (err) {
    return next(err);
  }
}

export async function updateAdminFatwa(req, res, next) {
  try {
    const { id } = req.params;
    const fatwa = await Fatwa.findById(id).select('+askerContact');
    if (!fatwa) {
      return res.status(404).json({ message: 'Fatwa not found' });
    }

    const fields = [
      'questionTitle',
      'questionBody',
      'answerBody',
      'category',
      'answeredBy',
      'pdfUrl',
      'isPublic',
      'status',
    ];

    for (const key of fields) {
      if (req.body[key] !== undefined) {
        fatwa[key] = req.body[key];
      }
    }

    if (fatwa.status === 'published' && !fatwa.publishedAt) {
      fatwa.publishedAt = new Date();
    }
    if (fatwa.status !== 'published') {
      fatwa.isPublic = false;
    }

    await fatwa.save();
    return res.json({ fatwa });
  } catch (err) {
    return next(err);
  }
}

export async function deleteAdminFatwa(req, res, next) {
  try {
    const deleted = await Fatwa.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Fatwa not found' });
    }
    return res.json({ message: 'Fatwa deleted' });
  } catch (err) {
    return next(err);
  }
}
