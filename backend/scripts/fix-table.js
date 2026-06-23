const pool = require('./model/database');

async function fixTable() {
  try {
    const connection = await pool.getConnection();
    
    // event_registrations tablosuna created_at sütununu ekleyelim
    await connection.query(
      "ALTER TABLE event_registrations ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
    );

    console.log('✅ event_registrations tablosuna created_at sütunu başarıyla eklendi!');
    connection.release();
    process.exit(0);
  } catch (error) {
    // Eğer sütun zaten varsa hata vermesin
    if (error.code === 'ER_DUP_COLUMN_NAME') {
        console.log('ℹ️ Sütun zaten mevcut.');
        process.exit(0);
    }
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
}

fixTable();
