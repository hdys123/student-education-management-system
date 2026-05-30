const { Pool } = require('opengauss.js');

const isMockMode = process.env.MOCK_DB === 'true';

const config = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'student_education_db',
  user: process.env.DB_USER || 'opengauss',
  password: process.env.DB_PASSWORD || '',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
  databaseType: 'openGauss',
};

const pool = new Pool(config);

pool.on('error', (error) => {
  console.error('Unexpected database pool error:', error.message);
});

async function checkConnection() {
  if (isMockMode) {
    return {
      ok: true,
      mock: true,
      message: 'Mock data mode enabled. No real database connection is required.',
    };
  }

  try {
    await pool.query('SELECT 1');
    return { ok: true };
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

module.exports = {
  pool,
  config,
  isMockMode,
  query: (text, params) => pool.query(text, params),
  checkConnection,
};
