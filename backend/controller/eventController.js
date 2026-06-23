const pool = require('../model/db');
const crypto = require('crypto');

const slugify = (text) => {
  const trMap = {
    'ç': 'c', 'Ç': 'C', 'ğ': 'g', 'Ğ': 'G', 'ş': 's', 'Ş': 'S', 'ü': 'u', 'Ü': 'U', 'ı': 'i', 'İ': 'I', 'ö': 'o', 'Ö': 'O'
  };
  for (let key in trMap) {
    text = text.replace(new RegExp(key, 'g'), trMap[key]);
  }
  return text.toString().toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

const getUniqueSlug = async (connection, title, table = 'events', id = null) => {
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

// Tüm etkinlikleri getir
exports.getAllEvents = async (req, res) => {
  try {
    const connection = await pool.getConnection();

    // Otomatik Güncelleme: Tarihi bugünden küçük olan ve hala 'gelecek' olarak görünen etkinlikleri geçmişe at
    await connection.query(
      'UPDATE events SET is_past = 1 WHERE date < CURDATE() AND is_past = 0'
    );

    // Etkinlikleri ve gerçek kayıt sayılarını getir
    const query = `
      SELECT e.*, COUNT(r.id) as real_attendees 
      FROM events e 
      LEFT JOIN event_registrations r ON e.id = r.event_id 
      GROUP BY e.id 
      ORDER BY e.date DESC
    `;
    const [rows] = await connection.query(query);
    connection.release();

    // attendees alanını gerçek sayı ile güncelle (isteğe bağlı)
    const processedRows = rows.map(row => ({
      ...row,
      attendees: row.real_attendees // Statik değeri gerçek değerle eziyoruz
    }));

    res.json(processedRows);
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Veritabanı hatası' });
  }
};

// Tek etkinlik detayı
exports.getEventBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM events WHERE slug = ?', [slug]);
    connection.release();

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Etkinlik bulunamadı' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Veritabanı hatası' });
  }
};

// Etkinliğe kayıt ol
exports.registerEvent = async (req, res) => {
  try {
    const { event_id, event_title, name, surname, email, phone, school, department } = req.body;

    // Validasyon
    if (!event_id || !name || !surname || !email || !phone) {
      return res.status(400).json({ error: 'Gerekli alanlar eksik!' });
    }

    const connection = await pool.getConnection();
    await connection.query(
      'INSERT INTO event_registrations (event_id, event_title, name, surname, email, phone, school, department) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [event_id, event_title || 'İsimsiz Etkinlik', name, surname, email, phone, school, department]
    );
    connection.release();

    res.json({ success: true, message: 'Kayıt başarılı! ✅' });
  } catch (error) {
    console.error('Hata:', error);

    // Unique constraint hatası
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Bu email ile zaten kayıtlı bir hesap var!' });
    }

    res.status(500).json({ error: 'Kayıt işlemi başarısız' });
  }
};

// Yeni etkinlik ekle
exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, time, location, registration_link } = req.body;
    if (!title) return res.status(400).json({ error: 'Başlık zorunludur' });

    let image = req.body.image || '';
    if (req.file) {
      image = `/uploads/gallery/${req.file.filename}`;
    }

    const connection = await pool.getConnection();
    const slug = await getUniqueSlug(connection, title);

    // Geçmiş/Gelecek kontrolünü otomatik yap
    const today = new Date().toISOString().split('T')[0];
    const finalIsPast = date < today ? 1 : 0;

    const id = crypto.randomUUID();
    await connection.query(
      'INSERT INTO events (id, title, slug, description, date, time, location, image, is_past, attendees, registration_link) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, title, slug, description || '', date || today, time || '00:00', location || '', image, finalIsPast, 0, registration_link || '']
    );
    connection.release();
    res.json({ success: true, message: 'Etkinlik oluşturuldu!', id: id });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Etkinlik eklenemedi' });
  }
};

// Etkinlik düzenle
exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, time, location, is_past, registration_link } = req.body;

    let image = req.body.image;
    if (req.file) {
      image = `http://${req.headers.host}/uploads/gallery/${req.file.filename}`;
    }

    const connection = await pool.getConnection();

    // Eksik alanları varsayılan değerlerle doldur (NOT NULL hatasını önlemek için)
    const finalTitle = title || "İsimsiz Etkinlik";
    const finalDesc = description || "";
    const finalDate = date || new Date().toISOString().split('T')[0];
    const finalTime = time || "00:00";
    const finalLocation = location || "Belirtilmedi";

    // Geçmiş/Gelecek kontrolünü otomatik yap
    const today = new Date().toISOString().split('T')[0];
    const finalIsPast = finalDate < today ? 1 : 0;

    const finalRegLink = registration_link || "";
    const finalSlug = await getUniqueSlug(connection, finalTitle, 'events', id);

    let query = 'UPDATE events SET title=?, slug=?, description=?, date=?, time=?, location=?, is_past=?, registration_link=?';
    let params = [finalTitle, finalSlug, finalDesc, finalDate, finalTime, finalLocation, finalIsPast, finalRegLink];

    if (image) {
      query += ', image=?';
      params.push(image);
    }

    query += ' WHERE id=?';
    params.push(id);

    const [result] = await connection.query(query, params);
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Güncellenecek etkinlik bulunamadı' });
    }

    res.json({ success: true, message: 'Etkinlik güncellendi!' });
  } catch (error) {
    console.error('Etkinlik Güncelleme Hatası:', error);
    res.status(500).json({ error: error.message || 'Etkinlik güncellenemedi' });
  }
};

// Etkinlik sil
exports.deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM event_registrations WHERE event_id=?', [id]); // Child kayıtları sil
    await connection.query('DELETE FROM events WHERE id=?', [id]);
    connection.release();
    res.json({ success: true, message: 'Etkinlik silindi!' });
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Etkinlik silinemedi' });
  }
};

// Tüm etkinlik kayıtlarını getir (Admin için)
exports.getEventRegistrations = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM event_registrations ORDER BY created_at DESC');
    connection.release();
    res.json(rows);
  } catch (error) {
    console.error('Hata:', error);
    res.status(500).json({ error: 'Kayıtlar alınamadı' });
  }
};
