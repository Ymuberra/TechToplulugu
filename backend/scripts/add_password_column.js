const mysql = require('mysql2/promise');
require('dotenv').config();

async function addColumn() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Root123.',
    database: 'tech_toplulugu'
  });

  try {
    console.log('Sütun ekleniyor...');
    await connection.query('ALTER TABLE members ADD COLUMN password VARCHAR(255) DEFAULT NULL');
    console.log('✅ members tablosuna "password" sütunu başarıyla eklendi!');
  } catch (err) {
    if (err.code === 'ER_DUP_COLUMN_NAME') {
      console.log('ℹ️ Sütun zaten mevcut.');
    } else {
      console.error('❌ Hata:', err);
    }
  } finally {
    await connection.end();
  }
}

addColumn();
