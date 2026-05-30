const express = require('express');
const db = require('../config/db');
const { authenticateToken } = require('../middleware/auth');
const { requireAcademicDepartment } = require('../utils/departmentScope');

const router = express.Router();

router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const departmentId = req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : null;
    if (departmentId === null && req.user.role === 'academic_admin') {
      return;
    }
    const teacherUserId = req.user.role === 'teacher' ? req.user.userId : null;

    const [departments, students, teachers, courses, assignments] = await Promise.all([
      db.query(
        `SELECT department_id, department_code, department_name
         FROM departments
         WHERE ($1::int IS NULL OR department_id = $1)
         ORDER BY department_id`,
        [departmentId]
      ),
      db.query(
        `SELECT s.student_id, s.student_no, u.full_name
         FROM students s
         JOIN users u ON u.user_id = s.user_id
         WHERE ($1::int IS NULL OR s.department_id = $1)
           AND ($2::int IS NULL OR EXISTS (
             SELECT 1
             FROM enrollments e
             JOIN teaching_assignments ta ON ta.assignment_id = e.assignment_id
             JOIN teachers t ON t.teacher_id = ta.teacher_id
             WHERE e.student_id = s.student_id
               AND t.user_id = $2
           ))
         ORDER BY s.student_id`,
        [departmentId, teacherUserId]
      ),
      db.query(
        `SELECT t.teacher_id, t.teacher_no, u.full_name
         FROM teachers t
         JOIN users u ON u.user_id = t.user_id
         WHERE ($1::int IS NULL OR t.department_id = $1)
           AND ($2::int IS NULL OR t.user_id = $2)
         ORDER BY t.teacher_id`,
        [departmentId, teacherUserId]
      ),
      db.query(
        `SELECT c.course_id, c.course_code, c.course_name
         FROM courses c
         WHERE ($1::int IS NULL OR c.department_id = $1)
           AND ($2::int IS NULL OR EXISTS (
             SELECT 1
             FROM teaching_assignments ta
             JOIN teachers t ON t.teacher_id = ta.teacher_id
             WHERE ta.course_id = c.course_id
               AND t.user_id = $2
           ))
         ORDER BY c.course_id`,
        [departmentId, teacherUserId]
      ),
      db.query(
        `SELECT
           ta.assignment_id,
           ta.course_id,
           c.course_name,
           u.full_name AS teacher_name,
           ta.academic_year
         FROM teaching_assignments ta
         JOIN courses c ON c.course_id = ta.course_id
         JOIN teachers t ON t.teacher_id = ta.teacher_id
         JOIN users u ON u.user_id = t.user_id
         WHERE ($1::int IS NULL OR (c.department_id = $1 AND t.department_id = $1))
           AND ($2::int IS NULL OR t.user_id = $2)
         ORDER BY ta.assignment_id`,
        [departmentId, teacherUserId]
      ),
    ]);

    res.json({
      departments: departments.rows,
      students: students.rows,
      teachers: teachers.rows,
      courses: courses.rows,
      assignments: assignments.rows,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
