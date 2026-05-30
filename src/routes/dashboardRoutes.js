const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { getDashboardSummary } = require('../services/dashboardService');
const { requireAcademicDepartment } = require('../utils/departmentScope');

const router = express.Router();

router.get('/', authenticateToken, async (req, res, next) => {
  try {
    if (req.user.role === 'academic_admin' && requireAcademicDepartment(req, res) === null) {
      return;
    }
    const data = await getDashboardSummary(req.user);
    res.json(data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
