const session = require('express-session');

const sessionConfig = session({
  secret: 'tech_toplulugu_gizli_anahtar', // Güvenlik için gizli kelime
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24, // 1 gün geçerli
    secure: false, // Localhost'ta çalıştığımız için false
    sameSite: 'lax'
  }
});

module.exports = sessionConfig;
