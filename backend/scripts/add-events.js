const pool = require('./model/database');
const crypto = require('crypto');

async function addEvents() {
  try {
    const connection = await pool.getConnection();
    
    // Gelecek Etkinlik
    const futureId = crypto.randomUUID();
    await connection.query(
      'INSERT INTO events (id, title, slug, description, date, time, location, image, is_past, attendees) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        futureId, 
        'Yapay Zeka ve Gelecek Workshop', 
        'yapay-zeka-ve-gelecek', 
        'Yapay zekanın gelecekteki rolü ve modern araçların kullanımı üzerine kapsamlı bir workshop.', 
        '2026-06-15', 
        '14:00', 
        'Konferans Salonu A', 
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e', 
        0, 
        120
      ]
    );

    // Geçmiş Etkinlik
    const pastId = crypto.randomUUID();
    await connection.query(
      'INSERT INTO events (id, title, slug, description, date, time, location, image, is_past, attendees) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        pastId, 
        'Bahar Dönemi Hackathonu 2026', 
        'bahar-donemi-hackathonu-2026', 
        '48 saat süren, yaratıcı projelerin yarıştığı heyecan dolu bir maraton.', 
        '2026-04-10', 
        '09:00', 
        'Teknopark Zemin Kat', 
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d', 
        1, 
        250
      ]
    );

    console.log('✅ Örnek etkinlikler başarıyla eklendi!');
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
}

addEvents();
