import { MediaPost, MEDIA_TYPES } from '../models/index.js';
import { toPositiveInt } from '../utils/sanitize.js';

export async function listPublicMedia(req, res, next) {
  try {
    const limit = toPositiveInt(req.query.limit, 24, 60);
    const filter = { isPublished: true };
    if (req.query.type && req.query.type !== 'all' && MEDIA_TYPES.includes(req.query.type)) {
      filter.type = req.query.type;
    }

    const posts = await MediaPost.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    return res.json({ posts });
  } catch (err) {
    return next(err);
  }
}

export async function listAdminMedia(req, res, next) {
  try {
    const filter = {};
    if (req.query.type && req.query.type !== 'all' && MEDIA_TYPES.includes(req.query.type)) {
      filter.type = req.query.type;
    }
    const posts = await MediaPost.find(filter).sort({ createdAt: -1 }).lean();
    return res.json({ posts });
  } catch (err) {
    return next(err);
  }
}

export async function createMediaPost(req, res, next) {
  try {
    const { titleUr, type, mediaUrl, descriptionUr, tags, isPublished } = req.body;
    if (!titleUr || !MEDIA_TYPES.includes(type)) {
      return res.status(400).json({ message: 'Title and valid media type are required' });
    }

    const parsedTags = Array.isArray(tags)
      ? tags
      : String(tags || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);

    const post = await MediaPost.create({
      titleUr: String(titleUr).trim(),
      type,
      mediaUrl: String(mediaUrl || '').trim(),
      descriptionUr: String(descriptionUr || '').trim(),
      tags: parsedTags,
      isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
      publishedAt: new Date(),
    });
    return res.status(201).json({ post });
  } catch (err) {
    return next(err);
  }
}

export async function updateMediaPost(req, res, next) {
  try {
    const update = { ...req.body };
    if (typeof update.tags === 'string') {
      update.tags = update.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
    }
    const post = await MediaPost.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!post) {
      return res.status(404).json({ message: 'Media post not found' });
    }
    return res.json({ post });
  } catch (err) {
    return next(err);
  }
}

export async function deleteMediaPost(req, res, next) {
  try {
    const deleted = await MediaPost.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Media post not found' });
    }
    return res.json({ message: 'Media post deleted' });
  } catch (err) {
    return next(err);
  }
}
