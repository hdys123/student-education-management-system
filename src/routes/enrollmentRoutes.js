const express = require('express');
const db = require('../config/db');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { requireAcademicDepartment, canUseDepartment } = require('../utils/departmentScope');

const router = express.Router();

function normalizeText(value) {
  return String(value || '').trim();
}

function normalizeOptionalText(value) {
  const normalized = normalizeText(value);
  return normalized || null;
}

function normalizeInteger(value) {
  if (value === undefined || value === null || value === '') {
    return NaN;
  }

  const numberValue = Number(value);
  return Number.isInteger(numberValue) ? numberValue : NaN;
}

async function resolveCourseId(client, record, req = null) {
  const courseId = normalizeInteger(record.courseId);
  if (Number.isInteger(courseId)) {
    const courseResult = await client.query('SELECT course_id, department_id FROM courses WHERE course_id = $1', [courseId]);
    if (courseResult.rowCount === 0) {
      throw new Error('Course does not exist.');
    }
    if (req && !canUseDepartment(req, courseResult.rows[0].department_id)) {
      throw new Error('Cannot manage courses outside your department.');
    }
    return courseId;
  }

  const courseCode = normalizeText(record.courseCode);
  if (courseCode) {
    const courseResult = await client.query('SELECT course_id, department_id FROM courses WHERE course_code = $1', [courseCode]);
    if (courseResult.rowCount === 0) {
      throw new Error('Course does not exist.');
    }
    if (req && !canUseDepartment(req, courseResult.rows[0].department_id)) {
      throw new Error('Cannot manage courses outside your department.');
    }
    return courseResult.rows[0].course_id;
  }

  throw new Error('Course is required.');
}

async function resolveStudentId(client, record, req = null) {
  const studentId = normalizeInteger(record.studentId);
  if (Number.isInteger(studentId)) {
    const studentResult = await client.query('SELECT student_id, department_id FROM students WHERE student_id = $1', [studentId]);
    if (studentResult.rowCount === 0) {
      throw new Error('Student does not exist.');
    }
    if (req && !canUseDepartment(req, studentResult.rows[0].department_id)) {
      throw new Error('Cannot manage students outside your department.');
    }
    return studentId;
  }

  const studentNo = normalizeText(record.studentNo);
  if (studentNo) {
    const studentResult = await client.query('SELECT student_id, department_id FROM students WHERE student_no = $1', [studentNo]);
    if (studentResult.rowCount === 0) {
      throw new Error('Student does not exist.');
    }
    if (req && !canUseDepartment(req, studentResult.rows[0].department_id)) {
      throw new Error('Cannot manage students outside your department.');
    }
    return studentResult.rows[0].student_id;
  }

  throw new Error('Student is required.');
}

async function validateAssignment(client, assignmentId, courseId) {
  if (!assignmentId) {
    return null;
  }

  const assignmentResult = await client.query(
    'SELECT assignment_id, course_id FROM teaching_assignments WHERE assignment_id = $1',
    [assignmentId]
  );

  if (assignmentResult.rowCount === 0) {
    throw new Error('Teaching assignment does not exist.');
  }

  if (Number(assignmentResult.rows[0].course_id) !== Number(courseId)) {
    throw new Error('Teaching assignment does not belong to the selected course.');
  }

  return assignmentId;
}

async function createEnrollment(client, record, req = null) {
  const courseId = await resolveCourseId(client, record, req);
  const studentId = await resolveStudentId(client, record, req);
  const assignmentIdValue = record.assignmentId ? normalizeInteger(record.assignmentId) : null;
  const assignmentId = Number.isInteger(assignmentIdValue) ? assignmentIdValue : null;
  const enrollDate = normalizeOptionalText(record.enrollDate);
  const status = normalizeText(record.status) || 'enrolled';

  if (!['enrolled', 'completed', 'dropped'].includes(status)) {
    throw new Error('Enrollment status is invalid.');
  }

  if (record.assignmentId && assignmentId === null) {
    throw new Error('Teaching assignment is invalid.');
  }

  await validateAssignment(client, assignmentId, courseId);

  const duplicateEnrollment = await client.query(
    'SELECT 1 FROM enrollments WHERE course_id = $1 AND student_id = $2',
    [courseId, studentId]
  );

  if (duplicateEnrollment.rowCount > 0) {
    throw new Error('Student is already enrolled in this course.');
  }

  const capacityResult = await client.query(
    `SELECT c.capacity, COUNT(e.enrollment_id)::int AS selected_count
     FROM courses c
     LEFT JOIN enrollments e ON e.course_id = c.course_id AND e.status <> 'dropped'
     WHERE c.course_id = $1
     GROUP BY c.course_id, c.capacity`,
    [courseId]
  );

  if (capacityResult.rowCount > 0 && Number(capacityResult.rows[0].selected_count) >= Number(capacityResult.rows[0].capacity)) {
    throw new Error('Course capacity has been reached.');
  }

  const result = await client.query(
    `INSERT INTO enrollments (course_id, student_id, assignment_id, enroll_date, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING enrollment_id, course_id, student_id, status`,
    [courseId, studentId, assignmentId, enrollDate || new Date().toISOString().slice(0, 10), status]
  );

  return result.rows[0];
}

router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const { studentKeyword = '', courseKeyword = '', status = '' } = req.query;
    const params = [];
    let paramIndex = 1;
    let query = `
      SELECT
        e.enrollment_id,
        e.course_id,
        e.student_id,
        e.assignment_id,
        e.enroll_date,
        e.score,
        e.grade_point,
        e.status,
        s.student_no,
        su.full_name AS student_name,
        c.course_code,
        c.course_name,
        tu.full_name AS teacher_name,
        ta.academic_year,
        ta.classroom,
        ta.schedule_text
      FROM enrollments e
      JOIN students s ON s.student_id = e.student_id
      JOIN users su ON su.user_id = s.user_id
      JOIN courses c ON c.course_id = e.course_id
      LEFT JOIN teaching_assignments ta ON ta.assignment_id = e.assignment_id
      LEFT JOIN teachers t ON t.teacher_id = ta.teacher_id
      LEFT JOIN users tu ON tu.user_id = t.user_id
      WHERE 1 = 1
    `;

    const studentKeywordValue = studentKeyword.trim();
    if (studentKeywordValue) {
      params.push(studentKeywordValue);
      query += ` AND (su.full_name ILIKE '%' || $${paramIndex} || '%' OR s.student_no ILIKE '%' || $${paramIndex} || '%')`;
      paramIndex += 1;
    }

    const courseKeywordValue = courseKeyword.trim();
    if (courseKeywordValue) {
      params.push(courseKeywordValue);
      query += ` AND (c.course_name ILIKE '%' || $${paramIndex} || '%' OR c.course_code ILIKE '%' || $${paramIndex} || '%')`;
      paramIndex += 1;
    }

    const statusValue = status.trim();
    if (statusValue) {
      params.push(statusValue);
      query += ` AND e.status = $${paramIndex}`;
      paramIndex += 1;
    }

    if (req.user.role === 'student') {
      params.push(req.user.userId);
      query += ` AND su.user_id = $${paramIndex}`;
      paramIndex += 1;
    } else if (req.user.role === 'teacher') {
      params.push(req.user.userId);
      query += ` AND tu.user_id = $${paramIndex}`;
      paramIndex += 1;
    } else if (req.user.role === 'academic_admin') {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        return;
      }
      params.push(departmentId);
      query += ` AND s.department_id = $${paramIndex} AND c.department_id = $${paramIndex}`;
      paramIndex += 1;
    }

    query += ' ORDER BY e.enrollment_id';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/batch', authenticateToken, authorizeRoles('academic_admin'), async (req, res, next) => {
  const inputRecords = Array.isArray(req.body?.records) ? req.body.records : [];
  const className = normalizeText(req.body?.className);
  const client = await db.pool.connect();
  const results = [];
  let records = inputRecords;

  try {
    if (records.length === 0 && className) {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        return;
      }
      const courseId = await resolveCourseId(client, req.body, req);
      const assignmentIdValue = req.body.assignmentId ? normalizeInteger(req.body.assignmentId) : null;
      const assignmentId = Number.isInteger(assignmentIdValue) ? assignmentIdValue : null;

      if (req.body.assignmentId && assignmentId === null) {
        return res.status(400).json({ message: 'Teaching assignment is invalid.' });
      }

      await validateAssignment(client, assignmentId, courseId);

      const studentResult = await client.query(
        `SELECT s.student_id, s.student_no, u.full_name
         FROM students s
         JOIN users u ON u.user_id = s.user_id
         WHERE s.class_name = $1
           AND s.department_id = $2
         ORDER BY s.student_id`,
        [className, departmentId]
      );

      if (studentResult.rowCount === 0) {
        return res.status(404).json({ message: 'No students found for this class.' });
      }

      records = studentResult.rows.map((student) => ({
        studentId: student.student_id,
        studentNo: student.student_no,
        fullName: student.full_name,
        courseId,
        assignmentId,
        enrollDate: req.body.enrollDate,
        status: req.body.status || 'enrolled',
      }));
    }

    if (records.length === 0) {
      return res.status(400).json({ message: 'Batch records or class name are required.' });
    }

    if (records.length > 500) {
      return res.status(400).json({ message: 'A batch can contain at most 500 records.' });
    }

    for (let index = 0; index < records.length; index += 1) {
      const record = records[index] || {};
      const rowNumber = index + 1;
      const studentLabel = normalizeText(record.studentNo) || normalizeText(record.studentId) || '-';
      const courseLabel = normalizeText(record.courseCode) || normalizeText(record.courseId) || '-';

      try {
        const enrollment = await createEnrollment(client, record, req);
        results.push({
          row: rowNumber,
          success: true,
          id: enrollment.enrollment_id,
          code: studentLabel,
          name: `${studentLabel} -> ${courseLabel}`,
        });
      } catch (error) {
        results.push({
          row: rowNumber,
          success: false,
          code: studentLabel,
          name: `${studentLabel} -> ${courseLabel}`,
          message: error.message || 'Import failed.',
        });
      }
    }

    const summary = {
      total: records.length,
      success: results.filter((item) => item.success).length,
      failed: results.filter((item) => !item.success).length,
    };

    return res.status(207).json({ summary, results });
  } catch (error) {
    return next(error);
  } finally {
    client.release();
  }
});

router.post('/', authenticateToken, authorizeRoles('academic_admin'), async (req, res, next) => {
  const client = await db.pool.connect();
  try {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    const scopeResult = await client.query(
      `SELECT 1
       FROM courses c
       JOIN students s ON s.student_id = $2
       WHERE c.course_id = $1
         AND c.department_id = $3
         AND s.department_id = $3`,
      [courseId, studentId, departmentId]
    );
    if (scopeResult.rowCount === 0) {
      return res.status(403).json({ message: 'Cannot manage enrollments outside your department.' });
    }

    const enrollment = await createEnrollment(client, req.body, req);
    res.status(201).json(enrollment);
  } catch (error) {
    next(error);
  } finally {
    client.release();
  }
});

router.put('/:id/score', authenticateToken, authorizeRoles('academic_admin', 'teacher'), async (req, res, next) => {
  try {
    const { score, gradePoint, status } = req.body;
    const normalizedScore = score === undefined || score === null || score === '' ? null : Number(score);
    const normalizedGradePoint = gradePoint === undefined || gradePoint === null || gradePoint === '' ? null : Number(gradePoint);
    const normalizedStatus = normalizeText(status) || 'completed';

    if (normalizedScore !== null && (!Number.isFinite(normalizedScore) || normalizedScore < 0 || normalizedScore > 100)) {
      return res.status(400).json({ message: 'Score must be between 0 and 100.' });
    }

    if (normalizedGradePoint !== null && (!Number.isFinite(normalizedGradePoint) || normalizedGradePoint < 0 || normalizedGradePoint > 5)) {
      return res.status(400).json({ message: 'Grade point must be between 0 and 5.' });
    }

    if (!['enrolled', 'completed', 'dropped'].includes(normalizedStatus)) {
      return res.status(400).json({ message: 'Enrollment status is invalid.' });
    }

    if (req.user.role === 'academic_admin') {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        return;
      }
      const ownership = await db.query(
        `SELECT e.enrollment_id
         FROM enrollments e
         JOIN students s ON s.student_id = e.student_id
         JOIN courses c ON c.course_id = e.course_id
         WHERE e.enrollment_id = $1
           AND s.department_id = $2
           AND c.department_id = $2`,
        [req.params.id, departmentId]
      );

      if (ownership.rowCount === 0) {
        return res.status(403).json({ message: 'Cannot manage enrollments outside your department.' });
      }
    } else if (req.user.role === 'teacher') {
      const ownership = await db.query(
        `SELECT e.enrollment_id
         FROM enrollments e
         JOIN teaching_assignments ta ON ta.assignment_id = e.assignment_id
         JOIN teachers t ON t.teacher_id = ta.teacher_id
         WHERE e.enrollment_id = $1 AND t.user_id = $2`,
        [req.params.id, req.user.userId]
      );

      if (ownership.rowCount === 0) {
        return res.status(403).json({ message: 'Teachers can only grade their own assigned courses.' });
      }
    }

    const result = await db.query(
      `UPDATE enrollments
       SET score = $1,
           grade_point = $2,
           status = $3
       WHERE enrollment_id = $4
       RETURNING *`,
      [normalizedScore, normalizedGradePoint, normalizedStatus, req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Enrollment not found.' });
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
      `DELETE FROM enrollments e
       USING students s, courses c
       WHERE e.enrollment_id = $1
         AND s.student_id = e.student_id
         AND c.course_id = e.course_id
         AND s.department_id = $2
         AND c.department_id = $2
       RETURNING e.enrollment_id`,
      [req.params.id, departmentId]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Enrollment not found.' });
    }
    return res.json({ message: 'Enrollment deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
