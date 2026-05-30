const express = require('express');
const db = require('../config/db');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { requireAcademicDepartment } = require('../utils/departmentScope');

const router = express.Router();

router.get('/', authenticateToken, async (req, res, next) => {
  try {
    let query = `
      SELECT
        ta.assignment_id,
        ta.course_id,
        ta.teacher_id,
        ta.academic_year,
        ta.classroom,
        ta.schedule_text,
        c.course_code,
        c.course_name,
        u.full_name AS teacher_name,
        t.teacher_no
      FROM teaching_assignments ta
      JOIN courses c ON c.course_id = ta.course_id
      JOIN teachers t ON t.teacher_id = ta.teacher_id
      JOIN users u ON u.user_id = t.user_id
    `;

    const params = [];
    if (req.user.role === 'academic_admin') {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        return;
      }
      query += ' WHERE c.department_id = $1 AND t.department_id = $1';
      params.push(departmentId);
    } else if (req.user.role === 'teacher') {
      query += ' WHERE t.user_id = $1';
      params.push(req.user.userId);
    }

    query += ' ORDER BY ta.assignment_id';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, authorizeRoles('academic_admin'), async (req, res, next) => {
  try {
    const { courseId, teacherId, academicYear, classroom, scheduleText } = req.body;
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    const scopeResult = await db.query(
      `SELECT 1
       FROM courses c
       JOIN teachers t ON t.teacher_id = $2
       WHERE c.course_id = $1
         AND c.department_id = $3
         AND t.department_id = $3`,
      [courseId, teacherId, departmentId]
    );
    if (scopeResult.rowCount === 0) {
      return res.status(403).json({ message: 'Cannot assign courses or teachers outside your department.' });
    }

    const result = await db.query(
      `INSERT INTO teaching_assignments (course_id, teacher_id, academic_year, classroom, schedule_text)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [courseId, teacherId, academicYear, classroom || null, scheduleText || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, authorizeRoles('academic_admin'), async (req, res, next) => {
  try {
    const { courseId, teacherId, academicYear, classroom, scheduleText } = req.body;
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    const scopeResult = await db.query(
      `SELECT 1
       FROM teaching_assignments ta
       JOIN courses old_c ON old_c.course_id = ta.course_id
       JOIN courses c ON c.course_id = $1
       JOIN teachers t ON t.teacher_id = $2
       WHERE ta.assignment_id = $3
         AND old_c.department_id = $4
         AND c.department_id = $4
         AND t.department_id = $4`,
      [courseId, teacherId, req.params.id, departmentId]
    );
    if (scopeResult.rowCount === 0) {
      return res.status(403).json({ message: 'Cannot assign courses or teachers outside your department.' });
    }

    const result = await db.query(
      `UPDATE teaching_assignments
       SET course_id = $1,
           teacher_id = $2,
           academic_year = $3,
           classroom = $4,
           schedule_text = $5
       WHERE assignment_id = $6
       RETURNING *`,
      [courseId, teacherId, academicYear, classroom || null, scheduleText || null, req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Teaching assignment not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', authenticateToken, authorizeRoles('academic_admin'), async (req, res, next) => {
  try {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    const result = await db.query(
      `DELETE FROM teaching_assignments ta
       USING courses c
       WHERE ta.assignment_id = $1
         AND c.course_id = ta.course_id
         AND c.department_id = $2
       RETURNING ta.assignment_id`,
      [req.params.id, departmentId]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Teaching assignment not found.' });
    }
    return res.json({ message: 'Teaching assignment deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
