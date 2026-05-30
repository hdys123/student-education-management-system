const express = require('express');
const db = require('../config/db');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { sha256 } = require('../utils/hash');

const router = express.Router();

function normalizeDepartmentId(value) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  const departmentId = Number(value);
  return Number.isInteger(departmentId) ? departmentId : NaN;
}

async function validateUserDepartment(departmentId, role) {
  if (role !== 'academic_admin') {
    return null;
  }

  if (!Number.isInteger(departmentId)) {
    return 'Academic administrator department is required.';
  }

  const result = await db.query('SELECT 1 FROM departments WHERE department_id = $1', [departmentId]);
  return result.rowCount === 0 ? 'Department does not exist.' : null;
}

router.get('/', authenticateToken, authorizeRoles('system_admin'), async (req, res, next) => {
  try {
    const { keyword = '', role = '' } = req.query;
    const normalizedKeyword = keyword.trim() || null;
    const normalizedRole = role.trim() || null;
    const result = await db.query(
      `SELECT u.user_id, u.username, u.full_name, u.role, u.department_id, d.department_name, u.phone, u.email, u.status, u.created_at
       FROM users u
       LEFT JOIN departments d ON d.department_id = u.department_id
       WHERE ($1::text IS NULL OR u.username ILIKE '%' || $1::text || '%' OR u.full_name ILIKE '%' || $1::text || '%')
         AND ($2::text IS NULL OR u.role = $2::text)
       ORDER BY u.user_id`,
      [normalizedKeyword, normalizedRole]
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, authorizeRoles('system_admin'), async (req, res, next) => {
  try {
    const { username, password, fullName, role, departmentId, phone, email, status } = req.body;
    const normalizedDepartmentId = role === 'academic_admin' ? normalizeDepartmentId(departmentId) : null;
    const departmentError = await validateUserDepartment(normalizedDepartmentId, role);
    if (departmentError) {
      return res.status(400).json({ message: departmentError });
    }

    const insertResult = await db.query(
      `INSERT INTO users (username, password_hash, full_name, role, department_id, phone, email, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING user_id`,
      [username, sha256(password), fullName, role, normalizedDepartmentId, phone || null, email || null, status || 'active']
    );
    const result = await db.query(
      `SELECT u.user_id, u.username, u.full_name, u.role, u.department_id, d.department_name, u.phone, u.email, u.status, u.created_at
       FROM users u
       LEFT JOIN departments d ON d.department_id = u.department_id
       WHERE u.user_id = $1`,
      [insertResult.rows[0].user_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, authorizeRoles('system_admin'), async (req, res, next) => {
  try {
    const { username, password, fullName, role, departmentId, phone, email, status } = req.body;
    const normalizedDepartmentId = role === 'academic_admin' ? normalizeDepartmentId(departmentId) : null;
    const departmentError = await validateUserDepartment(normalizedDepartmentId, role);
    if (departmentError) {
      return res.status(400).json({ message: departmentError });
    }

    const updateResult = password
      ? await db.query(
          `UPDATE users
           SET username = $1,
               full_name = $2,
               role = $3,
               department_id = $4,
               phone = $5,
               email = $6,
               status = $7,
               password_hash = $8
           WHERE user_id = $9
           RETURNING user_id`,
          [username, fullName, role, normalizedDepartmentId, phone || null, email || null, status || 'active', sha256(password), req.params.id]
        )
      : await db.query(
          `UPDATE users
           SET username = $1,
               full_name = $2,
               role = $3,
               department_id = $4,
               phone = $5,
               email = $6,
               status = $7
           WHERE user_id = $8
           RETURNING user_id`,
          [username, fullName, role, normalizedDepartmentId, phone || null, email || null, status || 'active', req.params.id]
        );
    if (updateResult.rowCount === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }
    const result = await db.query(
      `SELECT u.user_id, u.username, u.full_name, u.role, u.department_id, d.department_name, u.phone, u.email, u.status, u.created_at
       FROM users u
       LEFT JOIN departments d ON d.department_id = u.department_id
       WHERE u.user_id = $1`,
      [req.params.id]
    );
    return res.json(result.rows[0]);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', authenticateToken, authorizeRoles('system_admin'), async (req, res, next) => {
  try {
    const result = await db.query('DELETE FROM users WHERE user_id = $1 RETURNING user_id', [req.params.id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.json({ message: 'User deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
