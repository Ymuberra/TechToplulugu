const pool = require('./model/database');

async function createVisitorTable() {
  const connection = await pool.getConnection();
  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS visitor_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        ip_address VARCHAR(45) NOT NULL,
        visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Ziyaretçi takip tablosu (visitor_logs) hazır.');
  } catch (error) {
    console.error('Tablo oluşturma hatası:', error);
  } finally {
    connection.release();
    process.exit();
  }
}

createVisitorTable();
