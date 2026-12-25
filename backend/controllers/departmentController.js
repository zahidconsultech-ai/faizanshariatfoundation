import { Department } from '../models/index.js';

export async function listDepartments(req, res, next) {
  try {
    const filter = {};
    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }
    const departments = await Department.find(filter).sort({ order: 1, number: 1 }).lean();
    return res.json({ departments });
  } catch (err) {
    return next(err);
  }
}

export async function getDepartmentBySlug(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const department = await Department.findOne({ slug }).lean();
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }
    return res.json({ department });
  } catch (err) {
    return next(err);
  }
}

export async function updateDepartment(req, res, next) {
  try {
    const { id } = req.params;
    const allowed = [
      'titleUr',
      'titleEn',
      'shortSummaryUr',
      'fullDescriptionUr',
      'iconName',
      'isFeatured',
      'order',
    ];
    const update = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        update[key] = req.body[key];
      }
    }

    const department = await Department.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }
    return res.json({ department });
  } catch (err) {
    return next(err);
  }
}
