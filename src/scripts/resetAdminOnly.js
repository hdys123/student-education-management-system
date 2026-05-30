require('dotenv').config();
const db = require('../config/db');

const adminPasswordHash = 'e86f78a8a3caf0b60d8e74e5942aa6d86dc150cd3c03338aef25b7d2d7e3acc7';

async function main() {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(
      `UPDATE users
       SET password_hash = $1,
           full_name = 'System Administrator',
           role = 'system_admin',
           department_id = NULL,
           phone = '13800000001',
           email = 'admin@campus.local',
           status = 'active'
       WHERE username = 'admin'`,
      [adminPasswordHash]
    );
    await client.query(
      `INSERT INTO users (username, password_hash, full_name, role, department_id, phone, email, status)
       SELECT 'admin', $1, 'System Administrator', 'system_admin', NULL, '13800000001', 'admin@campus.local', 'active'
       WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'admin')`,
      [adminPasswordHash]
    );
    const deleted = await client.query(`DELETE FROM users WHERE username <> 'admin'`);
    await client.query('COMMIT');
    console.log(`Deleted ${deleted.rowCount} non-admin account(s).`);
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
    await db.pool.end();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
