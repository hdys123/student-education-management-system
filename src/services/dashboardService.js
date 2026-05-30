const db = require('../config/db');

async function getDashboardSummary(user = {}) {
  const departmentId =
    user.role === 'academic_admin' && Number.isInteger(Number(user.departmentId)) ? Number(user.departmentId) : null;

  const summaryQuery = `
    SELECT
      (SELECT COUNT(*)
       FROM users u
       LEFT JOIN teachers t ON t.user_id = u.user_id
       LEFT JOIN students s ON s.user_id = u.user_id
       WHERE ($1::int IS NULL
          OR u.department_id = $1
          OR t.department_id = $1
          OR s.department_id = $1)) AS user_count,
      (SELECT COUNT(*) FROM students WHERE ($1::int IS NULL OR department_id = $1)) AS student_count,
      (SELECT COUNT(*) FROM teachers WHERE ($1::int IS NULL OR department_id = $1)) AS teacher_count,
      (SELECT COUNT(*) FROM courses WHERE ($1::int IS NULL OR department_id = $1)) AS course_count,
      (SELECT COUNT(*)
       FROM enrollments e
       JOIN students s ON s.student_id = e.student_id
       JOIN courses c ON c.course_id = e.course_id
       WHERE ($1::int IS NULL OR (s.department_id = $1 AND c.department_id = $1))) AS enrollment_count,
      (SELECT COUNT(*) FROM departments WHERE ($1::int IS NULL OR department_id = $1)) AS department_count
  `;

  const scoreStatsQuery = `
    SELECT
      ROUND(AVG(score), 2) AS avg_score,
      ROUND(MAX(score), 2) AS max_score,
      ROUND(MIN(score), 2) AS min_score
    FROM enrollments
    JOIN students s ON s.student_id = enrollments.student_id
    JOIN courses c ON c.course_id = enrollments.course_id
    WHERE score IS NOT NULL
      AND ($1::int IS NULL OR (s.department_id = $1 AND c.department_id = $1))
  `;

  const recentEnrollmentsQuery = `
    SELECT
      e.enrollment_id,
      s.student_no,
      u.full_name AS student_name,
      c.course_name,
      e.status,
      e.score,
      e.enroll_date
    FROM enrollments e
    JOIN students s ON s.student_id = e.student_id
    JOIN users u ON u.user_id = s.user_id
    JOIN courses c ON c.course_id = e.course_id
    WHERE ($1::int IS NULL OR (s.department_id = $1 AND c.department_id = $1))
    ORDER BY e.enroll_date DESC, e.enrollment_id DESC
    LIMIT 5
  `;

  const [summaryResult, scoreStatsResult, recentEnrollmentsResult] = await Promise.all([
    db.query(summaryQuery, [departmentId]),
    db.query(scoreStatsQuery, [departmentId]),
    db.query(recentEnrollmentsQuery, [departmentId]),
  ]);

  return {
    summary: summaryResult.rows[0],
    scoreStats: scoreStatsResult.rows[0],
    recentEnrollments: recentEnrollmentsResult.rows,
  };
}

module.exports = {
  getDashboardSummary,
};
