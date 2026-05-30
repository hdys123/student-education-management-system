const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const userRoutes = require('./routes/userRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const studentRoutes = require('./routes/studentRoutes');
const courseRoutes = require('./routes/courseRoutes');
const assignmentRoutes = require('./routes/assignmentRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');
const reportRoutes = require('./routes/reportRoutes');
const lookupRoutes = require('./routes/lookupRoutes');
const { errorHandler } = require('./middleware/errorHandler');
const db = require('./config/db');
const mockRouter = require('./mock/mockRouter');
const mockStore = require('./mock/mockStore');

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (req, res) => {
  res.json({ message: 'Student Education Management API is running.' });
});

app.get('/api/health/db', async (req, res) => {
  const status = await db.checkConnection();
  if (!status.ok) {
    return res.status(503).json({
      ok: false,
      message: 'Database connection failed.',
      detail: status.message,
    });
  }

  return res.json({
    ok: true,
    mode: status.mock ? 'mock' : 'database',
    message: 'Database connection is available.',
    detail: status.message || null,
  });
});

app.get('/api/public/departments', async (req, res, next) => {
  try {
    if (db.isMockMode) {
      return res.json(
        mockStore.state.departments
          .slice()
          .sort((a, b) => a.department_id - b.department_id)
          .map(({ department_id, department_code, department_name }) => ({
            department_id,
            department_code,
            department_name,
          }))
      );
    }

    const result = await db.query(
      'SELECT department_id, department_code, department_name FROM departments ORDER BY department_id'
    );
    return res.json(result.rows);
  } catch (error) {
    return next(error);
  }
});

if (db.isMockMode) {
  app.use('/api', mockRouter);
} else {
  app.use('/api/auth', authRoutes);
  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/departments', departmentRoutes);
  app.use('/api/teachers', teacherRoutes);
  app.use('/api/students', studentRoutes);
  app.use('/api/courses', courseRoutes);
  app.use('/api/assignments', assignmentRoutes);
  app.use('/api/enrollments', enrollmentRoutes);
  app.use('/api/reports', reportRoutes);
  app.use('/api/lookups', lookupRoutes);
}

const frontendPath = path.resolve(__dirname, '../../frontend');
app.use(express.static(frontendPath));
app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next();
  }
  return res.sendFile(path.join(frontendPath, 'index.html'));
});

app.use(errorHandler);

module.exports = app;
