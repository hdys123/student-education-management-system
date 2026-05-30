INSERT INTO departments (department_code, department_name, office_location, office_phone, description) VALUES
('CS', 'Computer Science School', 'Building A-301', '020-1001001', 'Responsible for software and data majors'),
('MATH', 'Mathematics School', 'Building B-208', '020-1001002', 'Responsible for applied mathematics teaching');

INSERT INTO users (username, password_hash, full_name, role, department_id, phone, email) VALUES
('admin', 'e86f78a8a3caf0b60d8e74e5942aa6d86dc150cd3c03338aef25b7d2d7e3acc7', 'System Administrator', 'system_admin', NULL, '13800000001', 'admin@campus.local'),
('academic', 'e86f78a8a3caf0b60d8e74e5942aa6d86dc150cd3c03338aef25b7d2d7e3acc7', 'CS Academic Office', 'academic_admin', (SELECT department_id FROM departments WHERE department_code = 'CS'), '13800000002', 'academic@campus.local');

INSERT INTO courses (course_code, course_name, department_id, credits, total_hours, capacity, semester, description) VALUES
('CS301', 'Database Systems', (SELECT department_id FROM departments WHERE department_code = 'CS'), 3.0, 48, 80, '2025-2026-2', 'Covers relational database design and SQL development'),
('CS305', 'Web Application Development', (SELECT department_id FROM departments WHERE department_code = 'CS'), 2.5, 40, 60, '2025-2026-2', 'Covers frontend and backend integration');
