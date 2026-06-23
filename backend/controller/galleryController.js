const pool = require('../model/db');
const crypto = require('crypto');

// Tüm galeriyi getir
exports.getAllImages = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM gallery_items ORDER BY event_date DESC, id DESC');
    connection.release();
    res.json(rows);
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Galeri yüklenemedi' });
  }
};

// Yeni resim ekle
exports.addImage = async (req, res) => {
  let connection;
  try {
    console.log('Gelen Dosyalar:', req.files);
    const { alt_text, category, event_title, event_date } = req.body;
    connection = await pool.getConnection();

    // Çoklu dosya yükleme desteği
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const id = crypto.randomUUID();
        const image_url = `/uploads/gallery/${file.filename}`;
        await connection.query(
          'INSERT INTO gallery_items (id, image_url, alt_text, category, event_title, event_date) VALUES (?, ?, ?, ?, ?, ?)',
          [
            id,
            image_url,
            alt_text || file.originalname,
            category || 'Genel',
            event_title || category || '',
            event_date || null
          ]
        );
      }
    } else {
      if (connection) connection.release();
      return res.status(400).json({ error: 'Resim dosyası seçilmesi zorunludur' });
    }

    if (connection) connection.release();
    res.json({ success: true, message: 'Resimler başarıyla eklendi!' });
  } catch (error) {
    console.error('GALERI YUKLEME HATASI:', error);
    if (connection) connection.release();
    res.status(500).json({ error: 'Sunucu hatası: ' + error.message });
  }
};

// Resim sil
exports.deleteImage = async (req, res) => {
  let connection;
  try {
    const { id } = req.params;
    connection = await pool.getConnection();
    await connection.query('DELETE FROM gallery_items WHERE id = ?', [id]);
    connection.release();
    res.json({ success: true, message: 'Resim silindi!' });
  } catch (error) {
    console.error('Hata:', error);
    if (connection) connection.release();
    res.status(500).json({ error: 'Resim silinemedi' });
  }
};
