const pool = require('./model/database');
const crypto = require('crypto');

async function seedData() {
  try {
    const connection = await pool.getConnection();
    
    // 1. Başarıları (Achievements) Ekle
    const achievements = [
      { year: "2018", title: "Kuruluş", description: "5 kurucu üyeyle teknoloji topluluğu olarak yolculuğumuza başladık." },
      { year: "2019", title: "İlk Hackathon", description: "İlk hackathon etkinliğimizi düzenledik, 15 takım yarıştı." },
      { year: "2020", title: "Online Dönüşüm", description: "Pandemi sürecinde online etkinliklerle büyümeye devam ettik." },
      { year: "2021", title: "100 Üye", description: "Topluluk 100 aktif üyeye ulaştı, 3 farklı çalışma grubu kuruldu." },
      { year: "2023", title: "Ulusal Ödül", description: "Ulusal Yazılım Yarışması'nda birincilik ödülünü kazandık." },
      { year: "2025", title: "300+ Üye", description: "Üniversitenin en aktif teknoloji topluluğu haline geldik." }
    ];

    for (const ach of achievements) {
      await connection.query(
        'INSERT INTO achievements (id, year, title, description) VALUES (?, ?, ?, ?)',
        [crypto.randomUUID(), ach.year, ach.title, ach.description]
      );
    }

    // 2. Yönetim Kurulunu (Board) Ekle
    const board = [
      { name: "Berkay Ahlatcık", role: "Başkan", image: "/Baskan.jpeg" },
      { name: "Ayşe Demir", role: "Başkan Yardımcısı", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
      { name: "Mehmet Kaya", role: "Genel Sekreter", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" }
    ];

    for (const member of board) {
      await connection.query(
        'INSERT INTO board_members (id, name, role, image, linkedin, twitter) VALUES (?, ?, ?, ?, ?, ?)',
        [crypto.randomUUID(), member.name, member.role, member.image, '#', '#']
      );
    }

    console.log('✅ Veritabanı başarıyla dolduruldu!');
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
}

seedData();
