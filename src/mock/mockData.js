const { sha256 } = require('../utils/hash');

function createInitialData() {
  return {
    users: [
      {
        user_id: 1,
        username: 'admin',
        password_hash: sha256('Admin@123'),
        full_name: 'System Administrator',
        role: 'system_admin',
        phone: '13800000001',
        email: 'admin@campus.local',
        status: 'active',
        created_at: '2026-04-01T09:00:00.000Z',
        updated_at: '2026-04-01T09:00:00.000Z',
      },
      {
        user_id: 2,
        username: 'academic',
        password_hash: sha256('Academic@123'),
        full_name: 'Academic Office',
        role: 'academic_admin',
        department_id: 1,
        phone: '13800000002',
        email: 'academic@campus.local',
        status: 'active',
        created_at: '2026-04-01T09:05:00.000Z',
        updated_at: '2026-04-01T09:05:00.000Z',
      },
    ],
    departments: [
      {
        department_id: 1,
        department_code: 'CS',
        department_name: 'Computer Science School',
        office_location: 'Building A-301',
        office_phone: '020-1001001',
        description: 'Responsible for software and data majors',
      },
      {
        department_id: 2,
        department_code: 'MATH',
        department_name: 'Mathematics School',
        office_location: 'Building B-208',
        office_phone: '020-1001002',
        description: 'Responsible for applied mathematics teaching',
      },
    ],
    teachers: [],
    students: [],
    courses: [
      {
        course_id: 1,
        course_code: 'CS301',
        course_name: 'Database Systems',
        department_id: 1,
        credits: 3.0,
        total_hours: 48,
        capacity: 80,
        semester: '2025-2026-2',
        description: 'Covers relational database design and SQL development',
      },
      {
        course_id: 2,
        course_code: 'CS305',
        course_name: 'Web Application Development',
        department_id: 1,
        credits: 2.5,
        total_hours: 40,
        capacity: 60,
        semester: '2025-2026-2',
        description: 'Covers frontend and backend integration',
      },
    ],
    teaching_assignments: [],
    enrollments: [],
  };
}

module.exports = {
  createInitialData,
};
