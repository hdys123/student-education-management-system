const express = require('express');
const db = require('../config/db');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { sha256 } = require('../utils/hash');
const { requireAcademicDepartment, canUseDepartment } = require('../utils/departmentScope');

const router = express.Router();

function normalizeText(value) {
  return String(value || '').trim();
}

function normalizeOptionalText(value) {
  const normalized = normalizeText(value);
  return normalized || null;
}

function normalizeDepartmentId(value) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  const departmentId = Number(value);
  return Number.isInteger(departmentId) ? departmentId : NaN;
}

async function validateDepartment(client, departmentId) {
  if (departmentId === null) {
    return null;
  }

  if (!Number.isInteger(departmentId)) {
    return 'Department is invalid.';
  }

  const departmentResult = await client.query('SELECT 1 FROM departments WHERE department_id = $1', [departmentId]);
  return departmentResult.rowCount === 0 ? 'Department does not exist.' : null;
}

router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const { keyword = '', departmentId = '' } = req.query;
    const params = [];
    let paramIndex = 1;
    let query = `
      SELECT
        t.teacher_id,
        t.teacher_no,
        t.department_id,
        d.department_name,
        t.title,
        t.hire_date,
        t.expertise,
        u.user_id,
        u.username,
        u.full_name,
        u.phone,
        u.email,
        u.status
      FROM teachers t
      JOIN users u ON u.user_id = t.user_id
      LEFT JOIN departments d ON d.department_id = t.department_id
      WHERE 1 = 1
    `;

    const keywordValue = keyword.trim();
    if (keywordValue) {
      params.push(keywordValue);
      query += ` AND (t.teacher_no ILIKE '%' || $${paramIndex} || '%' OR u.full_name ILIKE '%' || $${paramIndex} || '%')`;
      paramIndex += 1;
    }

    if (departmentId) {
      params.push(Number(departmentId));
      query += ` AND t.department_id = $${paramIndex}`;
      paramIndex += 1;
    }

    if (req.user.role === 'academic_admin') {
      const scopedDepartmentId = requireAcademicDepartment(req, res);
      if (scopedDepartmentId === null) {
        return;
      }
      params.push(scopedDepartmentId);
      query += ` AND t.department_id = $${paramIndex}`;
      paramIndex += 1;
    } else if (req.user.role === 'teacher') {
      params.push(req.user.userId);
      query += ` AND u.user_id = $${paramIndex}`;
      paramIndex += 1;
    }

    query += ' ORDER BY t.teacher_id';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/batch', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), async (req, res, next) => {
  const records = Array.isArray(req.body?.records) ? req.body.records : [];

  if (records.length === 0) {
    return res.status(400).json({ message: 'Batch records are required.' });
  }

  if (records.length > 500) {
    return res.status(400).json({ message: 'A batch can contain at most 500 records.' });
  }

  const client = await db.pool.connect();
  const summary = { total: records.length, success: 0, failed: 0 };
  const results = [];

  try {
    for (let index = 0; index < records.length; index += 1) {
      const record = records[index] || {};
      const rowNumber = index + 1;
      const teacherNo = normalizeText(record.teacherNo);
      const fallbackUsername = teacherNo;
      const username = normalizeText(record.username) || fallbackUsername;
      const password = String(record.password || '').trim() || fallbackUsername;
      const fullName = normalizeText(record.fullName);
      const departmentId = normalizeDepartmentId(record.departmentId);
      const effectiveDepartmentId = req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : departmentId;
      const title = normalizeOptionalText(record.title);
      const hireDate = normalizeOptionalText(record.hireDate);
      const expertise = normalizeOptionalText(record.expertise);
      const phone = normalizeOptionalText(record.phone);
      const email = normalizeOptionalText(record.email);
      const status = normalizeText(record.status) || 'active';

      try {
        if (!username || !password || !fullName || !teacherNo) {
          throw new Error('Required teacher fields are missing.');
        }

        if (!['active', 'disabled'].includes(status)) {
          throw new Error('Status is invalid.');
        }

        if (effectiveDepartmentId === null) {
          throw new Error('Academic administrator department is not configured.');
        }

        if (!canUseDepartment(req, departmentId || effectiveDepartmentId)) {
          throw new Error('Cannot manage teachers outside your department.');
        }

        await client.query('BEGIN');

        const departmentError = await validateDepartment(client, effectiveDepartmentId);
        if (departmentError) {
          throw new Error(departmentError);
        }

        const duplicateUser = await client.query('SELECT 1 FROM users WHERE username = $1', [username]);
        if (duplicateUser.rowCount > 0) {
          throw new Error('Username already exists.');
        }

        const duplicateTeacher = await client.query('SELECT 1 FROM teachers WHERE teacher_no = $1', [teacherNo]);
        if (duplicateTeacher.rowCount > 0) {
          throw new Error('Teacher number already exists.');
        }

        const userResult = await client.query(
          `INSERT INTO users (username, password_hash, full_name, role, phone, email, status)
           VALUES ($1, $2, $3, 'teacher', $4, $5, $6)
           RETURNING user_id, username, full_name, phone, email, status`,
          [username, sha256(password), fullName, phone, email, status]
        );

        const teacherResult = await client.query(
          `INSERT INTO teachers (user_id, teacher_no, department_id, title, hire_date, expertise)
           VALUES ($1, $2, $3, $4, $5, $6)
           RETURNING teacher_id, teacher_no`,
          [userResult.rows[0].user_id, teacherNo, effectiveDepartmentId, title, hireDate, expertise]
        );

        await client.query('COMMIT');

        summary.success += 1;
        results.push({
          row: rowNumber,
          success: true,
          id: teacherResult.rows[0].teacher_id,
          code: teacherResult.rows[0].teacher_no,
          name: userResult.rows[0].full_name,
        });
      } catch (error) {
        await client.query('ROLLBACK').catch(() => {});
        summary.failed += 1;
        results.push({
          row: rowNumber,
          success: false,
          code: teacherNo || username || '-',
          name: fullName || '-',
          message: error.message || 'Import failed.',
        });
      }
    }

    return res.status(207).json({ summary, results });
  } catch (error) {
    return next(error);
  } finally {
    client.release();
  }
});

router.post('/', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), async (req, res, next) => {
  const client = await db.pool.connect();
  try {
    const { username, password, fullName, phone, email, status, teacherNo, departmentId, title, hireDate, expertise } = req.body;
    const normalizedTeacherNo = normalizeText(teacherNo);
    const normalizedUsername = normalizeText(username) || normalizedTeacherNo;
    const normalizedPassword = String(password || '').trim() || normalizedTeacherNo;
    if (!normalizedTeacherNo) {
      return res.status(400).json({ message: 'Teacher number is required.' });
    }
    const effectiveDepartmentId =
      req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : normalizeDepartmentId(departmentId);
    if (req.user.role === 'academic_admin' && effectiveDepartmentId === null) {
      return;
    }
    if (!canUseDepartment(req, departmentId || effectiveDepartmentId)) {
      return res.status(403).json({ message: 'Cannot manage teachers outside your department.' });
    }
    await client.query('BEGIN');

    const userResult = await client.query(
      `INSERT INTO users (username, password_hash, full_name, role, phone, email, status)
       VALUES ($1, $2, $3, 'teacher', $4, $5, $6)
       RETURNING user_id, username, full_name, phone, email, status`,
      [normalizedUsername, sha256(normalizedPassword), fullName, phone || null, email || null, status || 'active']
    );

    const teacherResult = await client.query(
      `INSERT INTO teachers (user_id, teacher_no, department_id, title, hire_date, expertise)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [userResult.rows[0].user_id, normalizedTeacherNo, effectiveDepartmentId, title || null, hireDate || null, expertise || null]
    );

    await client.query('COMMIT');
    res.status(201).json({ ...teacherResult.rows[0], ...userResult.rows[0] });
  } catch (error) {
    await client.query('ROLLBACK');
    next(error);
  } finally {
    client.release();
  }
});

router.put('/:id', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), async (req, res, next) => {
  const client = await db.pool.connect();
  try {
    const { id } = req.params;
    const { fullName, phone, email, status, teacherNo, departmentId, title, hireDate, expertise } = req.body;
    const effectiveDepartmentId =
      req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : normalizeDepartmentId(departmentId);
    if (req.user.role === 'academic_admin' && effectiveDepartmentId === null) {
      return;
    }
    if (!canUseDepartment(req, departmentId || effectiveDepartmentId)) {
      return res.status(403).json({ message: 'Cannot manage teachers outside your department.' });
    }

    await client.query('BEGIN');

    const teacherLookup = await client.query('SELECT user_id, department_id FROM teachers WHERE teacher_id = $1', [id]);
    if (teacherLookup.rowCount === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'Teacher not found.' });
    }
    if (!canUseDepartment(req, teacherLookup.rows[0].department_id)) {
      await client.query('ROLLBACK');
      return res.status(403).json({ message: 'Cannot manage teachers outside your department.' });
    }

    await client.query(
      `UPDATE users
       SET full_name = $1, phone = $2, email = $3, status = $4
       WHERE user_id = $5`,
      [fullName, phone || null, email || null, status || 'active', teacherLookup.rows[0].user_id]
    );

    const teacherResult = await client.query(
      `UPDATE teachers
       SET teacher_no = $1,
           department_id = $2,
           title = $3,
           hire_date = $4,
           expertise = $5
       WHERE teacher_id = $6
       RETURNING *`,
      [teacherNo, effectiveDepartmentId, title || null, hireDate || null, expertise || null, id]
    );

    await client.query('COMMIT');
    return res.json(teacherResult.rows[0]);
  } catch (error) {
    await client.query('ROLLBACK');
    return next(error);
  } finally {
    client.release();
  }
});

router.delete('/:id', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), async (req, res, next) => {
  try {
    const lookup = await db.query('SELECT user_id, department_id FROM teachers WHERE teacher_id = $1', [req.params.id]);
    if (lookup.rowCount === 0) {
      return res.status(404).json({ message: 'Teacher not found.' });
    }
    if (!canUseDepartment(req, lookup.rows[0].department_id)) {
      return res.status(403).json({ message: 'Cannot manage teachers outside your department.' });
    }
    await db.query('DELETE FROM users WHERE user_id = $1', [lookup.rows[0].user_id]);
    return res.json({ message: 'Teacher deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
