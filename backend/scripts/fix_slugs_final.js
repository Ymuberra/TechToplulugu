const mysql = require('mysql2/promise');

const trMap = {
  'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
  'Ç': 'C', 'Ğ': 'G', 'İ': 'I', 'Ö': 'O', 'Ş': 'S', 'Ü': 'U'
};

function slugify(text) {
  if (!text) return "";
  let result = text.toString();
  for (let key in trMap) {
    result = result.replace(new RegExp(key, 'g'), trMap[key]);
  }
  return result
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

async function getUniqueSlug(conn, title, table, id) {
  let slug = slugify(title);
  let finalSlug = slug;
  let counter = 1;
  let exists = true;

  while (exists) {
    const [rows] = await conn.query(`SELECT id FROM ${table} WHERE slug = ? AND id != ?`, [finalSlug, id]);
    if (rows.length === 0) {
      exists = false;
    } else {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }
  }
  return finalSlug;
}

async function fixSlugs() {
  const conn = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Root123.',
    database: 'tech_toplulugu'
  });

  console.log('--- LINKLER AKILLI OLARAK DUZELTILIYOR ---');

  // 1. Duyuruları Düzenle
  const [announcements] = await conn.query('SELECT id, title FROM announcements');
  for (const ann of announcements) {
    const newSlug = await getUniqueSlug(conn, ann.title, 'announcements', ann.id);
    await conn.query('UPDATE announcements SET slug = ? WHERE id = ?', [newSlug, ann.id]);
    console.log(`Duyuru: ${ann.title} -> ${newSlug}`);
  }

  // 2. Etkinlikleri Düzenle
  const [events] = await conn.query('SELECT id, title FROM events');
  for (const evt of events) {
    const newSlug = await getUniqueSlug(conn, evt.title, 'events', evt.id);
    await conn.query('UPDATE events SET slug = ? WHERE id = ?', [newSlug, evt.id]);
    console.log(`Etkinlik: ${evt.title} -> ${newSlug}`);
  }

  console.log('--- ISLEM BASARIYLA TAMAMLANDI! ---');
  await conn.end();
}

fixSlugs().catch(console.error);
