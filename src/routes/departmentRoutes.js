const express = require('express');
const db = require('../config/db');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { requireAcademicDepartment } = require('../utils/departmentScope');

const router = express.Router();

router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const { keyword = '' } = req.query;
    const params = [keyword.trim()];
    let query = `SELECT *
       FROM departments
       WHERE ($1 = ''
          OR department_code ILIKE '%' || $1 || '%'
          OR department_name ILIKE '%' || $1 || '%')`;

    if (req.user.role === 'academic_admin') {
      const departmentId = requireAcademicDepartment(req, res);
      if (departmentId === null) {
        return;
      }
      params.push(departmentId);
      query += ' AND department_id = $2';
    }

    query += ' ORDER BY department_id';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, authorizeRoles('system_admin'), async (req, res, next) => {
  try {
    const { departmentCode, departmentName, officeLocation, officePhone, description } = req.body;
    const result = await db.query(
      `INSERT INTO departments (department_code, department_name, office_location, office_phone, description)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [departmentCode, departmentName, officeLocation || null, officePhone || null, description || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, authorizeRoles('system_admin'), async (req, res, next) => {
  try {
    const { id } = req.params;
    const { departmentCode, departmentName, officeLocation, officePhone, description } = req.body;
    const result = await db.query(
      `UPDATE departments
       SET department_code = $1,
           department_name = $2,
           office_location = $3,
           office_phone = $4,
           description = $5
       WHERE department_id = $6
       RETURNING *`,
      [departmentCode, departmentName, officeLocation || null, officePhone || null, description || null, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Department not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', authenticateToken, authorizeRoles('system_admin'), async (req, res, next) => {
  try {
    const result = await db.query('DELETE FROM departments WHERE department_id = $1 RETURNING department_id', [req.params.id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Department not found.' });
    }
    return res.json({ message: 'Department deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
