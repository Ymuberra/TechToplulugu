const mysql = require('mysql2/promise');
async function run() {
  const conn = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Root123.',
    database: 'tech_toplulugu'
  });
  await conn.query('DELETE FROM admin_users WHERE id = 1');
  await conn.end();
  console.log('✅ Gereksiz ilk kullanıcı silindi!');
}
run();
