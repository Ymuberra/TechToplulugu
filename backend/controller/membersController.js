const pool = require('../model/db');
const crypto = require('crypto');

const hashPassword = (password) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

// Toplam üye sayısını getir (Herkesin görebileceği güvenli rota)
exports.getMembersCount = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM members');
    connection.release();
    res.json({ count: 300 + rows[0].count });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Veritabanı hatası' });
  }
};

// Tüm üyeleri/başvuruları getir
exports.getAllMembers = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM members ORDER BY created_at DESC');
    connection.release();
    res.json(rows);
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Veritabanı hatası' });
  }
};

// Yeni üye başvurusu eklentisi
exports.applyMembership = async (req, res) => {
  try {
    const { name, surname, email, phone, department, message } = req.body;

    // Basit Validasyon
    if (!name || !surname || !email || !phone) {
      return res.status(400).json({ error: 'Ad, soyad, e-posta ve telefon zorunludur' });
    }

    const id = crypto.randomUUID();
    const connection = await pool.getConnection();

    await connection.query(
      'INSERT INTO members (id, name, surname, email, phone, department, message) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        name,
        surname,
        email,
        phone,
        department || '',
        message || ''
      ]
    );

    connection.release();
    res.json({ success: true, message: 'Başvurunuz başarıyla alındı! ✅', id: id });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Başvuru alınamadı' });
  }
};

// Üye rolünü güncelle (Admin için)
exports.updateMemberRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Geçersiz rol' });
    }

    const connection = await pool.getConnection();
    await connection.query('UPDATE members SET role = ? WHERE id = ?', [role, id]);
    connection.release();
    res.json({ success: true, message: 'Üye rolü güncellendi!' });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Rol güncelleme işlemi başarısız' });
  }
};

// Üye/Başvuru silme (Admin için)
exports.deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM members WHERE id = ?', [id]);
    connection.release();
    res.json({ success: true, message: 'Üye/Başvuru silindi!' });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Silme işlemi başarısız' });
  }
};

// Üye şifresini güncelle (Admin için)
exports.updateMemberPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { password } = req.body;

    if (!password || password.length < 4) {
      return res.status(400).json({ error: 'Şifre en az 4 karakter olmalıdır' });
    }

    const hashed = hashPassword(password);
    const connection = await pool.getConnection();
    await connection.query('UPDATE members SET password = ? WHERE id = ?', [hashed, id]);
    connection.release();
    res.json({ success: true, message: 'Şifre başarıyla belirlendi!' });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Şifre belirlenemedi' });
  }
};
