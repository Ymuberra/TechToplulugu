const pool = require('../model/db');
const crypto = require('crypto');

// Şifreyi SHA-256 ile hashleyen yardımcı fonksiyon
const hashPassword = (password) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'E-posta veya şifre eksik' });
    }

    const connection = await pool.getConnection();
    let rows = [];
    try {
      const [adminRows] = await connection.query('SELECT * FROM admin_users WHERE email = ?', [email]);
      rows = adminRows;
    } catch (err) {
      console.log('admin_users tablosu bulunamadı, members tablosuna bakılıyor...');
    }

    // Eğer admin_users tablosunda yoksa veya tablo yoksa, members tablosuna bak (sadece rolü admin olanlar)
    if (rows.length === 0) {
      const [memberRows] = await connection.query('SELECT * FROM members WHERE email = ? AND role = "admin"', [email]);
      rows = memberRows;
    }

    connection.release();

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Geçersiz e-posta veya şifre' });
    }

    const user = rows[0];
    const hashedInput = hashPassword(password);

    // Şifre kontrolü
    if (user.password === hashedInput || user.password === password) {
      req.session.isAdmin = true;
      req.session.userId = user.id;

      return res.json({
        success: true,
        message: 'Giriş başarılı',
        user: {
          id: user.id,
          username: user.username || `${user.name} ${user.surname}`,
          email: user.email,
          role: user.role
        }
      });
    } else {
      return res.status(401).json({ error: 'Geçersiz e-posta veya şifre' });
    }
  } catch (error) {
    console.error('Login Hatası:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
};

// Yalnızca şifre sıfırlamak (unuttuğunuz durumlarda) kullanılabilecek gizli acil durum rotası
exports.resetAdminPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const hashed = hashPassword(newPassword);

    const connection = await pool.getConnection();
    await connection.query('UPDATE admin_users SET password = ? WHERE email = ?', [hashed, email]);
    connection.release();

    res.json({ success: true, message: 'Şifreniz güncellendi. Artık yeni şifrenizle giriş yapabilirsiniz.' });
  } catch (error) {
    res.status(500).json({ error: 'Güncellenemedi' });
  }
};
