const pool = require('./model/database');
const crypto = require('crypto');

async function addNews() {
  try {
    const connection = await pool.getConnection();
    
    const news = [
      {
        title: 'Topluluğumuz 2026 Bahar Dönemine Merhaba Dedi!',
        summary: 'Yeni dönem strateji toplantımızı gerçekleştirdik. Bu dönem bizi bekleyen harika projeler var.',
        category: 'Haber',
        slug: 'bahar-donemi-merhaba'
      },
      {
        title: 'Yazılım Dünyasında Yeni Trendler',
        summary: 'Yapay zeka ve siber güvenlik alanındaki son gelişmeleri incelediğimiz blog yazımız yayında.',
        category: 'Eğitim',
        slug: 'yazilim-trendleri-2026'
      },
      {
        title: 'Üye Başvuruları Hakkında Bilgilendirme',
        summary: 'Topluluğumuza gösterdiğiniz yoğun ilgi için teşekkürler. Başvurular titizlikle inceleniyor.',
        category: 'Duyuru',
        slug: 'uye-basvurulari-bilgi'
      }
    ];

    for (const item of news) {
      const id = crypto.randomUUID();
      await connection.query(
        'INSERT INTO announcements (id, title, slug, summary, content, category) VALUES (?, ?, ?, ?, ?, ?)',
        [
          id, 
          item.title, 
          item.slug, 
          item.summary, 
          item.summary + ' Detaylı içerik yakında eklenecektir...', 
          item.category
        ]
      );
    }

    console.log('✅ Bilgilendirici haberler başarıyla eklendi!');
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
}

addNews();
