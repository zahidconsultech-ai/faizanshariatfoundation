export function notFound(_req, res) {
  res.status(404).json({ message: 'API route not found' });
}

export function errorHandler(err, _req, res, _next) {
  if (err?.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((e) => e.message);
    return res.status(400).json({ message: messages.join(', ') || 'Validation error' });
  }
  if (err?.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return res.status(409).json({ message: `Duplicate value for ${field}` });
  }
  if (err?.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid ID format' });
  }

  const status = err?.statusCode || 500;
  const message =
    status >= 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err?.message || 'Internal server error';

  if (status >= 500) {
    console.error('[API Error]', err);
  }
  return res.status(status).json({ message });
}
