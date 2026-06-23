const pool = require('./model/database');

async function setupTables() {
  try {
    const connection = await pool.getConnection();
    
    // Başarılar (Achievements/Timeline) Tablosu
    await connection.query(`
      CREATE TABLE IF NOT EXISTS achievements (
        id VARCHAR(36) PRIMARY KEY,
        year VARCHAR(10) NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Yönetim Kurulu (Board Members) Tablosu
    await connection.query(`
      CREATE TABLE IF NOT EXISTS board_members (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(255) NOT NULL,
        image VARCHAR(500),
        linkedin VARCHAR(255),
        twitter VARCHAR(255),
        order_index INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ Başarılar ve Yönetim Kurulu tabloları hazır!');
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
}

setupTables();
