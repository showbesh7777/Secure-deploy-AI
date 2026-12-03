function notFoundHandler(req, res) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }
  const status = err.statusCode || err.status || 500;
  const isProd = process.env.NODE_ENV === 'production';

  console.error(`[API Error] ${req.method} ${req.originalUrl}:`, err.message);

  return res.status(status).json({
    error: err.expose || !isProd ? err.message : 'Internal server error.',
    code: err.code || undefined
  });
}

module.exports = { notFoundHandler, errorHandler };
