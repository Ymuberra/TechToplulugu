/**
 * isAuth.js - Yetki Kontrolü Middleware
 * Sadece giriş yapmış ve 'admin' rolüne sahip kullanıcıların 
 * admin paneline ve hassas API uçlarına erişmesini sağlar.
 */
const isAuth = (req, res, next) => {
  // CSRF token alma isteğine her zaman izin ver
  if (req.path.startsWith('/api/csrf-token')) return next();
  
  // Oturumda admin yetkisi var mı kontrol et
  if (req.session && req.session.isAdmin) {
    console.log(`[YETKİ ONAYLANDI]: ${req.path}`);
    return next();
  }
  
  console.log(`[YETKİ REDDEDİLDİ]: ${req.path}`);
  return res.status(401).json({ 
    error: 'Bu sayfaya erişim yetkiniz yok. Lütfen admin girişi yapın.' 
  });
};

module.exports = isAuth;
