require('dotenv').config();
const db = require('../config/db');

async function main() {
  try {
    const result = await db.query(
      'SELECT 1 FROM information_schema.columns WHERE table_name = $1 AND column_name = $2',
      ['users', 'avatar_url']
    );

    if (result.rowCount === 0) {
      await db.query('ALTER TABLE users ADD COLUMN avatar_url TEXT');
      console.log('avatar_url column added');
      return;
    }

    console.log('avatar_url column already exists');
  } finally {
    await db.pool.end();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
