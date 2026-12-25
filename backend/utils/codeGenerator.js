import crypto from 'crypto';

export function generateTrackingCode(prefix = 'FSF') {
  const num = crypto.randomInt(1000, 9999);
  const tail = crypto.randomBytes(1).toString('hex').toUpperCase();
  return `${prefix}-${num}${tail}`;
}

export async function generateUniqueCode(Model, field, prefix) {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const candidate = generateTrackingCode(prefix);
    const exists = await Model.exists({ [field]: candidate });
    if (!exists) return candidate;
  }
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}
