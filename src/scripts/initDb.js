require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('../config/db');

async function runSqlFile(client, filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  await client.query(sql);
}

async function main() {
  let client;
  try {
    client = await db.pool.connect();
    const schemaPath = path.resolve(__dirname, '../../sql/schema.sql');
    const seedPath = path.resolve(__dirname, '../../sql/seed.sql');

    console.log(`Initializing database ${db.config.database} on ${db.config.host}:${db.config.port} ...`);
    await client.query('BEGIN');
    await runSqlFile(client, schemaPath);
    await runSqlFile(client, seedPath);
    await client.query('COMMIT');
    console.log('Database schema and seed data initialized successfully.');
  } catch (error) {
    if (client) {
      await client.query('ROLLBACK').catch(() => {});
    }
    console.error('Database initialization failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (client) {
      client.release();
    }
    await db.pool.end();
  }
}

main();
