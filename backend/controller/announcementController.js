const pool = require('../model/db');
const crypto = require('crypto');

const slugify = (text) => {
  const trMap = {
    'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
    'Ç': 'C', 'Ğ': 'G', 'İ': 'I', 'Ö': 'O', 'Ş': 'S', 'Ü': 'U'
  };
  let result = text.toString();
  for (let key in trMap) {
    result = result.replace(new RegExp(key, 'g'), trMap[key]);
  }
  return result
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

const getUniqueSlug = async (connection, title, table = 'announcements', id = null) => {
  let slug = slugify(title);
  let finalSlug = slug;
  let counter = 1;
  let exists = true;

  while (exists) {
    let query = `SELECT id FROM ${table} WHERE slug = ?`;
    let params = [finalSlug];
    if (id) {
      query += ` AND id != ?`;
      params.push(id);
    }
    const [rows] = await connection.query(query, params);
    if (rows.length === 0) {
      exists = false;
    } else {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }
  }
  return finalSlug;
};

// Tüm duyuruları getir
exports.getAllAnnouncements = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM announcements ORDER BY created_at DESC');
    connection.release();
    res.json(rows);
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Veritabanı hatası' });
  }
};

// Duyuru detayı
exports.getAnnouncementBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM announcements WHERE slug = ?', [slug]);
    connection.release();

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Duyuru bulunamadı' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Veritabanı hatası' });
  }
};

// Yeni duyuru ekle
exports.createAnnouncement = async (req, res) => {
  try {
    const { title, summary, category, content } = req.body;
    if (!title) return res.status(400).json({ error: 'Başlık zorunludur' });

    const id = crypto.randomUUID();
    const connection = await pool.getConnection();

    // BENZERSİZ SLUG ÜRETİMİ
    const slug = await getUniqueSlug(connection, title);

    const [result] = await connection.query(
      'INSERT INTO announcements (id, title, slug, summary, content, category, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, title, slug, summary || '', content || '', category || 'Genel', '']
    );
    connection.release();
    res.json({ success: true, message: 'Duyuru oluşturuldu!', id: id, slug: slug });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Duyuru eklenemedi' });
  }
};

// Duyuru düzenle
exports.updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, summary, category, content } = req.body;

    const connection = await pool.getConnection();

    // BENZERSİZ SLUG ÜRETİMİ (Mevcut ID'yi hariç tutarak)
    const slug = await getUniqueSlug(connection, title, 'announcements', id);

    await connection.query(
      'UPDATE announcements SET title=?, slug=?, summary=?, content=?, category=? WHERE id=?',
      [title, slug, summary || '', content || '', category || 'Genel', id]
    );
    connection.release();
    res.json({ success: true, message: 'Duyuru güncellendi!', slug: slug });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Duyuru güncellenemedi' });
  }
};

// Duyuru sil
exports.deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM announcements WHERE id=?', [id]);
    connection.release();
    res.json({ success: true, message: 'Duyuru silindi!' });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Duyuru silinemedi' });
  }
};
