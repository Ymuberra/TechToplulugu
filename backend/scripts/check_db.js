const mysql = require('mysql2/promise');
async function run() {
  const conn = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Root123.',
    database: 'tech_toplulugu'
  });
  const [cols] = await conn.query('DESCRIBE events');
  console.log('--- EVENTS TABLOSU ---');
  console.table(cols);
  await conn.end();
}
run();
