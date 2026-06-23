
const errorMiddleware = (err, req, res, next) => {
  console.error('HATA YAKALANDI:', err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Sunucu tarafında beklenmedik bir hata oluştu.';

  res.status(statusCode).json({
    success: false,
    error: message,
    // Geliştirme aşamasında hatayı detaylı göster, production'da gizle
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
};

module.exports = errorMiddleware;
