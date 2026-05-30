const express = require('express');
const db = require('../config/db');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { requireAcademicDepartment, canUseDepartment } = require('../utils/departmentScope');

const router = express.Router();

function normalizeDepartmentId(value) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  const departmentId = Number(value);
  return Number.isInteger(departmentId) ? departmentId : NaN;
}

router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const { keyword = '', departmentId = '', semester = '' } = req.query;
    const params = [];
    let paramIndex = 1;
    let query = `SELECT
         c.*,
         d.department_name
       FROM courses c
       LEFT JOIN departments d ON d.department_id = c.department_id
       WHERE 1 = 1`;

    const keywordValue = keyword.trim();
    if (keywordValue) {
      params.push(keywordValue);
      query += ` AND (c.course_code ILIKE '%' || $${paramIndex} || '%' OR c.course_name ILIKE '%' || $${paramIndex} || '%')`;
      paramIndex += 1;
    }

    if (departmentId) {
      params.push(Number(departmentId));
      query += ` AND c.department_id = $${paramIndex}`;
      paramIndex += 1;
    }

    if (req.user.role === 'academic_admin') {
      const scopedDepartmentId = requireAcademicDepartment(req, res);
      if (scopedDepartmentId === null) {
        return;
      }
      params.push(scopedDepartmentId);
      query += ` AND c.department_id = $${paramIndex}`;
      paramIndex += 1;
    }

    const semesterValue = semester.trim();
    if (semesterValue) {
      params.push(semesterValue);
      query += ` AND c.semester = $${paramIndex}`;
    }

    query += ' ORDER BY c.course_id';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, authorizeRoles('academic_admin'), async (req, res, next) => {
  try {
    const { courseCode, courseName, departmentId, credits, totalHours, capacity, semester, description } = req.body;
    const effectiveDepartmentId =
      req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : normalizeDepartmentId(departmentId);
    if (req.user.role === 'academic_admin' && effectiveDepartmentId === null) {
      return;
    }
    if (!canUseDepartment(req, departmentId || effectiveDepartmentId)) {
      return res.status(403).json({ message: 'Cannot manage courses outside your department.' });
    }
    const result = await db.query(
      `INSERT INTO courses (course_code, course_name, department_id, credits, total_hours, capacity, semester, description)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [courseCode, courseName, effectiveDepartmentId, credits, totalHours, capacity, semester, description || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, authorizeRoles('academic_admin'), async (req, res, next) => {
  try {
    const { courseCode, courseName, departmentId, credits, totalHours, capacity, semester, description } = req.body;
    const effectiveDepartmentId =
      req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : normalizeDepartmentId(departmentId);
    if (req.user.role === 'academic_admin' && effectiveDepartmentId === null) {
      return;
    }
    if (!canUseDepartment(req, departmentId || effectiveDepartmentId)) {
      return res.status(403).json({ message: 'Cannot manage courses outside your department.' });
    }
    const result = await db.query(
      `UPDATE courses
       SET course_code = $1,
           course_name = $2,
           department_id = $3,
           credits = $4,
           total_hours = $5,
           capacity = $6,
           semester = $7,
           description = $8
       WHERE course_id = $9
         AND ($10::text <> 'academic_admin' OR department_id = $11)
       RETURNING *`,
      [
        courseCode,
        courseName,
        effectiveDepartmentId,
        credits,
        totalHours,
        capacity,
        semester,
        description || null,
        req.params.id,
        req.user.role,
        effectiveDepartmentId,
      ]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', authenticateToken, authorizeRoles('academic_admin'), async (req, res, next) => {
  try {
    const params = [req.params.id];
    let query = 'DELETE FROM courses WHERE course_id = $1';
    if (req.user.role === 'academic_admin') {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        return;
      }
      params.push(departmentId);
      query += ' AND department_id = $2';
    }
    query += ' RETURNING course_id';
    const result = await db.query(query, params);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    return res.json({ message: 'Course deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
