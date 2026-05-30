const express = require('express');
const db = require('../config/db');
const { authenticateToken } = require('../middleware/auth');
const { requireAcademicDepartment } = require('../utils/departmentScope');

const router = express.Router();

router.get('/student-scores', authenticateToken, async (req, res, next) => {
  try {
    const { keyword = '' } = req.query;
    const params = [keyword.trim()];
    let query = `
      SELECT
        s.student_no,
        u.full_name AS student_name,
        s.major,
        s.class_name,
        c.course_code,
        c.course_name,
        e.score,
        e.grade_point,
        e.status
      FROM enrollments e
      JOIN students s ON s.student_id = e.student_id
      JOIN users u ON u.user_id = s.user_id
      JOIN courses c ON c.course_id = e.course_id
      LEFT JOIN teaching_assignments ta ON ta.assignment_id = e.assignment_id
      LEFT JOIN teachers t ON t.teacher_id = ta.teacher_id
      WHERE ($1 = ''
         OR s.student_no ILIKE '%' || $1 || '%'
         OR u.full_name ILIKE '%' || $1 || '%'
         OR c.course_name ILIKE '%' || $1 || '%')
    `;

    if (req.user.role === 'student') {
      query += ' AND u.user_id = $2';
      params.push(req.user.userId);
    } else if (req.user.role === 'teacher') {
      query += ' AND t.user_id = $2';
      params.push(req.user.userId);
    } else if (req.user.role === 'academic_admin') {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        return;
      }
      query += ' AND s.department_id = $2 AND c.department_id = $2';
      params.push(departmentId);
    }

    query += ' ORDER BY s.student_no, c.course_code';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.get('/course-selection', authenticateToken, async (req, res, next) => {
  try {
    const params = [];
    let query =
      `SELECT
         c.course_code,
         c.course_name,
         c.semester,
         c.capacity,
         COUNT(e.enrollment_id) AS selected_count
       FROM courses c
       LEFT JOIN enrollments e ON e.course_id = c.course_id AND e.status <> 'dropped'
       WHERE 1 = 1`;

    if (req.user.role === 'academic_admin') {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        return;
      }
      params.push(departmentId);
      query += ' AND c.department_id = $1';
    }

    query += ' GROUP BY c.course_id ORDER BY c.course_code';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
