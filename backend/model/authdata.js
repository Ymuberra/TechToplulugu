/**
 * authdata.js - Kimlik Doğrulama Veri Modeli
 * Veritabanındaki admin ve kullanıcı bilgilerine erişim sağlar.
 */
const pool = require('./db');

exports.findAdminByUsername = async (username) => {
  const [rows] = await pool.query('SELECT * FROM admins WHERE username = ?', [username]);
  return rows[0];
};

exports.updateLastLogin = async (id) => {
  await pool.query('UPDATE admins SET last_login = NOW() WHERE id = ?', [id]);
};
