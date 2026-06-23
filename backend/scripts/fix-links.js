const pool = require('./model/database');

async function fixLinks() {
  try {
    const connection = await pool.getConnection();
    
    // Etkinliklerdeki linkleri güncelle
    await connection.query(
      "UPDATE events SET image = REPLACE(image, 'localhost:5000', 'localhost:5001')"
    );
    
    // Galerideki linkleri güncelle
    await connection.query(
      "UPDATE gallery_items SET image_url = REPLACE(image_url, 'localhost:5000', 'localhost:5001')"
    );
    
    // Duyurulardaki linkleri güncelle
    await connection.query(
      "UPDATE announcements SET image = REPLACE(image, 'localhost:5000', 'localhost:5001')"
    );

    console.log('✅ Tüm görsel linkleri 5001 portuna güncellendi!');
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
}

fixLinks();
