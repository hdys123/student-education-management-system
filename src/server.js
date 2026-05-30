require('dotenv').config();
const app = require('./app');
const db = require('./config/db');

const port = Number(process.env.PORT || 3000);

app.listen(port, async () => {
  console.log(`Server listening on http://localhost:${port}`);
  const dbStatus = await db.checkConnection();
  if (dbStatus.ok) {
    console.log('Database connection check passed.');
  } else {
    console.warn(`Database connection check failed: ${dbStatus.message}`);
  }
});
