const pool = require('./model/database');

async function fixSlugs() {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query('SELECT id, title FROM announcements WHERE slug IS NULL OR slug = ""');
    console.log(`${rows.length} adet slug eksik haber bulundu.`);
    
    for (const row of rows) {
      const slug = row.title.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      
      await connection.query('UPDATE announcements SET slug = ? WHERE id = ?', [slug, row.id]);
      console.log(`Güncellendi: ${row.title} -> ${slug}`);
    }
    console.log('Tüm sluglar başarıyla düzeltildi.');
  } catch (error) {
    console.error('Hata:', error);
  } finally {
    connection.release();
    process.exit();
  }
}

fixSlugs();
