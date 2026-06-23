
const csrfProtection = (req, res, next) => {
  const safeMethods = ['GET', 'HEAD', 'OPTIONS'];
  if (safeMethods.includes(req.method)) {
    return next();
  }


  console.log(`[CSRF DENETİMİ] Yol: ${req.path}`);
  console.log('Cookies:', req.cookies);

  const tokenFromCookie = req.cookies.csrfToken || req.signedCookies?.csrfToken;
  const tokenFromHeader = req.headers['x-csrf-token'];
  const tokenFromBody = req.body ? req.body._csrf : null;

  const validToken = tokenFromHeader || tokenFromBody;

  if (!tokenFromCookie || validToken !== tokenFromCookie) {
    console.log(`--- CSRF HATASI ---`);
    console.log(`Çerezdeki: ${tokenFromCookie ? 'VAR' : 'YOK'}`);
    console.log(`Formdaki/Headerdaki: ${validToken ? 'VAR' : 'YOK'}`);
    return res.status(403).json({ error: 'Güvenlik doğrulaması başarısız (CSRF).' });
  }

  return next();
};

module.exports = csrfProtection;
