import { Project } from '../models/index.js';
import { slugify } from '../utils/sanitize.js';

export async function listProjects(req, res, next) {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'all') {
      filter.category = String(req.query.category);
    }
    if (req.query.status && req.query.status !== 'all') {
      filter.status = String(req.query.status);
    }
    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }

    const projects = await Project.find(filter).sort({ isFeatured: -1, createdAt: -1 }).lean();
    return res.json({ projects });
  } catch (err) {
    return next(err);
  }
}

export async function getProjectBySlug(req, res, next) {
  try {
    const project = await Project.findOne({ slug: String(req.params.slug).toLowerCase() }).lean();
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.json({ project });
  } catch (err) {
    return next(err);
  }
}

export async function createProject(req, res, next) {
  try {
    const body = { ...req.body };
    if (!body.slug) {
      body.slug = `${slugify(body.titleEn || body.titleUr || 'project')}-${Date.now().toString(36)}`;
    }
    if (body.targetAmount > 0 && body.progressPercent === undefined) {
      body.progressPercent = Math.min(
        100,
        Math.round(((body.collectedAmount || 0) / body.targetAmount) * 100)
      );
    }
    const project = await Project.create(body);
    return res.status(201).json({ project });
  } catch (err) {
    return next(err);
  }
}

export async function updateProject(req, res, next) {
  try {
    const update = { ...req.body };
    if (update.targetAmount > 0 && update.collectedAmount !== undefined && update.progressPercent === undefined) {
      update.progressPercent = Math.min(
        100,
        Math.round((Number(update.collectedAmount) / Number(update.targetAmount)) * 100)
      );
    }
    const project = await Project.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.json({ project });
  } catch (err) {
    return next(err);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.json({ message: 'Project deleted' });
  } catch (err) {
    return next(err);
  }
}
