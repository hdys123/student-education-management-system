const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { sha256 } = require('../utils/hash');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

function normalizeText(value) {
  return String(value || '').trim();
}

function normalizeRosterName(value) {
  return normalizeText(value).replace(/\s+/g, ' ').toLowerCase();
}

function normalizeOptionalProfileText(value) {
  if (value === undefined) {
    return { provided: false };
  }

  const normalized = normalizeText(value);
  return { provided: true, value: normalized || null };
}

function normalizeAvatarUrl(value) {
  if (value === undefined) {
    return { provided: false };
  }

  const normalized = normalizeText(value);
  if (!normalized) {
    return { provided: true, value: null };
  }

  if (normalized.length > 900000) {
    return { error: 'Avatar image is too large.' };
  }

  if (!/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(normalized)) {
    return { error: 'Avatar image format is invalid.' };
  }

  return { provided: true, value: normalized };
}

function buildAuthUser(user) {
  return {
    userId: user.user_id,
    username: user.username,
    fullName: user.full_name,
    role: user.role,
    departmentId: user.department_id || null,
    departmentName: user.department_name || '',
    phone: user.phone || '',
    email: user.email || '',
    avatarUrl: user.avatar_url || '',
  };
}

async function ensureDepartmentExists(client, departmentId) {
  if (!departmentId && departmentId !== 0) {
    return null;
  }

  const normalizedDepartmentId = Number(departmentId);
  if (!Number.isInteger(normalizedDepartmentId)) {
    return { error: 'Department is invalid.' };
  }

  const departmentResult = await client.query('SELECT 1 FROM departments WHERE department_id = $1', [normalizedDepartmentId]);
  if (departmentResult.rowCount === 0) {
    return { error: 'Department does not exist.' };
  }

  return { value: normalizedDepartmentId };
}

async function ensureUniqueUser(client, username) {
  const existingUser = await client.query('SELECT 1 FROM users WHERE username = $1', [username]);
  if (existingUser.rowCount > 0) {
    return { error: 'Username already exists.' };
  }

  return { value: username };
}

router.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    const result = await db.query(
      `SELECT u.user_id, u.username, u.full_name, u.role, u.department_id, d.department_name, u.phone, u.email, u.avatar_url, u.status, u.password_hash
       FROM users u
       LEFT JOIN departments d ON d.department_id = u.department_id
       WHERE u.username = $1`,
      [username]
    );

    if (result.rowCount === 0) {
      return res.status(401).json({ message: 'Incorrect username or password.' });
    }

    const user = result.rows[0];
    if (user.status !== 'active') {
      return res.status(403).json({ message: 'This account is disabled.' });
    }

    if (sha256(password) !== user.password_hash) {
      return res.status(401).json({ message: 'Incorrect username or password.' });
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
      user: {
        userId: user.user_id,
        username: user.username,
        fullName: user.full_name,
        role: user.role,
        departmentId: user.department_id || null,
        departmentName: user.department_name || '',
        phone: user.phone || '',
        email: user.email || '',
        avatarUrl: user.avatar_url || '',
      },
    });
  } catch (error) {
    return next(error);
  }
});

router.post('/register', async (req, res, next) => {
  const client = await db.pool.connect();
  try {
    const { role, username, password, fullName, teacherNo, studentNo, phone, email } = req.body;

    const normalizedRole = normalizeText(role);
    if (!['teacher', 'student'].includes(normalizedRole)) {
      return res.status(400).json({ message: 'Registration role must be teacher or student.' });
    }

    const normalizedUsername = normalizeText(username);
    const normalizedPassword = String(password || '');
    const normalizedFullName = normalizeText(fullName);
    const normalizedTeacherNo = normalizeText(teacherNo);
    const normalizedStudentNo = normalizeText(studentNo);

    if (!normalizedUsername || !normalizedPassword || !normalizedFullName) {
      return res.status(400).json({ message: 'Required registration fields are missing.' });
    }

    if (normalizedRole === 'teacher' && !normalizedTeacherNo) {
      return res.status(400).json({ message: 'Teacher number is required.' });
    }

    if (normalizedRole === 'student' && !normalizedStudentNo) {
      return res.status(400).json({ message: 'Student number is required.' });
    }

    await client.query('BEGIN');

    const rosterResult =
      normalizedRole === 'teacher'
        ? await client.query(
            `SELECT u.user_id, u.full_name
             FROM teachers t
             JOIN users u ON u.user_id = t.user_id
             WHERE t.teacher_no = $1`,
            [normalizedTeacherNo]
          )
        : await client.query(
            `SELECT u.user_id, u.full_name
             FROM students s
             JOIN users u ON u.user_id = s.user_id
             WHERE s.student_no = $1`,
            [normalizedStudentNo]
          );

    const rosterMessage =
      normalizedRole === 'teacher' ? 'This teacher is not on the roster.' : 'This student is not on the roster.';
    const rosterUser = rosterResult.rows[0];
    if (!rosterUser || normalizeRosterName(rosterUser.full_name) !== normalizeRosterName(normalizedFullName)) {
      await client.query('ROLLBACK');
      return res.status(400).json({ message: rosterMessage });
    }

    const duplicateUsername = await client.query('SELECT 1 FROM users WHERE username = $1 AND user_id <> $2', [
      normalizedUsername,
      rosterUser.user_id,
    ]);
    if (duplicateUsername.rowCount > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ message: 'Username already exists.' });
    }

    const userResult = await client.query(
      `UPDATE users
       SET username = $1,
           password_hash = $2,
           phone = COALESCE($3, phone),
           email = COALESCE($4, email),
           status = 'active'
       WHERE user_id = $5
       RETURNING user_id, username, full_name, role, department_id, phone, email, avatar_url`,
      [
        normalizedUsername,
        sha256(normalizedPassword),
        phone || null,
        email || null,
        rosterUser.user_id,
      ]
    );

    await client.query('COMMIT');

    return res.status(201).json({
      message: `${normalizedRole === 'teacher' ? 'Teacher' : 'Student'} registration successful. Please sign in.`,
      user: buildAuthUser(userResult.rows[0]),
    });
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    return next(error);
  } finally {
    client.release();
  }
});

router.get('/me', authenticateToken, async (req, res, next) => {
  try {
    const result = await db.query(
      `SELECT u.user_id, u.username, u.full_name, u.role, u.department_id, d.department_name, u.phone, u.email, u.avatar_url
       FROM users u
       LEFT JOIN departments d ON d.department_id = u.department_id
       WHERE u.user_id = $1`,
      [req.user.userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'User does not exist.' });
    }

    return res.json({ user: buildAuthUser(result.rows[0]) });
  } catch (error) {
    return next(error);
  }
});

router.put('/me', authenticateToken, async (req, res, next) => {
  const client = await db.pool.connect();
  try {
    const { fullName, password, phone, email, avatarUrl } = req.body;
    const normalizedFullName = normalizeText(fullName);
    const normalizedPassword = String(password || '').trim();
    const normalizedPhone = normalizeOptionalProfileText(phone);
    const normalizedEmail = normalizeOptionalProfileText(email);
    const normalizedAvatar = normalizeAvatarUrl(avatarUrl);

    if (normalizedAvatar.error) {
      return res.status(400).json({ message: normalizedAvatar.error });
    }

    if (
      !normalizedFullName &&
      !normalizedPassword &&
      !normalizedPhone.provided &&
      !normalizedEmail.provided &&
      !normalizedAvatar.provided
    ) {
      return res.status(400).json({ message: 'No profile fields were provided.' });
    }

    await client.query('BEGIN');

    const currentResult = await client.query(
      `SELECT phone, email, avatar_url
       FROM users
       WHERE user_id = $1`,
      [req.user.userId]
    );

    if (currentResult.rowCount === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'User does not exist.' });
    }

    const current = currentResult.rows[0];
    const result = await client.query(
      `UPDATE users
       SET full_name = COALESCE(NULLIF($1, ''), full_name),
           phone = $2,
           email = $3,
           avatar_url = $4,
           password_hash = COALESCE($5, password_hash)
       WHERE user_id = $6
       RETURNING user_id, username, full_name, role, department_id, phone, email, avatar_url`,
      [
        normalizedFullName,
        normalizedPhone.provided ? normalizedPhone.value : current.phone,
        normalizedEmail.provided ? normalizedEmail.value : current.email,
        normalizedAvatar.provided ? normalizedAvatar.value : current.avatar_url,
        normalizedPassword ? sha256(normalizedPassword) : null,
        req.user.userId,
      ]
    );

    const updatedUser = result.rows[0];
    const userResult = await client.query(
      `SELECT u.user_id, u.username, u.full_name, u.role, u.department_id, d.department_name, u.phone, u.email, u.avatar_url
       FROM users u
       LEFT JOIN departments d ON d.department_id = u.department_id
       WHERE u.user_id = $1`,
      [updatedUser.user_id]
    );
    await client.query('COMMIT');

    const user = userResult.rows[0];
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
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    return next(error);
  } finally {
    client.release();
  }
});

module.exports = router;
