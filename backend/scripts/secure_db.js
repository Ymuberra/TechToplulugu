const mysql = require('mysql2/promise');
const crypto = require('crypto');
require('dotenv').config();

const hashPassword = (password) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

async function secureDatabase() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Root123.',
    database: 'tech_toplulugu'
  });

  try {
    console.log('Veritabanı güvenliği artırılıyor...');

    // admin_users tablosundaki açık şifreleri bul ve hashle
    const [admins] = await connection.query('SELECT id, password FROM admin_users');
    for (let admin of admins) {
      if (admin.password && admin.password.length < 60) { // Hashlenmemiş şifreleri tespit et
        const hashed = hashPassword(admin.password);
        await connection.query('UPDATE admin_users SET password = ? WHERE id = ?', [hashed, admin.id]);
        console.log(`ID: ${admin.id} (admin_users) şifresi hashlendi.`);
      }
    }

    console.log('✅ Tüm şifreler başarıyla hashlendi ve veritabanı güvenli hale getirildi!');
  } catch (err) {
    console.error('❌ Hata:', err);
  } finally {
    await connection.end();
  }
}

secureDatabase();
