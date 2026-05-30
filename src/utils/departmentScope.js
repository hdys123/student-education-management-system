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

module.exports = {
  getAcademicDepartmentId,
  requireAcademicDepartment,
  canUseDepartment,
};
