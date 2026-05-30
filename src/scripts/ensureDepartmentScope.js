require('dotenv').config();
const db = require('../config/db');

async function main() {
  try {
    const result = await db.query(
      'SELECT 1 FROM information_schema.columns WHERE table_name = $1 AND column_name = $2',
      ['users', 'department_id']
    );

    if (result.rowCount === 0) {
      await db.query('ALTER TABLE users ADD COLUMN department_id INTEGER REFERENCES departments(department_id)');
      console.log('users.department_id column added');
    } else {
      console.log('users.department_id column already exists');
    }

    await db.query(
      `UPDATE users
       SET department_id = (SELECT department_id FROM departments WHERE department_code = 'CS')
       WHERE role = 'academic_admin'
         AND department_id IS NULL
         AND EXISTS (SELECT 1 FROM departments WHERE department_code = 'CS')`
    );
    console.log('Academic administrators without a department were assigned to CS when available.');
  } finally {
    await db.pool.end();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
