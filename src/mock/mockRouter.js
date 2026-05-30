const express = require('express');
const jwt = require('jsonwebtoken');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { sha256 } = require('../utils/hash');
const store = require('./mockStore');

const router = express.Router();

function like(value, keyword) {
  return String(value || '').toLowerCase().includes(String(keyword || '').trim().toLowerCase());
}

function getUserById(userId) {
  return store.state.users.find((item) => item.user_id === Number(userId)) || null;
}

function getDepartmentById(departmentId) {
  return store.state.departments.find((item) => item.department_id === Number(departmentId)) || null;
}

function getTeacherById(teacherId) {
  return store.state.teachers.find((item) => item.teacher_id === Number(teacherId)) || null;
}

function getStudentById(studentId) {
  return store.state.students.find((item) => item.student_id === Number(studentId)) || null;
}

function getCourseById(courseId) {
  return store.state.courses.find((item) => item.course_id === Number(courseId)) || null;
}

function getAssignmentById(assignmentId) {
  return store.state.teaching_assignments.find((item) => item.assignment_id === Number(assignmentId)) || null;
}

function buildTeacherRow(teacher) {
  const user = getUserById(teacher.user_id);
  const department = getDepartmentById(teacher.department_id);
  return {
    ...teacher,
    department_name: department?.department_name || null,
    username: user?.username || null,
    full_name: user?.full_name || null,
    phone: user?.phone || null,
    email: user?.email || null,
    status: user?.status || null,
    user_id: user?.user_id || null,
  };
}

function buildStudentRow(student) {
  const user = getUserById(student.user_id);
  const department = getDepartmentById(student.department_id);
  return {
    ...student,
    department_name: department?.department_name || null,
    username: user?.username || null,
    full_name: user?.full_name || null,
    phone: user?.phone || null,
    email: user?.email || null,
    status: user?.status || null,
    user_id: user?.user_id || null,
  };
}

function buildAssignmentRow(assignment) {
  const course = getCourseById(assignment.course_id);
  const teacher = getTeacherById(assignment.teacher_id);
  const user = teacher ? getUserById(teacher.user_id) : null;
  return {
    ...assignment,
    course_code: course?.course_code || null,
    course_name: course?.course_name || null,
    teacher_name: user?.full_name || null,
    teacher_no: teacher?.teacher_no || null,
  };
}

function buildEnrollmentRow(enrollment) {
  const student = getStudentById(enrollment.student_id);
  const studentUser = student ? getUserById(student.user_id) : null;
  const course = getCourseById(enrollment.course_id);
  const assignment = enrollment.assignment_id ? getAssignmentById(enrollment.assignment_id) : null;
  const teacher = assignment ? getTeacherById(assignment.teacher_id) : null;
  const teacherUser = teacher ? getUserById(teacher.user_id) : null;

  return {
    ...enrollment,
    student_no: student?.student_no || null,
    student_name: studentUser?.full_name || null,
    course_code: course?.course_code || null,
    course_name: course?.course_name || null,
    teacher_name: teacherUser?.full_name || null,
    academic_year: assignment?.academic_year || null,
    classroom: assignment?.classroom || null,
    schedule_text: assignment?.schedule_text || null,
  };
}

function buildScoreReportRow(enrollment) {
  const student = getStudentById(enrollment.student_id);
  const studentUser = student ? getUserById(student.user_id) : null;
  const course = getCourseById(enrollment.course_id);
  const assignment = enrollment.assignment_id ? getAssignmentById(enrollment.assignment_id) : null;
  const teacher = assignment ? getTeacherById(assignment.teacher_id) : null;
  return {
    student_no: student?.student_no || null,
    student_name: studentUser?.full_name || null,
    major: student?.major || null,
    class_name: student?.class_name || null,
    course_code: course?.course_code || null,
    course_name: course?.course_name || null,
    score: enrollment.score,
    grade_point: enrollment.grade_point,
    status: enrollment.status,
    teacher_user_id: teacher ? teacher.user_id : null,
    student_user_id: studentUser?.user_id || null,
  };
}

function getLookups() {
  return {
    departments: store.clone(store.state.departments),
    students: store.state.students.map(buildStudentRow),
    teachers: store.state.teachers.map(buildTeacherRow),
    courses: store.clone(store.state.courses),
    assignments: store.state.teaching_assignments.map(buildAssignmentRow),
  };
}

function normalizeText(value) {
  return String(value || '').trim();
}

function normalizeRosterName(value) {
  return normalizeText(value).replace(/\s+/g, ' ').toLowerCase();
}

function normalizeAvatarUrl(value) {
  const normalized = normalizeText(value);
  if (!normalized) {
    return null;
  }
  if (normalized.length > 900000) {
    throw new Error('Avatar image is too large.');
  }
  if (!/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(normalized)) {
    throw new Error('Avatar image format is invalid.');
  }
  return normalized;
}

function buildAuthUser(user) {
  const department = getDepartmentById(user.department_id);
  return {
    userId: user.user_id,
    username: user.username,
    fullName: user.full_name,
    role: user.role,
    departmentId: user.department_id || null,
    departmentName: department?.department_name || '',
    phone: user.phone || '',
    email: user.email || '',
    avatarUrl: user.avatar_url || '',
  };
}

function getAcademicDepartmentId(req) {
  if (req.user?.role !== 'academic_admin') {
    return null;
  }
  const departmentId = Number(req.user.departmentId);
  return Number.isInteger(departmentId) ? departmentId : NaN;
}

function requireAcademicDepartment(req, res) {
  const departmentId = getAcademicDepartmentId(req);
  if (Number.isNaN(departmentId)) {
    res.status(403).json({ message: 'Academic administrator department is not configured.' });
    return null;
  }
  return departmentId;
}

function canUseDepartment(req, departmentId) {
  const scopedDepartmentId = getAcademicDepartmentId(req);
  return scopedDepartmentId === null || Number(departmentId) === scopedDepartmentId;
}

function isEnrollmentInDepartment(enrollment, departmentId) {
  const student = getStudentById(enrollment.student_id);
  const course = getCourseById(enrollment.course_id);
  return Number(student?.department_id) === Number(departmentId) && Number(course?.department_id) === Number(departmentId);
}

function isStudentEnrolledWithTeacher(studentId, teacherUserId) {
  return store.state.enrollments.some((enrollment) => {
    if (Number(enrollment.student_id) !== Number(studentId)) {
      return false;
    }
    const assignment = enrollment.assignment_id ? getAssignmentById(enrollment.assignment_id) : null;
    const teacher = assignment ? getTeacherById(assignment.teacher_id) : null;
    return Number(teacher?.user_id) === Number(teacherUserId);
  });
}

function normalizeOptionalText(value) {
  const normalized = normalizeText(value);
  return normalized || null;
}

function batchResponse(results) {
  return {
    summary: {
      total: results.length,
      success: results.filter((item) => item.success).length,
      failed: results.filter((item) => !item.success).length,
    },
    results,
  };
}

function ensureBatchRecords(req, res) {
  const records = Array.isArray(req.body?.records) ? req.body.records : [];
  if (records.length === 0) {
    res.status(400).json({ message: 'Batch records are required.' });
    return null;
  }
  if (records.length > 500) {
    res.status(400).json({ message: 'A batch can contain at most 500 records.' });
    return null;
  }
  return records;
}

function createMockTeacher(record) {
  const teacherNo = normalizeText(record.teacherNo);
  const username = normalizeText(record.username) || teacherNo;
  const password = String(record.password || '').trim() || teacherNo;
  const fullName = normalizeText(record.fullName);
  const departmentId = record.departmentId ? Number(record.departmentId) : null;
  const status = normalizeText(record.status) || 'active';

  if (!username || !password || !fullName || !teacherNo) {
    throw new Error('Required teacher fields are missing.');
  }
  if (!['active', 'disabled'].includes(status)) {
    throw new Error('Status is invalid.');
  }
  if (departmentId !== null && !getDepartmentById(departmentId)) {
    throw new Error('Department does not exist.');
  }
  if (store.state.users.some((item) => item.username === username)) {
    throw new Error('Username already exists.');
  }
  if (store.state.teachers.some((item) => item.teacher_no === teacherNo)) {
    throw new Error('Teacher number already exists.');
  }

  const user = {
    user_id: store.nextId('users', 'user_id'),
    username,
    password_hash: sha256(password),
    full_name: fullName,
    role: 'teacher',
    department_id: null,
    phone: normalizeOptionalText(record.phone),
    email: normalizeOptionalText(record.email),
    status,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  const teacher = {
    teacher_id: store.nextId('teachers', 'teacher_id'),
    user_id: user.user_id,
    teacher_no: teacherNo,
    department_id: departmentId,
    title: normalizeOptionalText(record.title),
    hire_date: normalizeOptionalText(record.hireDate),
    expertise: normalizeOptionalText(record.expertise),
  };

  store.state.users.push(user);
  store.state.teachers.push(teacher);
  return { id: teacher.teacher_id, code: teacher.teacher_no, name: user.full_name };
}

function createMockStudent(record) {
  const studentNo = normalizeText(record.studentNo);
  const username = normalizeText(record.username) || studentNo;
  const password = String(record.password || '').trim() || studentNo;
  const fullName = normalizeText(record.fullName);
  const departmentId = record.departmentId ? Number(record.departmentId) : null;
  const major = normalizeText(record.major);
  const className = normalizeText(record.className);
  const enrollmentYear = Number(record.enrollmentYear);
  const status = normalizeText(record.status) || 'active';

  if (!username || !password || !fullName || !studentNo || !major || !className) {
    throw new Error('Required student fields are missing.');
  }
  if (!Number.isInteger(enrollmentYear) || enrollmentYear < 2000 || enrollmentYear > 2100) {
    throw new Error('Enrollment year is invalid.');
  }
  if (!['active', 'disabled'].includes(status)) {
    throw new Error('Status is invalid.');
  }
  if (departmentId !== null && !getDepartmentById(departmentId)) {
    throw new Error('Department does not exist.');
  }
  if (store.state.users.some((item) => item.username === username)) {
    throw new Error('Username already exists.');
  }
  if (store.state.students.some((item) => item.student_no === studentNo)) {
    throw new Error('Student number already exists.');
  }

  const user = {
    user_id: store.nextId('users', 'user_id'),
    username,
    password_hash: sha256(password),
    full_name: fullName,
    role: 'student',
    department_id: null,
    phone: normalizeOptionalText(record.phone),
    email: normalizeOptionalText(record.email),
    status,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  const student = {
    student_id: store.nextId('students', 'student_id'),
    user_id: user.user_id,
    student_no: studentNo,
    department_id: departmentId,
    major,
    class_name: className,
    enrollment_year: enrollmentYear,
    gender: normalizeOptionalText(record.gender),
    birth_date: normalizeOptionalText(record.birthDate),
  };

  store.state.users.push(user);
  store.state.students.push(student);
  return { id: student.student_id, code: student.student_no, name: user.full_name };
}

function createMockEnrollment(record) {
  const studentId = record.studentId ? Number(record.studentId) : getStudentByNo(record.studentNo)?.student_id;
  const courseId = record.courseId ? Number(record.courseId) : store.state.courses.find((item) => item.course_code === record.courseCode)?.course_id;
  const assignmentId = record.assignmentId ? Number(record.assignmentId) : null;
  const status = normalizeText(record.status) || 'enrolled';

  if (!getStudentById(studentId)) {
    throw new Error('Student does not exist.');
  }
  if (!getCourseById(courseId)) {
    throw new Error('Course does not exist.');
  }
  if (!['enrolled', 'completed', 'dropped'].includes(status)) {
    throw new Error('Enrollment status is invalid.');
  }
  if (assignmentId) {
    const assignment = getAssignmentById(assignmentId);
    if (!assignment) {
      throw new Error('Teaching assignment does not exist.');
    }
    if (Number(assignment.course_id) !== Number(courseId)) {
      throw new Error('Teaching assignment does not belong to the selected course.');
    }
  }
  if (store.state.enrollments.some((item) => item.course_id === courseId && item.student_id === studentId)) {
    throw new Error('Student is already enrolled in this course.');
  }

  const course = getCourseById(courseId);
  const selectedCount = store.state.enrollments.filter((item) => item.course_id === courseId && item.status !== 'dropped').length;
  if (course && selectedCount >= Number(course.capacity)) {
    throw new Error('Course capacity has been reached.');
  }

  const enrollment = {
    enrollment_id: store.nextId('enrollments', 'enrollment_id'),
    course_id: courseId,
    student_id: studentId,
    assignment_id: assignmentId,
    enroll_date: record.enrollDate || new Date().toISOString().slice(0, 10),
    score: null,
    grade_point: null,
    status,
  };
  store.state.enrollments.push(enrollment);
  return enrollment;
}

function getStudentByNo(studentNo) {
  return store.state.students.find((item) => item.student_no === normalizeText(studentNo)) || null;
}

router.post('/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  const user = store.state.users.find((item) => item.username === username);
  if (!user || sha256(password) !== user.password_hash) {
    return res.status(401).json({ message: 'Incorrect username or password.' });
  }
  if (user.status !== 'active') {
    return res.status(403).json({ message: 'This account is disabled.' });
  }

  const token = jwt.sign(
    {
      userId: user.user_id,
      username: user.username,
      fullName: user.full_name,
      role: user.role,
      departmentId: user.department_id || null,
    },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return res.json({
    token,
    user: buildAuthUser(user),
  });
});

router.post('/auth/register', (req, res) => {
  const { role, username, password, fullName, teacherNo, studentNo, phone, email } = req.body;

  const normalizedRole = String(role || '').trim();
  const normalizedUsername = String(username || '').trim();
  const normalizedPassword = String(password || '');
  const normalizedFullName = String(fullName || '').trim();
  const normalizedTeacherNo = String(teacherNo || '').trim();
  const normalizedStudentNo = String(studentNo || '').trim();

  if (!['teacher', 'student'].includes(normalizedRole)) {
    return res.status(400).json({ message: 'Registration role must be teacher or student.' });
  }
  if (!normalizedUsername || !normalizedPassword || !normalizedFullName) {
    return res.status(400).json({ message: 'Required registration fields are missing.' });
  }

  if (normalizedRole === 'teacher') {
    if (!normalizedTeacherNo) {
      return res.status(400).json({ message: 'Teacher number is required.' });
    }
  } else {
    if (!normalizedStudentNo) {
      return res.status(400).json({ message: 'Student number is required.' });
    }
  }

  const rosterItem =
    normalizedRole === 'teacher'
      ? store.state.teachers.find((item) => item.teacher_no === normalizedTeacherNo)
      : store.state.students.find((item) => item.student_no === normalizedStudentNo);
  const rosterUser = rosterItem ? getUserById(rosterItem.user_id) : null;
  const rosterMessage =
    normalizedRole === 'teacher' ? 'This teacher is not on the roster.' : 'This student is not on the roster.';

  if (!rosterUser || normalizeRosterName(rosterUser.full_name) !== normalizeRosterName(normalizedFullName)) {
    return res.status(400).json({ message: rosterMessage });
  }

  if (store.state.users.some((item) => item.user_id !== rosterUser.user_id && item.username === normalizedUsername)) {
    return res.status(400).json({ message: 'Username already exists.' });
  }

  rosterUser.username = normalizedUsername;
  rosterUser.password_hash = sha256(normalizedPassword);
  rosterUser.phone = phone || rosterUser.phone || null;
  rosterUser.email = email || rosterUser.email || null;
  rosterUser.status = 'active';
  rosterUser.updated_at = new Date().toISOString();

  return res.status(201).json({
    message: `${normalizedRole === 'teacher' ? 'Teacher' : 'Student'} registration successful. Please sign in.`,
    user: buildAuthUser(rosterUser),
  });
});

router.get('/auth/me', authenticateToken, (req, res) => {
  const user = getUserById(req.user.userId);
  if (!user) {
    return res.status(404).json({ message: 'User does not exist.' });
  }
  return res.json({ user: buildAuthUser(user) });
});

router.put('/auth/me', authenticateToken, (req, res) => {
  const user = getUserById(req.user.userId);
  if (!user) {
    return res.status(404).json({ message: 'User does not exist.' });
  }

  const { fullName, password, phone, email, avatarUrl } = req.body;
  const normalizedFullName = normalizeText(fullName);
  const normalizedPassword = String(password || '').trim();

  if (!normalizedFullName && !normalizedPassword && phone === undefined && email === undefined && avatarUrl === undefined) {
    return res.status(400).json({ message: 'No profile fields were provided.' });
  }

  try {
    if (normalizedFullName) {
      user.full_name = normalizedFullName;
    }
    if (normalizedPassword) {
      user.password_hash = sha256(normalizedPassword);
    }
    if (phone !== undefined) {
      user.phone = normalizeText(phone) || null;
    }
    if (email !== undefined) {
      user.email = normalizeText(email) || null;
    }
    if (avatarUrl !== undefined) {
      user.avatar_url = normalizeAvatarUrl(avatarUrl);
    }
    user.updated_at = new Date().toISOString();
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }

  const token = jwt.sign(
    {
      userId: user.user_id,
      username: user.username,
      fullName: user.full_name,
      role: user.role,
      departmentId: user.department_id || null,
    },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return res.json({ token, user: buildAuthUser(user) });
});

router.get('/dashboard', authenticateToken, (req, res) => {
  const departmentId = req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : null;
  if (departmentId === null && req.user.role === 'academic_admin') {
    return;
  }
  const students =
    departmentId === null ? store.state.students : store.state.students.filter((item) => Number(item.department_id) === departmentId);
  const teachers =
    departmentId === null ? store.state.teachers : store.state.teachers.filter((item) => Number(item.department_id) === departmentId);
  const courses =
    departmentId === null ? store.state.courses : store.state.courses.filter((item) => Number(item.department_id) === departmentId);
  const enrollments =
    departmentId === null ? store.state.enrollments : store.state.enrollments.filter((item) => isEnrollmentInDepartment(item, departmentId));
  const users =
    departmentId === null
      ? store.state.users
      : store.state.users.filter(
          (item) =>
            Number(item.department_id) === departmentId ||
            teachers.some((teacher) => teacher.user_id === item.user_id) ||
            students.some((student) => student.user_id === item.user_id)
        );
  const scores = enrollments.map((item) => item.score).filter((item) => item !== null && item !== undefined);
  const avg = scores.length ? Number((scores.reduce((sum, item) => sum + Number(item), 0) / scores.length).toFixed(2)) : null;
  const max = scores.length ? Math.max(...scores) : null;
  const min = scores.length ? Math.min(...scores) : null;

  res.json({
    summary: {
      user_count: users.length,
      student_count: students.length,
      teacher_count: teachers.length,
      course_count: courses.length,
      enrollment_count: enrollments.length,
      department_count: departmentId === null ? store.state.departments.length : 1,
    },
    scoreStats: {
      avg_score: avg,
      max_score: max,
      min_score: min,
    },
    recentEnrollments: enrollments
      .slice()
      .sort((a, b) => String(b.enroll_date).localeCompare(String(a.enroll_date)) || b.enrollment_id - a.enrollment_id)
      .slice(0, 5)
      .map(buildEnrollmentRow),
  });
});

router.get('/users', authenticateToken, authorizeRoles('system_admin'), (req, res) => {
  const { keyword = '', role = '' } = req.query;
  const rows = store.state.users
    .filter((item) => (!keyword || like(item.username, keyword) || like(item.full_name, keyword)) && (!role || item.role === role))
    .map(({ password_hash, updated_at, ...rest }) => ({
      ...rest,
      department_name: getDepartmentById(rest.department_id)?.department_name || null,
    }));
  res.json(rows);
});

router.post('/users', authenticateToken, authorizeRoles('system_admin'), (req, res) => {
  const { username, password, fullName, role, departmentId, phone, email, status } = req.body;
  if (!username || !password || !fullName || !role) {
    return res.status(400).json({ message: 'Username, password, full name, and role are required.' });
  }
  const effectiveDepartmentId = role === 'academic_admin' ? Number(departmentId) : null;
  if (role === 'academic_admin' && !getDepartmentById(effectiveDepartmentId)) {
    return res.status(400).json({ message: 'Academic administrator department is required.' });
  }
  if (store.state.users.some((item) => item.username === username)) {
    return res.status(400).json({ message: 'Username already exists.' });
  }
  const user = {
    user_id: store.nextId('users', 'user_id'),
    username,
    password_hash: sha256(password),
    full_name: fullName,
    role,
    department_id: effectiveDepartmentId,
    phone: phone || null,
    email: email || null,
    status: status || 'active',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  store.state.users.push(user);
  const { password_hash, updated_at, ...response } = user;
  response.department_name = getDepartmentById(response.department_id)?.department_name || null;
  res.status(201).json(response);
});

router.put('/users/:id', authenticateToken, authorizeRoles('system_admin'), (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }
  const { username, password, fullName, role, departmentId, phone, email, status } = req.body;
  const effectiveDepartmentId = role === 'academic_admin' ? Number(departmentId) : null;
  if (role === 'academic_admin' && !getDepartmentById(effectiveDepartmentId)) {
    return res.status(400).json({ message: 'Academic administrator department is required.' });
  }
  if (username && store.state.users.some((item) => item.user_id !== user.user_id && item.username === username)) {
    return res.status(400).json({ message: 'Username already exists.' });
  }
  user.username = username ?? user.username;
  user.full_name = fullName ?? user.full_name;
  user.role = role ?? user.role;
  user.department_id = effectiveDepartmentId;
  user.phone = phone || null;
  user.email = email || null;
  user.status = status || 'active';
  user.updated_at = new Date().toISOString();
  if (password) {
    user.password_hash = sha256(password);
  }
  const { password_hash, ...response } = user;
  response.department_name = getDepartmentById(response.department_id)?.department_name || null;
  res.json(response);
});

router.delete('/users/:id', authenticateToken, authorizeRoles('system_admin'), (req, res) => {
  const userId = Number(req.params.id);
  const index = store.state.users.findIndex((item) => item.user_id === userId);
  if (index === -1) {
    return res.status(404).json({ message: 'User not found.' });
  }
  store.state.users.splice(index, 1);
  store.state.teachers = store.state.teachers.filter((item) => item.user_id !== userId);
  store.state.students = store.state.students.filter((item) => item.user_id !== userId);
  res.json({ message: 'User deleted successfully.' });
});

router.get('/departments', authenticateToken, (req, res) => {
  const { keyword = '' } = req.query;
  let rows = store.state.departments.filter(
    (item) => !keyword || like(item.department_code, keyword) || like(item.department_name, keyword)
  );
  if (req.user.role === 'academic_admin') {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    rows = rows.filter((item) => item.department_id === departmentId);
  }
  res.json(rows);
});

router.post('/departments', authenticateToken, authorizeRoles('system_admin'), (req, res) => {
  const { departmentCode, departmentName, officeLocation, officePhone, description } = req.body;
  const row = {
    department_id: store.nextId('departments', 'department_id'),
    department_code: departmentCode,
    department_name: departmentName,
    office_location: officeLocation || null,
    office_phone: officePhone || null,
    description: description || null,
  };
  store.state.departments.push(row);
  res.status(201).json(row);
});

router.put('/departments/:id', authenticateToken, authorizeRoles('system_admin'), (req, res) => {
  const row = getDepartmentById(req.params.id);
  if (!row) {
    return res.status(404).json({ message: 'Department not found.' });
  }
  const { departmentCode, departmentName, officeLocation, officePhone, description } = req.body;
  row.department_code = departmentCode;
  row.department_name = departmentName;
  row.office_location = officeLocation || null;
  row.office_phone = officePhone || null;
  row.description = description || null;
  res.json(row);
});

router.delete('/departments/:id', authenticateToken, authorizeRoles('system_admin'), (req, res) => {
  const id = Number(req.params.id);
  const index = store.state.departments.findIndex((item) => item.department_id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Department not found.' });
  }
  store.state.departments.splice(index, 1);
  res.json({ message: 'Department deleted successfully.' });
});

router.get('/teachers', authenticateToken, (req, res) => {
  const { keyword = '', departmentId = '' } = req.query;
  let rows = store.state.teachers.map(buildTeacherRow).filter(
    (item) =>
      (!keyword || like(item.teacher_no, keyword) || like(item.full_name, keyword)) &&
      (!departmentId || String(item.department_id || '') === String(departmentId))
  );
  if (req.user.role === 'academic_admin') {
    const scopedDepartmentId = requireAcademicDepartment(req, res);
    if (scopedDepartmentId === null) {
      return;
    }
    rows = rows.filter((item) => Number(item.department_id) === scopedDepartmentId);
  } else if (req.user.role === 'teacher') {
    rows = rows.filter((item) => item.user_id === req.user.userId);
  }
  res.json(rows);
});

router.post('/teachers', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), (req, res) => {
  const { username, password, fullName, phone, email, status, teacherNo, departmentId, title, hireDate, expertise } = req.body;
  const normalizedTeacherNo = normalizeText(teacherNo);
  const normalizedUsername = normalizeText(username) || normalizedTeacherNo;
  const normalizedPassword = String(password || '').trim() || normalizedTeacherNo;
  const effectiveDepartmentId = req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : departmentId ? Number(departmentId) : null;
  if (effectiveDepartmentId === null && req.user.role === 'academic_admin') {
    return;
  }
  if (!canUseDepartment(req, departmentId || effectiveDepartmentId)) {
    return res.status(403).json({ message: 'Cannot manage teachers outside your department.' });
  }
  if (!normalizedTeacherNo) {
    return res.status(400).json({ message: 'Teacher number is required.' });
  }
  if (store.state.users.some((item) => item.username === normalizedUsername)) {
    return res.status(400).json({ message: 'Username already exists.' });
  }
  const user = {
    user_id: store.nextId('users', 'user_id'),
    username: normalizedUsername,
    password_hash: sha256(normalizedPassword),
    full_name: fullName,
    role: 'teacher',
    phone: phone || null,
    email: email || null,
    status: status || 'active',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  const teacher = {
    teacher_id: store.nextId('teachers', 'teacher_id'),
    user_id: user.user_id,
    teacher_no: normalizedTeacherNo,
    department_id: effectiveDepartmentId,
    title: title || null,
    hire_date: hireDate || null,
    expertise: expertise || null,
  };
  store.state.users.push(user);
  store.state.teachers.push(teacher);
  res.status(201).json(buildTeacherRow(teacher));
});

router.post('/teachers/batch', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), (req, res) => {
  const records = ensureBatchRecords(req, res);
  if (!records) {
    return;
  }

  const results = records.map((record, index) => {
    try {
      if (req.user.role === 'academic_admin') {
        record.departmentId = requireAcademicDepartment(req, res);
      }
      return { row: index + 1, success: true, ...createMockTeacher(record) };
    } catch (error) {
      return {
        row: index + 1,
        success: false,
        code: normalizeText(record.teacherNo) || normalizeText(record.username) || '-',
        name: normalizeText(record.fullName) || '-',
        message: error.message || 'Import failed.',
      };
    }
  });

  res.status(207).json(batchResponse(results));
});

router.put('/teachers/:id', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), (req, res) => {
  const teacher = getTeacherById(req.params.id);
  if (!teacher) {
    return res.status(404).json({ message: 'Teacher not found.' });
  }
  const user = getUserById(teacher.user_id);
  const { fullName, phone, email, status, teacherNo, departmentId, title, hireDate, expertise } = req.body;
  const effectiveDepartmentId = req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : departmentId ? Number(departmentId) : null;
  if (effectiveDepartmentId === null && req.user.role === 'academic_admin') {
    return;
  }
  if (!canUseDepartment(req, teacher.department_id) || !canUseDepartment(req, departmentId || effectiveDepartmentId)) {
    return res.status(403).json({ message: 'Cannot manage teachers outside your department.' });
  }
  user.full_name = fullName;
  user.phone = phone || null;
  user.email = email || null;
  user.status = status || 'active';
  user.updated_at = new Date().toISOString();
  teacher.teacher_no = teacherNo;
  teacher.department_id = effectiveDepartmentId;
  teacher.title = title || null;
  teacher.hire_date = hireDate || null;
  teacher.expertise = expertise || null;
  res.json(buildTeacherRow(teacher));
});

router.delete('/teachers/:id', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), (req, res) => {
  const teacher = getTeacherById(req.params.id);
  if (!teacher) {
    return res.status(404).json({ message: 'Teacher not found.' });
  }
  if (!canUseDepartment(req, teacher.department_id)) {
    return res.status(403).json({ message: 'Cannot manage teachers outside your department.' });
  }
  store.state.teachers = store.state.teachers.filter((item) => item.teacher_id !== teacher.teacher_id);
  store.state.users = store.state.users.filter((item) => item.user_id !== teacher.user_id);
  store.state.teaching_assignments = store.state.teaching_assignments.filter((item) => item.teacher_id !== teacher.teacher_id);
  res.json({ message: 'Teacher deleted successfully.' });
});

router.get('/students', authenticateToken, (req, res) => {
  const { keyword = '', departmentId = '', className = '' } = req.query;
  let rows = store.state.students.map(buildStudentRow).filter(
    (item) =>
      (!keyword || like(item.student_no, keyword) || like(item.full_name, keyword)) &&
      (!departmentId || String(item.department_id || '') === String(departmentId)) &&
      (!className || like(item.class_name, className))
  );
  if (req.user.role === 'academic_admin') {
    const scopedDepartmentId = requireAcademicDepartment(req, res);
    if (scopedDepartmentId === null) {
      return;
    }
    rows = rows.filter((item) => Number(item.department_id) === scopedDepartmentId);
  } else if (req.user.role === 'student') {
    rows = rows.filter((item) => item.user_id === req.user.userId);
  } else if (req.user.role === 'teacher') {
    rows = rows.filter((item) => isStudentEnrolledWithTeacher(item.student_id, req.user.userId));
  }
  res.json(rows);
});

router.post('/students', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), (req, res) => {
  const { username, password, fullName, phone, email, status, studentNo, departmentId, major, className, enrollmentYear, gender, birthDate } =
    req.body;
  const normalizedStudentNo = normalizeText(studentNo);
  const normalizedUsername = normalizeText(username) || normalizedStudentNo;
  const normalizedPassword = String(password || '').trim() || normalizedStudentNo;
  const effectiveDepartmentId = req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : departmentId ? Number(departmentId) : null;
  if (effectiveDepartmentId === null && req.user.role === 'academic_admin') {
    return;
  }
  if (!canUseDepartment(req, departmentId || effectiveDepartmentId)) {
    return res.status(403).json({ message: 'Cannot manage students outside your department.' });
  }
  if (!normalizedStudentNo) {
    return res.status(400).json({ message: 'Student number is required.' });
  }
  if (store.state.users.some((item) => item.username === normalizedUsername)) {
    return res.status(400).json({ message: 'Username already exists.' });
  }
  const user = {
    user_id: store.nextId('users', 'user_id'),
    username: normalizedUsername,
    password_hash: sha256(normalizedPassword),
    full_name: fullName,
    role: 'student',
    phone: phone || null,
    email: email || null,
    status: status || 'active',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  const student = {
    student_id: store.nextId('students', 'student_id'),
    user_id: user.user_id,
    student_no: normalizedStudentNo,
    department_id: effectiveDepartmentId,
    major,
    class_name: className,
    enrollment_year: Number(enrollmentYear),
    gender: gender || null,
    birth_date: birthDate || null,
  };
  store.state.users.push(user);
  store.state.students.push(student);
  res.status(201).json(buildStudentRow(student));
});

router.post('/students/batch', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), (req, res) => {
  const records = ensureBatchRecords(req, res);
  if (!records) {
    return;
  }

  const results = records.map((record, index) => {
    try {
      if (req.user.role === 'academic_admin') {
        record.departmentId = requireAcademicDepartment(req, res);
      }
      return { row: index + 1, success: true, ...createMockStudent(record) };
    } catch (error) {
      return {
        row: index + 1,
        success: false,
        code: normalizeText(record.studentNo) || normalizeText(record.username) || '-',
        name: normalizeText(record.fullName) || '-',
        message: error.message || 'Import failed.',
      };
    }
  });

  res.status(207).json(batchResponse(results));
});

router.put('/students/:id', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), (req, res) => {
  const student = getStudentById(req.params.id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found.' });
  }
  const user = getUserById(student.user_id);
  const { fullName, phone, email, status, studentNo, departmentId, major, className, enrollmentYear, gender, birthDate } = req.body;
  const effectiveDepartmentId = req.user.role === 'academic_admin' ? requireAcademicDepartment(req, res) : departmentId ? Number(departmentId) : null;
  if (effectiveDepartmentId === null && req.user.role === 'academic_admin') {
    return;
  }
  if (!canUseDepartment(req, student.department_id) || !canUseDepartment(req, departmentId || effectiveDepartmentId)) {
    return res.status(403).json({ message: 'Cannot manage students outside your department.' });
  }
  user.full_name = fullName;
  user.phone = phone || null;
  user.email = email || null;
  user.status = status || 'active';
  user.updated_at = new Date().toISOString();
  student.student_no = studentNo;
  student.department_id = effectiveDepartmentId;
  student.major = major;
  student.class_name = className;
  student.enrollment_year = Number(enrollmentYear);
  student.gender = gender || null;
  student.birth_date = birthDate || null;
  res.json(buildStudentRow(student));
});

router.delete('/students/:id', authenticateToken, authorizeRoles('system_admin', 'academic_admin'), (req, res) => {
  const student = getStudentById(req.params.id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found.' });
  }
  if (!canUseDepartment(req, student.department_id)) {
    return res.status(403).json({ message: 'Cannot manage students outside your department.' });
  }
  store.state.students = store.state.students.filter((item) => item.student_id !== student.student_id);
  store.state.users = store.state.users.filter((item) => item.user_id !== student.user_id);
  store.state.enrollments = store.state.enrollments.filter((item) => item.student_id !== student.student_id);
  res.json({ message: 'Student deleted successfully.' });
});

router.get('/courses', authenticateToken, (req, res) => {
  const { keyword = '', departmentId = '', semester = '' } = req.query;
  let rows = store.state.courses
    .map((item) => ({ ...item, department_name: getDepartmentById(item.department_id)?.department_name || null }))
    .filter(
      (item) =>
        (!keyword || like(item.course_code, keyword) || like(item.course_name, keyword)) &&
        (!departmentId || String(item.department_id || '') === String(departmentId)) &&
        (!semester || item.semester === semester)
    );
  if (req.user.role === 'academic_admin') {
    const scopedDepartmentId = requireAcademicDepartment(req, res);
    if (scopedDepartmentId === null) {
      return;
    }
    rows = rows.filter((item) => Number(item.department_id) === scopedDepartmentId);
  }
  res.json(rows);
});

router.post('/courses', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  const { courseCode, courseName, departmentId, credits, totalHours, capacity, semester, description } = req.body;
  const effectiveDepartmentId = requireAcademicDepartment(req, res);
  if (effectiveDepartmentId === null) {
    return;
  }
  if (!canUseDepartment(req, departmentId || effectiveDepartmentId)) {
    return res.status(403).json({ message: 'Cannot manage courses outside your department.' });
  }
  const row = {
    course_id: store.nextId('courses', 'course_id'),
    course_code: courseCode,
    course_name: courseName,
    department_id: effectiveDepartmentId,
    credits: Number(credits),
    total_hours: Number(totalHours),
    capacity: Number(capacity),
    semester,
    description: description || null,
  };
  store.state.courses.push(row);
  res.status(201).json(row);
});

router.put('/courses/:id', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  const row = getCourseById(req.params.id);
  if (!row) {
    return res.status(404).json({ message: 'Course not found.' });
  }
  const { courseCode, courseName, departmentId, credits, totalHours, capacity, semester, description } = req.body;
  const effectiveDepartmentId = requireAcademicDepartment(req, res);
  if (effectiveDepartmentId === null) {
    return;
  }
  if (!canUseDepartment(req, row.department_id) || !canUseDepartment(req, departmentId || effectiveDepartmentId)) {
    return res.status(403).json({ message: 'Cannot manage courses outside your department.' });
  }
  row.course_code = courseCode;
  row.course_name = courseName;
  row.department_id = effectiveDepartmentId;
  row.credits = Number(credits);
  row.total_hours = Number(totalHours);
  row.capacity = Number(capacity);
  row.semester = semester;
  row.description = description || null;
  res.json(row);
});

router.delete('/courses/:id', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  const id = Number(req.params.id);
  const index = store.state.courses.findIndex((item) => item.course_id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Course not found.' });
  }
  if (!canUseDepartment(req, store.state.courses[index].department_id)) {
    return res.status(403).json({ message: 'Cannot manage courses outside your department.' });
  }
  store.state.courses.splice(index, 1);
  store.state.teaching_assignments = store.state.teaching_assignments.filter((item) => item.course_id !== id);
  store.state.enrollments = store.state.enrollments.filter((item) => item.course_id !== id);
  res.json({ message: 'Course deleted successfully.' });
});

router.get('/assignments', authenticateToken, (req, res) => {
  let rows = store.state.teaching_assignments.map(buildAssignmentRow);
  if (req.user.role === 'teacher') {
    rows = rows.filter((item) => {
      const teacher = getTeacherById(item.teacher_id);
      return teacher?.user_id === req.user.userId;
    });
  } else if (req.user.role === 'academic_admin') {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    rows = rows.filter((item) => {
      const course = getCourseById(item.course_id);
      const teacher = getTeacherById(item.teacher_id);
      return Number(course?.department_id) === departmentId && Number(teacher?.department_id) === departmentId;
    });
  }
  res.json(rows);
});

router.post('/assignments', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  const { courseId, teacherId, academicYear, classroom, scheduleText } = req.body;
  const departmentId = requireAcademicDepartment(req, res);
  if (departmentId === null) {
    return;
  }
  const course = getCourseById(courseId);
  const teacher = getTeacherById(teacherId);
  if (Number(course?.department_id) !== departmentId || Number(teacher?.department_id) !== departmentId) {
    return res.status(403).json({ message: 'Cannot assign courses or teachers outside your department.' });
  }
  const row = {
    assignment_id: store.nextId('teaching_assignments', 'assignment_id'),
    course_id: Number(courseId),
    teacher_id: Number(teacherId),
    academic_year: academicYear,
    classroom: classroom || null,
    schedule_text: scheduleText || null,
  };
  store.state.teaching_assignments.push(row);
  res.status(201).json(row);
});

router.put('/assignments/:id', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  const row = getAssignmentById(req.params.id);
  if (!row) {
    return res.status(404).json({ message: 'Teaching assignment not found.' });
  }
  const { courseId, teacherId, academicYear, classroom, scheduleText } = req.body;
  const departmentId = requireAcademicDepartment(req, res);
  if (departmentId === null) {
    return;
  }
  const oldCourse = getCourseById(row.course_id);
  const course = getCourseById(courseId);
  const teacher = getTeacherById(teacherId);
  if (
    Number(oldCourse?.department_id) !== departmentId ||
    Number(course?.department_id) !== departmentId ||
    Number(teacher?.department_id) !== departmentId
  ) {
    return res.status(403).json({ message: 'Cannot assign courses or teachers outside your department.' });
  }
  row.course_id = Number(courseId);
  row.teacher_id = Number(teacherId);
  row.academic_year = academicYear;
  row.classroom = classroom || null;
  row.schedule_text = scheduleText || null;
  res.json(row);
});

router.delete('/assignments/:id', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  const id = Number(req.params.id);
  const index = store.state.teaching_assignments.findIndex((item) => item.assignment_id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Teaching assignment not found.' });
  }
  const course = getCourseById(store.state.teaching_assignments[index].course_id);
  if (!canUseDepartment(req, course?.department_id)) {
    return res.status(403).json({ message: 'Cannot assign courses or teachers outside your department.' });
  }
  store.state.teaching_assignments.splice(index, 1);
  store.state.enrollments.forEach((item) => {
    if (item.assignment_id === id) {
      item.assignment_id = null;
    }
  });
  res.json({ message: 'Teaching assignment deleted successfully.' });
});

router.get('/enrollments', authenticateToken, (req, res) => {
  const { studentKeyword = '', courseKeyword = '', status = '' } = req.query;
  let rows = store.state.enrollments.map(buildEnrollmentRow).filter(
    (item) =>
      (!studentKeyword || like(item.student_name, studentKeyword) || like(item.student_no, studentKeyword)) &&
      (!courseKeyword || like(item.course_name, courseKeyword) || like(item.course_code, courseKeyword)) &&
      (!status || item.status === status)
  );
  if (req.user.role === 'student') {
    rows = rows.filter((item) => getStudentById(item.student_id)?.user_id === req.user.userId);
  } else if (req.user.role === 'teacher') {
    rows = rows.filter((item) => {
      const assignment = item.assignment_id ? getAssignmentById(item.assignment_id) : null;
      const teacher = assignment ? getTeacherById(assignment.teacher_id) : null;
      return teacher?.user_id === req.user.userId;
    });
  } else if (req.user.role === 'academic_admin') {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    rows = rows.filter((item) => isEnrollmentInDepartment(item, departmentId));
  }
  res.json(rows);
});

router.post('/enrollments', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  const departmentId = requireAcademicDepartment(req, res);
  if (departmentId === null) {
    return;
  }
  const { courseId, studentId } = req.body;
  const course = getCourseById(courseId);
  const student = getStudentById(studentId);
  if (Number(course?.department_id) !== departmentId || Number(student?.department_id) !== departmentId) {
    return res.status(403).json({ message: 'Cannot manage enrollments outside your department.' });
  }
  try {
    const row = createMockEnrollment(req.body);
    res.status(201).json(row);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Request failed.' });
  }
});

router.post('/enrollments/batch', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  let records = Array.isArray(req.body?.records) ? req.body.records : [];
  const className = normalizeText(req.body?.className);

  if (records.length === 0 && className) {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    const students = store.state.students.filter((item) => item.class_name === className && Number(item.department_id) === departmentId);
    if (students.length === 0) {
      return res.status(404).json({ message: 'No students found for this class.' });
    }

    records = students.map((student) => ({
      studentId: student.student_id,
      studentNo: student.student_no,
      courseId: req.body.courseId,
      assignmentId: req.body.assignmentId,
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

  const results = records.map((record, index) => {
    const studentLabel = normalizeText(record.studentNo) || normalizeText(record.studentId) || '-';
    const courseLabel = normalizeText(record.courseCode) || normalizeText(record.courseId) || '-';
    try {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        throw new Error('Academic administrator department is not configured.');
      }
      const student = record.studentId ? getStudentById(record.studentId) : getStudentByNo(record.studentNo);
      const course = record.courseId ? getCourseById(record.courseId) : store.state.courses.find((item) => item.course_code === record.courseCode);
      if (Number(student?.department_id) !== departmentId || Number(course?.department_id) !== departmentId) {
        throw new Error('Cannot manage enrollments outside your department.');
      }
      const enrollment = createMockEnrollment(record);
      return {
        row: index + 1,
        success: true,
        id: enrollment.enrollment_id,
        code: studentLabel,
        name: `${studentLabel} -> ${courseLabel}`,
      };
    } catch (error) {
      return {
        row: index + 1,
        success: false,
        code: studentLabel,
        name: `${studentLabel} -> ${courseLabel}`,
        message: error.message || 'Import failed.',
      };
    }
  });

  res.status(207).json(batchResponse(results));
});

router.put('/enrollments/:id/score', authenticateToken, authorizeRoles('academic_admin', 'teacher'), (req, res) => {
  const row = store.state.enrollments.find((item) => item.enrollment_id === Number(req.params.id));
  if (!row) {
    return res.status(404).json({ message: 'Enrollment not found.' });
  }
  if (req.user.role === 'academic_admin') {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    if (!isEnrollmentInDepartment(row, departmentId)) {
      return res.status(403).json({ message: 'Cannot manage enrollments outside your department.' });
    }
  }
  if (req.user.role === 'teacher') {
    const assignment = row.assignment_id ? getAssignmentById(row.assignment_id) : null;
    const teacher = assignment ? getTeacherById(assignment.teacher_id) : null;
    if (!teacher || teacher.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Teachers can only grade their own assigned courses.' });
    }
  }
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
  row.score = normalizedScore;
  row.grade_point = normalizedGradePoint;
  row.status = normalizedStatus;
  res.json(row);
});

router.delete('/enrollments/:id', authenticateToken, authorizeRoles('academic_admin'), (req, res) => {
  const id = Number(req.params.id);
  const index = store.state.enrollments.findIndex((item) => item.enrollment_id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Enrollment not found.' });
  }
  const departmentId = requireAcademicDepartment(req, res);
  if (departmentId === null) {
    return;
  }
  if (!isEnrollmentInDepartment(store.state.enrollments[index], departmentId)) {
    return res.status(403).json({ message: 'Cannot manage enrollments outside your department.' });
  }
  store.state.enrollments.splice(index, 1);
  res.json({ message: 'Enrollment deleted successfully.' });
});

router.get('/reports/student-scores', authenticateToken, (req, res) => {
  const { keyword = '' } = req.query;
  let rows = store.state.enrollments.map(buildScoreReportRow).filter(
    (item) =>
      !keyword ||
      like(item.student_no, keyword) ||
      like(item.student_name, keyword) ||
      like(item.course_name, keyword)
  );
  if (req.user.role === 'student') {
    rows = rows.filter((item) => item.student_user_id === req.user.userId);
  } else if (req.user.role === 'teacher') {
    rows = rows.filter((item) => item.teacher_user_id === req.user.userId);
  } else if (req.user.role === 'academic_admin') {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    rows = rows.filter((item) => {
      const student = store.state.students.find((candidate) => candidate.student_no === item.student_no);
      const course = store.state.courses.find((candidate) => candidate.course_code === item.course_code);
      return Number(student?.department_id) === departmentId && Number(course?.department_id) === departmentId;
    });
  }
  rows = rows.map(({ teacher_user_id, student_user_id, ...rest }) => rest);
  res.json(rows);
});

router.get('/reports/course-selection', authenticateToken, (req, res) => {
  let courses = store.state.courses;
  if (req.user.role === 'academic_admin') {
    const departmentId = requireAcademicDepartment(req, res);
    if (departmentId === null) {
      return;
    }
    courses = courses.filter((course) => Number(course.department_id) === departmentId);
  }
  const rows = courses.map((course) => ({
    course_code: course.course_code,
    course_name: course.course_name,
    semester: course.semester,
    capacity: course.capacity,
    selected_count: store.state.enrollments.filter((item) => item.course_id === course.course_id && item.status !== 'dropped').length,
  }));
  res.json(rows);
});

router.get('/lookups', authenticateToken, (req, res) => {
  const lookups = getLookups();
  if (req.user.role === 'teacher') {
    return res.json({
      ...lookups,
      students: lookups.students.filter((item) => isStudentEnrolledWithTeacher(item.student_id, req.user.userId)),
      teachers: lookups.teachers.filter((item) => Number(item.user_id) === Number(req.user.userId)),
      courses: lookups.courses.filter((course) =>
        store.state.teaching_assignments.some((assignment) => {
          const teacher = getTeacherById(assignment.teacher_id);
          return Number(assignment.course_id) === Number(course.course_id) && Number(teacher?.user_id) === Number(req.user.userId);
        })
      ),
      assignments: lookups.assignments.filter((item) => {
        const teacher = getTeacherById(item.teacher_id);
        return Number(teacher?.user_id) === Number(req.user.userId);
      }),
    });
  }
  if (req.user.role !== 'academic_admin') {
    return res.json(lookups);
  }
  const departmentId = requireAcademicDepartment(req, res);
  if (departmentId === null) {
    return;
  }
  return res.json({
    departments: lookups.departments.filter((item) => item.department_id === departmentId),
    students: lookups.students.filter((item) => Number(item.department_id) === departmentId),
    teachers: lookups.teachers.filter((item) => Number(item.department_id) === departmentId),
    courses: lookups.courses.filter((item) => Number(item.department_id) === departmentId),
    assignments: lookups.assignments.filter((item) => {
      const course = getCourseById(item.course_id);
      const teacher = getTeacherById(item.teacher_id);
      return Number(course?.department_id) === departmentId && Number(teacher?.department_id) === departmentId;
    }),
  });
});

router.post('/mock/reset', authenticateToken, authorizeRoles('system_admin'), (req, res) => {
  store.reset();
  res.json({ message: 'Mock data reset successfully.' });
});

module.exports = router;
