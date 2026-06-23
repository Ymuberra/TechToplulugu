
const authMiddleware = (req, res, next) => {

  console.log('Auth kontrolü yapıldı:', req.path);
  next();
};

module.exports = authMiddleware;
