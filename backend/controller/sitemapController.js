const pool = require('../model/db');

exports.getSitemap = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [events] = await connection.query('SELECT slug FROM events');
    const [announcements] = await connection.query('SELECT slug FROM announcements');
    connection.release();

    const baseUrl = `http://${req.headers.host}`;
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    
    // Statik sayfalar
    const staticPages = ['', '/galeri', '/hakkimizda', '/admin/giris'];
    staticPages.forEach(page => {
      xml += `  <url><loc>${baseUrl}${page}</loc><changefreq>weekly</changefreq></url>\n`;
    });

    // Dinamik etkinlikler
    events.forEach(evt => {
      xml += `  <url><loc>${baseUrl}/etkinlikler/${evt.slug}</loc></url>\n`;
    });

    // Dinamik haberler
    announcements.forEach(ann => {
      xml += `  <url><loc>${baseUrl}/haberler/${ann.slug}</loc></url>\n`;
    });

    xml += `</urlset>`;
    
    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    console.error('Sitemap Hatası:', err);
    res.status(500).end();
  }
};
