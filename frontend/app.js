const translations = {
  en: {
    'sidebar.project': 'International Campus Platform',
    'sidebar.title': 'Student Education Management',
    'sidebar.text':
      'Bilingual academic operations workspace for students, teachers, and administrative teams across an international campus.',
    'sidebar.environmentEyebrow': 'Campus Environment',
    'sidebar.environmentTitle': 'Prepared for multilingual teaching and administration',
    'sidebar.environmentText':
      'Switch the interface language at any time and use role-based academic workflows.',
    'auth.eyebrow': 'Access',
    'auth.title': 'Enter the academic system',
    'auth.badge': 'Bilingual Campus',
    'auth.loginTab': 'Sign In',
    'auth.registerTab': 'Register',
    'auth.username': 'Username',
    'auth.password': 'Password',
    'auth.usernamePlaceholder': 'Enter username',
    'auth.passwordPlaceholder': 'Enter password',
    'auth.signIn': 'Sign In',
    'register.role': 'Registration Type',
    'register.studentRole': 'Student',
    'register.teacherRole': 'Teacher',
    'register.username': 'Username',
    'register.password': 'Password',
    'register.fullName': 'Full Name',
    'register.department': 'Department',
    'register.phone': 'Phone',
    'register.email': 'Email',
    'register.studentNo': 'Student No',
    'register.major': 'Major',
    'register.className': 'Class',
    'register.enrollmentYear': 'Enrollment Year',
    'register.gender': 'Gender',
    'register.birthDate': 'Birth Date',
    'register.teacherNo': 'Teacher No',
    'register.titleLabel': 'Academic Title',
    'register.hireDate': 'Hire Date',
    'register.expertise': 'Expertise',
    'register.selectDepartment': 'Select department',
    'register.usernamePlaceholder': 'Choose a username',
    'register.passwordPlaceholder': 'Create a login password',
    'register.fullNamePlaceholder': 'Enter your full name',
    'register.phonePlaceholder': 'Optional',
    'register.emailPlaceholder': 'Optional',
    'register.studentNoPlaceholder': 'e.g. S2026008',
    'register.majorPlaceholder': 'e.g. Software Engineering',
    'register.classNamePlaceholder': 'e.g. SE2601',
    'register.genderEmpty': 'Prefer not to say',
    'register.genderMale': 'Male',
    'register.genderFemale': 'Female',
    'register.teacherNoPlaceholder': 'e.g. T2026003',
    'register.titlePlaceholder': 'e.g. Lecturer',
    'register.expertisePlaceholder': 'e.g. Data Systems',
    'register.submitStudent': 'Create Student Account',
    'register.submitTeacher': 'Create Teacher Account',
    'workspace.dashboardEyebrow': 'Dashboard',
    'workspace.role': 'Role',
    'workspace.logout': 'Logout',
    'workspace.profile': 'Account',
    'workspace.navigationEyebrow': 'Navigation',
    'workspace.functionalModules': 'Functional modules',
    'workspace.workspaceEyebrow': 'Workspace',
    'workspace.refresh': 'Refresh Current Module',
    'workspace.welcome': 'Welcome, {name}',
    'roles.system_admin': 'System Admin',
    'roles.academic_admin': 'Academic Admin',
    'roles.teacher': 'Teacher',
    'roles.student': 'Student',
    'modules.dashboard.label': 'Dashboard',
    'modules.dashboard.description': 'View statistics and recent enrollment records available to your role.',
    'modules.users.label': 'User Management',
    'modules.users.description': 'Manage login accounts and permission roles.',
    'modules.departments.label': 'Departments',
    'modules.departments.description': 'View department information; only system admins can edit it.',
    'modules.teachers.label': 'Teachers',
    'modules.teachers.description': 'View teacher profiles; authorized administrators can maintain them.',
    'modules.students.label': 'Students',
    'modules.students.description': 'View student records within your permission scope.',
    'modules.courses.label': 'Courses',
    'modules.courses.description': 'View course information; academic admins can maintain courses for their department.',
    'modules.assignments.label': 'Teaching',
    'modules.assignments.description': 'View teaching assignments; academic admins can maintain them for their department.',
    'modules.enrollments.label': 'Enrollments',
    'modules.enrollments.description': 'Academic admins manage enrollment records; teachers can grade their own classes.',
    'modules.reports.label': 'Reports',
    'modules.reports.description': 'Query scores and course selection statistics within your permission scope.',
    'metrics.users': 'Users',
    'metrics.students': 'Students',
    'metrics.teachers': 'Teachers',
    'metrics.courses': 'Courses',
    'metrics.enrollments': 'Enrollments',
    'metrics.departments': 'Departments',
    'messages.loading': 'Loading data...',
    'messages.requestFailed': 'Request failed.',
    'messages.networkFailed': 'Network error. Please check whether the service is running.',
    'messages.sessionExpired': 'Your session has expired. Please sign in again.',
    'messages.confirmDeletion': 'Confirm deletion?',
    'messages.saving': 'Saving...',
    'messages.saved': 'Saved successfully.',
    'messages.deleted': 'Deleted successfully.',
    'messages.publicDepartmentsFailed': 'Unable to load department list.',
    'messages.registerSuccessStudent': 'Student registration successful. Please sign in.',
    'messages.registerSuccessTeacher': 'Teacher registration successful. Please sign in.',
    'common.all': 'All',
    'common.keyword': 'Keyword',
    'common.department': 'Department',
    'common.class': 'Class',
    'common.search': 'Search',
    'common.actions': 'Actions',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.save': 'Save',
    'common.closeForm': 'Close Form',
    'common.import': 'Import',
    'common.exportCsv': 'Export CSV',
    'common.status': 'Status',
    'common.row': 'Row',
    'common.records': '{count} records',
    'common.code': 'Code',
    'common.name': 'Name',
    'common.message': 'Message',
    'common.ok': 'OK',
    'common.failed': 'Failed',
    'common.active': 'active',
    'common.disabled': 'disabled',
    'status.enrolled': 'enrolled',
    'status.completed': 'completed',
    'status.dropped': 'dropped',
    'common.male': 'Male',
    'common.female': 'Female',
    'batch.operation': 'Batch Operation',
    'batch.file': 'CSV / TSV File',
    'batch.preview': 'Import Data Preview',
    'batch.result': 'Import Result',
    'batch.resultTitle': '{success} succeeded, {failed} failed',
    'batch.resultNotice': 'Total records: {total}. Failed rows can be corrected and imported again.',
    'batch.noResult': 'No import result returned.',
    'batch.dataRequired': 'Import data is required.',
    'batch.csvRequired': 'CSV import data must include a header row and at least one data row.',
    'departments.create': 'Create Department',
    'departments.edit': 'Edit Department',
    'departments.empty': 'No department records found.',
    'departments.keywordPlaceholder': 'Department code or name',
    'teachers.create': 'Create Teacher',
    'teachers.edit': 'Edit Teacher',
    'teachers.batchImport': 'Batch Import',
    'teachers.batchTitle': 'Batch Import Teachers',
    'teachers.batchDescription': 'Paste JSON records, CSV/TSV text, or select a CSV/TSV file. If username or password is omitted, the system uses teacherNo as the initial account and password.',
    'teachers.empty': 'No teacher records found.',
    'teachers.keywordPlaceholder': 'Teacher no or name',
    'students.create': 'Create Student',
    'students.edit': 'Edit Student',
    'students.batchImport': 'Batch Import',
    'students.batchTitle': 'Batch Import Students',
    'students.batchDescription': 'Paste JSON records, CSV/TSV text, or select a CSV/TSV file. If username or password is omitted, the system uses studentNo as the initial account and password.',
    'students.empty': 'No student records found.',
    'students.keywordPlaceholder': 'Student no or name',
    'students.classPlaceholder': 'e.g. SE2401',
    'users.create': 'Create User',
    'users.edit': 'Edit User',
    'courses.create': 'Create Course',
    'courses.edit': 'Edit Course',
    'assignments.create': 'Create Assignment',
    'assignments.edit': 'Edit Teaching Assignment',
    'enrollments.create': 'Create Enrollment',
    'enrollments.enrollClass': 'Enroll Class',
    'enrollments.batchTitle': 'Enroll a Class',
    'enrollments.batchNotice': 'Enter a class name exactly as it appears in student records, then select the target course and optional teaching assignment.',
    'profile.title': 'Account Settings',
    'profile.description': 'Update your display name and password here. Changes take effect after the new token is saved.',
    'dashboard.noRecentEnrollments': 'No recent enrollment records.',
    'users.empty': 'No user records found.',
    'courses.empty': 'No course records found.',
    'assignments.empty': 'No teaching assignments found.',
    'enrollments.empty': 'No enrollment records found.',
    'reports.noScores': 'No score records found.',
    'reports.noStats': 'No statistics found.',
    'common.none': 'None',
    'common.grade': 'Grade',
    'common.student': 'Student',
    'common.teacher': 'Teacher',
    'common.course': 'Course',
    'common.assignment': 'Assignment',
    'sidebar.expand': 'Expand sidebar',
    'sidebar.collapse': 'Collapse sidebar',
    'table.id': 'ID',
    'table.departmentId': 'Department ID',
    'table.departmentCode': 'Department Code',
    'table.departmentName': 'Department Name',
    'table.code': 'Code',
    'table.location': 'Location',
    'table.phone': 'Phone',
    'table.description': 'Description',
    'table.officeLocation': 'Office Location',
    'table.officePhone': 'Office Phone',
    'table.teacherId': 'Teacher ID',
    'table.teacherNo': 'Teacher No',
    'table.studentId': 'Student ID',
    'table.studentNo': 'Student No',
    'table.fullName': 'Full Name',
    'table.username': 'Username',
    'table.title': 'Title',
    'table.hireDate': 'Hire Date',
    'table.expertise': 'Expertise',
    'table.email': 'Email',
    'table.major': 'Major',
    'table.class': 'Class',
    'table.enrollmentYear': 'Enrollment Year',
    'table.year': 'Year',
    'table.gender': 'Gender',
    'table.birthDate': 'Birth Date',
    'table.studentName': 'Student Name',
    'table.course': 'Course',
    'table.courseCode': 'Course Code',
    'table.courseName': 'Course Name',
    'table.role': 'Role',
    'table.credits': 'Credits',
    'table.hours': 'Hours',
    'table.capacity': 'Capacity',
    'table.semester': 'Semester',
    'table.academicYear': 'Academic Year',
    'table.classroom': 'Classroom',
    'table.schedule': 'Schedule',
    'table.score': 'Score',
    'table.enrollDate': 'Enroll Date',
    'table.gradePoint': 'Grade Point',
    'table.selectedCount': 'Selected Count',
    'table.totalHours': 'Total Hours',
    'dashboard.averageScore': 'Average score',
    'dashboard.highestScore': 'Highest',
    'dashboard.lowestScore': 'Lowest',
    'users.keywordPlaceholder': 'Username or full name',
    'courses.keywordPlaceholder': 'Course code or name',
    'courses.semesterPlaceholder': 'e.g. 2025-2026-2',
    'enrollments.studentPlaceholder': 'Student no or name',
    'enrollments.coursePlaceholder': 'Course code or name',
    'teachers.defaultPasswordHint': 'Defaults to teacher no if empty',
    'students.defaultPasswordHint': 'Defaults to student no if empty',
    'reports.notice': 'Reports show score details and course selection statistics available to your role.',
    'reports.scoreTitle': 'Student Score Report',
    'reports.selectionTitle': 'Course Selection Statistics',
    'enrollments.gradeTitle': 'Grade Enrollment #{id}',
  },
  zh: {
    'sidebar.project': '国际校区平台',
    'sidebar.title': '学生教务管理系统',
    'sidebar.text': '面向国际校区学生、教师与行政团队的双语教务工作台。',
    'sidebar.environmentEyebrow': '校区环境',
    'sidebar.environmentTitle': '适配多语言教学与行政管理场景',
    'sidebar.environmentText': '可随时切换中英界面，并支持教师与学生自助注册入驻。',
    'auth.eyebrow': '系统访问',
    'auth.title': '进入教务系统',
    'auth.badge': '双语校区',
    'auth.loginTab': '登录',
    'auth.registerTab': '注册',
    'auth.username': '用户名',
    'auth.password': '密码',
    'auth.usernamePlaceholder': '请输入用户名',
    'auth.passwordPlaceholder': '请输入密码',
    'auth.signIn': '登录',
    'register.role': '注册身份',
    'register.studentRole': '学生',
    'register.teacherRole': '教师',
    'register.username': '用户名',
    'register.password': '密码',
    'register.fullName': '姓名',
    'register.department': '院系',
    'register.phone': '电话',
    'register.email': '邮箱',
    'register.studentNo': '学号',
    'register.major': '专业',
    'register.className': '班级',
    'register.enrollmentYear': '入学年份',
    'register.gender': '性别',
    'register.birthDate': '出生日期',
    'register.teacherNo': '教师编号',
    'register.titleLabel': '职称',
    'register.hireDate': '入职日期',
    'register.expertise': '研究方向',
    'register.selectDepartment': '请选择院系',
    'register.usernamePlaceholder': '请设置用户名',
    'register.passwordPlaceholder': '请设置密码',
    'register.fullNamePlaceholder': '请输入真实姓名',
    'register.phonePlaceholder': '选填',
    'register.emailPlaceholder': '选填',
    'register.studentNoPlaceholder': '例如 S2026008',
    'register.majorPlaceholder': '例如 软件工程',
    'register.classNamePlaceholder': '例如 SE2601',
    'register.genderEmpty': '不便透露',
    'register.genderMale': '男',
    'register.genderFemale': '女',
    'register.teacherNoPlaceholder': '例如 T2026003',
    'register.titlePlaceholder': '例如 讲师',
    'register.expertisePlaceholder': '例如 数据系统',
    'register.submitStudent': '创建学生账号',
    'register.submitTeacher': '创建教师账号',
    'workspace.dashboardEyebrow': '总览',
    'workspace.role': '角色',
    'workspace.logout': '退出登录',
    'workspace.profile': '账号设置',
    'workspace.navigationEyebrow': '导航',
    'workspace.functionalModules': '功能模块',
    'workspace.workspaceEyebrow': '工作区',
    'workspace.refresh': '刷新当前模块',
    'workspace.welcome': '欢迎，{name}',
    'roles.system_admin': '系统管理员',
    'roles.academic_admin': '教务管理员',
    'roles.teacher': '教师',
    'roles.student': '学生',
    'modules.dashboard.label': '总览',
    'modules.dashboard.description': '查看系统统计概览与最近选课记录。',
    'modules.users.label': '用户管理',
    'modules.users.description': '管理登录账号与权限角色。',
    'modules.departments.label': '院系管理',
    'modules.departments.description': '维护院系信息与办公联系方式。',
    'modules.teachers.label': '教师管理',
    'modules.teachers.description': '维护教师档案与所属院系信息。',
    'modules.students.label': '学生管理',
    'modules.students.description': '维护学生学籍信息与班级资料。',
    'modules.courses.label': '课程管理',
    'modules.courses.description': '维护课程信息、容量与开课学期。',
    'modules.assignments.label': '教学安排',
    'modules.assignments.description': '维护课程任课安排、教室与上课时间。',
    'modules.enrollments.label': '选课管理',
    'modules.enrollments.description': '管理选课、修读状态与成绩录入。',
    'modules.reports.label': '报表查询',
    'modules.reports.description': '查询学生成绩与课程选课统计。',
    'metrics.users': '用户数',
    'metrics.students': '学生数',
    'metrics.teachers': '教师数',
    'metrics.courses': '课程数',
    'metrics.enrollments': '选课数',
    'metrics.departments': '院系数',
    'messages.loading': '正在加载数据...',
    'messages.requestFailed': '请求失败。',
    'messages.confirmDeletion': '确认删除吗？',
    'messages.publicDepartmentsFailed': '院系列表加载失败。',
    'messages.registerSuccessStudent': '学生注册成功，请登录。',
    'messages.registerSuccessTeacher': '教师注册成功，请登录。',
    'common.all': '全部',
    'common.keyword': '关键词',
    'common.department': '院系',
    'common.class': '班级',
    'common.search': '搜索',
    'common.actions': '操作',
    'common.edit': '编辑',
    'common.delete': '删除',
    'common.save': '保存',
    'common.closeForm': '关闭表单',
    'common.import': '导入',
    'common.exportCsv': '导出 CSV',
    'common.status': '状态',
    'common.row': '行号',
    'common.code': '编号',
    'common.name': '姓名',
    'common.message': '消息',
    'common.ok': '成功',
    'common.failed': '失败',
    'common.active': '启用',
    'common.disabled': '停用',
    'status.enrolled': '已选',
    'status.completed': '已完成',
    'status.dropped': '已退课',
    'common.male': '男',
    'common.female': '女',
    'batch.operation': '批量操作',
    'batch.file': 'CSV / TSV 文件',
    'batch.preview': '导入数据预览',
    'batch.result': '导入结果',
    'batch.resultTitle': '成功 {success} 条，失败 {failed} 条',
    'batch.resultNotice': '共 {total} 条记录。失败行可修正后重新导入。',
    'batch.noResult': '没有返回导入结果。',
    'batch.dataRequired': '导入数据不能为空。',
    'batch.csvRequired': 'CSV 导入数据必须包含表头和至少一行数据。',
    'departments.create': '新增院系',
    'departments.edit': '编辑院系',
    'departments.empty': '暂无院系记录。',
    'departments.keywordPlaceholder': '院系代码或名称',
    'teachers.create': '新增教师',
    'teachers.edit': '编辑教师',
    'teachers.batchImport': '批量导入',
    'teachers.batchTitle': '批量导入教师',
    'teachers.batchDescription': '可粘贴 JSON、CSV/TSV 文本，或选择 CSV/TSV 文件。若省略 username 或 password，系统会自动使用 teacherNo 作为初始账号和初始密码。',
    'teachers.empty': '暂无教师记录。',
    'teachers.keywordPlaceholder': '教师编号或姓名',
    'students.create': '新增学生',
    'students.edit': '编辑学生',
    'students.batchImport': '批量导入',
    'students.batchTitle': '批量导入学生',
    'students.batchDescription': '可粘贴 JSON、CSV/TSV 文本，或选择 CSV/TSV 文件。若省略 username 或 password，系统会自动使用 studentNo 作为初始账号和初始密码。',
    'students.empty': '暂无学生记录。',
    'students.keywordPlaceholder': '学号或姓名',
    'students.classPlaceholder': '例如 SE2401',
    'users.create': '新增用户',
    'users.edit': '编辑用户',
    'courses.create': '新增课程',
    'courses.edit': '编辑课程',
    'assignments.create': '新增教学安排',
    'assignments.edit': '编辑教学安排',
    'enrollments.create': '新增选课',
    'enrollments.enrollClass': '班级批量选课',
    'enrollments.batchTitle': '班级批量选课',
    'enrollments.batchNotice': '请输入与学生记录完全一致的班级名称，然后选择目标课程和可选的教学安排。',
    'profile.title': '账号设置',
    'profile.description': '在这里修改账号昵称和密码。保存后会自动使用新令牌。',
    'dashboard.noRecentEnrollments': '暂无最近选课记录。',
    'users.empty': '暂无用户记录。',
    'courses.empty': '暂无课程记录。',
    'assignments.empty': '暂无教学安排。',
    'enrollments.empty': '暂无选课记录。',
    'reports.noScores': '暂无成绩记录。',
    'reports.noStats': '暂无统计数据。',
    'common.none': '无',
    'common.grade': '录入成绩',
    'table.id': 'ID',
    'table.departmentId': '院系 ID',
    'table.departmentCode': '院系代码',
    'table.departmentName': '院系名称',
    'table.code': '代码',
    'table.location': '办公地点',
    'table.phone': '电话',
    'table.description': '说明',
    'table.officeLocation': '办公地点',
    'table.officePhone': '办公电话',
    'table.teacherId': '教师 ID',
    'table.teacherNo': '教师编号',
    'table.studentId': '学生 ID',
    'table.studentNo': '学号',
    'table.fullName': '姓名',
    'table.username': '用户名',
    'table.title': '职称',
    'table.hireDate': '入职日期',
    'table.expertise': '研究方向',
    'table.email': '邮箱',
    'table.major': '专业',
    'table.class': '班级',
    'table.enrollmentYear': '入学年份',
    'table.year': '年份',
    'table.gender': '性别',
    'table.birthDate': '出生日期',
    'table.studentName': '学生姓名',
    'table.course': '课程',
    'table.courseCode': '课程代码',
    'table.courseName': '课程名称',
    'table.role': '角色',
    'table.credits': '学分',
    'table.hours': '学时',
    'table.capacity': '容量',
    'table.semester': '学期',
    'table.academicYear': '学年',
    'table.classroom': '教室',
    'table.schedule': '上课时间',
    'table.score': '成绩',
    'table.enrollDate': '选课日期',
    'table.gradePoint': '绩点',
    'table.selectedCount': '已选人数',
  },
};

Object.assign(translations.zh, {
  'sidebar.environmentText': '可随时切换中英界面，并按当前角色处理教务流程。',
  'register.passwordPlaceholder': '请设置登录密码',
  'modules.dashboard.description': '查看当前角色权限范围内的统计概览与最近选课记录。',
  'modules.departments.description': '查看院系信息；只有系统管理员可以修改。',
  'modules.teachers.description': '查看教师档案；有权限的管理员可以维护。',
  'modules.students.description': '查看权限范围内的学生学籍信息。',
  'modules.courses.description': '查看课程信息；教务管理员可维护本学院课程。',
  'modules.assignments.description': '查看教学安排；教务管理员可维护本学院教学安排。',
  'modules.enrollments.description': '教务管理员负责选课记录；教师可为自己课程的学生录入成绩。',
  'modules.reports.description': '查询权限范围内的学生成绩与课程选课统计。',
  'messages.networkFailed': '网络异常，请确认服务是否正在运行。',
  'messages.sessionExpired': '登录状态已过期，请重新登录。',
  'messages.saving': '正在保存...',
  'messages.saved': '保存成功。',
  'messages.deleted': '删除成功。',
  'common.student': '学生',
  'common.teacher': '教师',
  'common.course': '课程',
  'common.assignment': '教学安排',
  'common.records': '共 {count} 条记录',
  'sidebar.expand': '展开侧边栏',
  'sidebar.collapse': '收起侧边栏',
  'table.totalHours': '总学时',
  'dashboard.averageScore': '平均分',
  'dashboard.highestScore': '最高分',
  'dashboard.lowestScore': '最低分',
  'users.keywordPlaceholder': '用户名或姓名',
  'courses.keywordPlaceholder': '课程代码或名称',
  'courses.semesterPlaceholder': '例如 2025-2026-2',
  'enrollments.studentPlaceholder': '学号或学生姓名',
  'enrollments.coursePlaceholder': '课程代码或名称',
  'teachers.defaultPasswordHint': '不填写则默认使用教师编号作为初始密码',
  'students.defaultPasswordHint': '不填写则默认使用学号作为初始密码',
  'reports.notice': '报表展示当前角色权限范围内的成绩明细和课程选课统计。',
  'reports.scoreTitle': '学生成绩报表',
  'reports.selectionTitle': '课程选课统计',
  'enrollments.gradeTitle': '录入选课 #{id} 成绩',
});

Object.assign(translations.en, {
  'profile.title': 'Account Settings',
  'profile.description': 'Manage your avatar, display name, contact details, and password.',
  'profile.identity': 'Profile',
  'profile.security': 'Security',
  'profile.avatar': 'Avatar',
  'profile.uploadAvatar': 'Upload Avatar',
  'profile.removeAvatar': 'Remove Avatar',
  'profile.passwordHint': 'Leave blank to keep the current password.',
  'profile.confirmPassword': 'Confirm New Password',
  'profile.passwordMismatch': 'The two password entries do not match.',
  'profile.saveSuccess': 'Profile updated successfully.',
  'profile.avatarTooLarge': 'Avatar image must be smaller than 1 MB.',
  'profile.avatarInvalid': 'Please select a valid image file.',
});

Object.assign(translations.zh, {
  'profile.title': '账号设置',
  'profile.description': '管理头像、昵称、邮箱、电话和密码。',
  'profile.identity': '个人资料',
  'profile.security': '安全设置',
  'profile.avatar': '头像',
  'profile.uploadAvatar': '上传头像',
  'profile.removeAvatar': '移除头像',
  'profile.passwordHint': '不填写则保持当前密码不变。',
  'profile.saveSuccess': '个人信息已更新。',
  'profile.avatarTooLarge': '头像图片必须小于 1 MB。',
  'profile.avatarInvalid': '请选择有效的图片文件。',
});

Object.assign(translations.zh, {
  'profile.confirmPassword': '确认新密码',
  'profile.passwordMismatch': '两次输入的密码不一致。',
});

const apiMessageMap = {
  'Avatar image is too large.': { en: 'Avatar image is too large.', zh: '头像图片过大。' },
  'Avatar image format is invalid.': { en: 'Avatar image format is invalid.', zh: '头像格式无效。' },
  'No profile fields were provided.': { en: 'No profile fields were provided.', zh: '请至少填写一项个人信息。' },
  'Student number is required.': { en: 'Student number is required.', zh: '学号不能为空。' },
  'This teacher is not on the roster.': { en: 'This teacher is not on the roster.', zh: '名单上没有这位教师。' },
  'This student is not on the roster.': { en: 'This student is not on the roster.', zh: '名单上没有这位学生。' },
  'Username and password are required.': { en: 'Username and password are required.', zh: '用户名和密码不能为空。' },
  'Incorrect username or password.': { en: 'Incorrect username or password.', zh: '用户名或密码错误。' },
  'This account is disabled.': { en: 'This account is disabled.', zh: '该账号已被停用。' },
  'Registration role must be teacher or student.': { en: 'Registration role must be teacher or student.', zh: '注册身份必须是教师或学生。' },
  'Required registration fields are missing.': { en: 'Required registration fields are missing.', zh: '缺少必填的注册信息。' },
  'Enrollment year is invalid.': { en: 'Enrollment year is invalid.', zh: '入学年份不合法。' },
  'Username already exists.': { en: 'Username already exists.', zh: '用户名已存在。' },
  'Student number already exists.': { en: 'Student number already exists.', zh: '学号已存在。' },
  'Teacher number already exists.': { en: 'Teacher number already exists.', zh: '教师编号已存在。' },
  'Teacher number is required.': { en: 'Teacher number is required.', zh: '教师编号不能为空。' },
  'Department is invalid.': { en: 'Department is invalid.', zh: '院系参数无效。' },
  'Department does not exist.': { en: 'Department does not exist.', zh: '所选院系不存在。' },
  'Student registration successful. Please sign in.': { en: 'Student registration successful. Please sign in.', zh: '学生注册成功，请登录。' },
  'Teacher registration successful. Please sign in.': { en: 'Teacher registration successful. Please sign in.', zh: '教师注册成功，请登录。' },
  'Missing access token.': { en: 'Missing access token.', zh: '缺少访问令牌。' },
  'Invalid or expired token.': { en: 'Invalid or expired token.', zh: '登录状态已失效，请重新登录。' },
  'Request failed.': { en: 'Request failed.', zh: '请求失败。' },
  'Course capacity has been reached.': { en: 'Course capacity has been reached.', zh: '课程容量已满。' },
  'Score must be between 0 and 100.': { en: 'Score must be between 0 and 100.', zh: '成绩必须在 0 到 100 之间。' },
  'Grade point must be between 0 and 5.': { en: 'Grade point must be between 0 and 5.', zh: '绩点必须在 0 到 5 之间。' },
  'A record with the same unique value already exists.': { en: 'A record with the same unique value already exists.', zh: '存在重复的唯一字段，请检查编号、账号或课程代码。' },
  'The selected related record does not exist or is still in use.': { en: 'The selected related record does not exist or is still in use.', zh: '所选关联记录不存在，或该记录仍被业务数据使用。' },
  'Some field values are outside the allowed range.': { en: 'Some field values are outside the allowed range.', zh: '部分字段值不在允许范围内。' },
  'Request parameters are invalid.': { en: 'Request parameters are invalid.', zh: '请求参数无效。' },
  'Username or password is incorrect.': { en: 'Incorrect username or password.', zh: '用户名或密码错误。' },
  'duplicate key value violates unique constraint': { en: 'A record with the same unique value already exists.', zh: '存在重复的唯一字段，请检查编号、账号或课程代码。' },
  'violates foreign key constraint': { en: 'The selected related record does not exist or is already in use.', zh: '所选关联记录不存在，或该记录仍被业务数据使用。' },
  'violates check constraint': { en: 'Some field values are outside the allowed range.', zh: '部分字段值不在允许范围内。' },
};

const state = {
  token: localStorage.getItem('sems_token') || '',
  user: JSON.parse(localStorage.getItem('sems_user') || 'null'),
  activeModule: localStorage.getItem('sems_active_module') || 'dashboard',
  sidebarCollapsed: localStorage.getItem('sems_sidebar_collapsed') === 'true',
  lookups: null,
  publicDepartments: [],
  language: localStorage.getItem('sems_lang') || 'en',
  authMode: 'login',
  registerRole: 'student',
  exportRows: {
    departments: [],
    teachers: [],
    students: [],
  },
};

const elements = {
  pageShell: document.getElementById('page-shell'),
  loginView: document.getElementById('login-view'),
  appView: document.getElementById('app-view'),
  loginForm: document.getElementById('login-form'),
  registerForm: document.getElementById('register-form'),
  loginMessage: document.getElementById('login-message'),
  welcomeText: document.getElementById('welcome-text'),
  roleBadge: document.getElementById('role-badge'),
  topbarAvatar: document.getElementById('topbar-avatar'),
  logoutBtn: document.getElementById('logout-btn'),
  profileBtn: document.getElementById('profile-btn'),
  metricsGrid: document.getElementById('metrics-grid'),
  moduleTabs: document.getElementById('module-tabs'),
  moduleTitle: document.getElementById('module-title'),
  moduleDescription: document.getElementById('module-description'),
  moduleFilters: document.getElementById('module-filters'),
  moduleActions: document.getElementById('module-actions'),
  moduleForm: document.getElementById('module-form'),
  moduleContent: document.getElementById('module-content'),
  refreshBtn: document.getElementById('refresh-btn'),
  sidebarToggle: document.getElementById('sidebar-toggle'),
  languageToggle: document.getElementById('language-toggle'),
  showLoginBtn: document.getElementById('show-login-btn'),
  showRegisterBtn: document.getElementById('show-register-btn'),
  registerDepartmentSelect: document.getElementById('register-department-select'),
  registerSubmitBtn: document.getElementById('register-submit-btn'),
  registerRoleInput: document.querySelector('#register-form input[name="role"]'),
  registerRoleButtons: Array.from(document.querySelectorAll('[data-role-option]')),
  studentFields: document.getElementById('student-fields'),
  teacherFields: document.getElementById('teacher-fields'),
};

const moduleConfig = {
  dashboard: {
    labelKey: 'modules.dashboard.label',
    descriptionKey: 'modules.dashboard.description',
    roles: ['system_admin', 'academic_admin', 'teacher', 'student'],
    loader: loadDashboardModule,
  },
  users: {
    labelKey: 'modules.users.label',
    descriptionKey: 'modules.users.description',
    roles: ['system_admin'],
    loader: loadUsersModule,
  },
  departments: {
    labelKey: 'modules.departments.label',
    descriptionKey: 'modules.departments.description',
    roles: ['system_admin', 'academic_admin'],
    loader: loadDepartmentsModule,
  },
  teachers: {
    labelKey: 'modules.teachers.label',
    descriptionKey: 'modules.teachers.description',
    roles: ['system_admin', 'academic_admin', 'teacher'],
    loader: loadTeachersModule,
  },
  students: {
    labelKey: 'modules.students.label',
    descriptionKey: 'modules.students.description',
    roles: ['system_admin', 'academic_admin', 'teacher', 'student'],
    loader: loadStudentsModule,
  },
  courses: {
    labelKey: 'modules.courses.label',
    descriptionKey: 'modules.courses.description',
    roles: ['academic_admin', 'teacher', 'student'],
    loader: loadCoursesModule,
  },
  assignments: {
    labelKey: 'modules.assignments.label',
    descriptionKey: 'modules.assignments.description',
    roles: ['academic_admin', 'teacher'],
    loader: loadAssignmentsModule,
  },
  enrollments: {
    labelKey: 'modules.enrollments.label',
    descriptionKey: 'modules.enrollments.description',
    roles: ['academic_admin', 'teacher'],
    loader: loadEnrollmentsModule,
  },
  reports: {
    labelKey: 'modules.reports.label',
    descriptionKey: 'modules.reports.description',
    roles: ['system_admin', 'academic_admin', 'teacher', 'student'],
    loader: loadReportsModule,
  },
  profile: {
    labelKey: 'profile.title',
    descriptionKey: 'profile.description',
    roles: ['system_admin', 'academic_admin', 'teacher', 'student'],
    loader: loadProfileModule,
  },
};

const roleNavigation = {
  system_admin: ['dashboard', 'users', 'departments', 'teachers', 'students', 'reports'],
  academic_admin: ['dashboard', 'departments', 'teachers', 'students', 'courses', 'assignments', 'enrollments', 'reports'],
  teacher: ['dashboard', 'teachers', 'students', 'courses', 'assignments', 'enrollments', 'reports'],
  student: ['dashboard', 'students', 'courses', 'reports'],
};

elements.loginForm.addEventListener('submit', handleLogin);
elements.registerForm.addEventListener('submit', handleRegister);
elements.logoutBtn.addEventListener('click', logout);
elements.profileBtn.addEventListener('click', () => renderModule('profile'));
elements.refreshBtn.addEventListener('click', () => renderModule(state.activeModule));
elements.sidebarToggle.addEventListener('click', toggleSidebar);
elements.languageToggle.addEventListener('click', toggleLanguage);
elements.showLoginBtn.addEventListener('click', () => setAuthMode('login'));
elements.showRegisterBtn.addEventListener('click', () => setAuthMode('register'));
elements.registerRoleButtons.forEach((button) => {
  button.addEventListener('click', () => setRegisterRole(button.dataset.roleOption));
});

initialize();

async function initialize() {
  applySidebarState();
  applyTranslations();
  setAuthMode(state.authMode);
  setRegisterRole(state.registerRole);

  if (state.token && state.user) {
    showApp();
    try {
      await bootstrapApp();
    } catch (error) {
      console.warn(error);
      logout();
    }
  } else {
    showLogin();
    await loadPublicDepartments();
  }
}

function t(key, vars = {}) {
  const dictionary = translations[state.language] || translations.en;
  const fallback = translations.en[key] || key;
  const template = dictionary[key] || fallback;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ''));
}

function localizeApiMessage(message) {
  const text = message || t('messages.requestFailed');
  const exact = apiMessageMap[text]?.[state.language];
  if (exact) {
    return exact;
  }

  const partialKey = Object.keys(apiMessageMap).find((key) => text.includes(key));
  return partialKey ? apiMessageMap[partialKey][state.language] : text;
}

function applyTranslations() {
  document.documentElement.lang = state.language === 'zh' ? 'zh-CN' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  elements.languageToggle.textContent = state.language === 'en' ? '中文' : 'English';
  applySidebarState();
  updateRegisterSubmitLabel();

  if (state.user) {
    updateTopbarUser();
  }

  populateRegisterDepartments();

  if (state.user) {
    renderTabs();
    const currentModule = moduleConfig[state.activeModule];
    if (currentModule) {
      elements.moduleTitle.textContent = t(currentModule.labelKey);
      elements.moduleDescription.textContent = t(currentModule.descriptionKey);
    }
  }
}

function updateTopbarUser() {
  if (!state.user) {
    return;
  }

  elements.welcomeText.textContent = t('workspace.welcome', { name: state.user.fullName });
  elements.roleBadge.textContent = t(`roles.${state.user.role}`);
  if (elements.topbarAvatar) {
    elements.topbarAvatar.src = state.user.avatarUrl || defaultAvatarDataUrl(state.user.fullName || state.user.username);
  }
}

function applySidebarState() {
  elements.pageShell.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
  elements.sidebarToggle.setAttribute(
    'aria-label',
    state.sidebarCollapsed ? t('sidebar.expand') : t('sidebar.collapse')
  );
}

function toggleSidebar() {
  state.sidebarCollapsed = !state.sidebarCollapsed;
  localStorage.setItem('sems_sidebar_collapsed', String(state.sidebarCollapsed));
  applySidebarState();
}

function persistSession(token, user) {
  state.token = token;
  state.user = user;
  localStorage.setItem('sems_token', state.token);
  localStorage.setItem('sems_user', JSON.stringify(state.user));
  updateTopbarUser();
}

function clearSession() {
  state.token = '';
  state.user = null;
  state.lookups = null;
  localStorage.removeItem('sems_token');
  localStorage.removeItem('sems_user');
}

function expireSession() {
  clearSession();
  showLogin();
  setAuthMode('login');
  setAuthMessage(t('messages.sessionExpired'));
  loadPublicDepartments();
}

function toggleLanguage() {
  state.language = state.language === 'en' ? 'zh' : 'en';
  localStorage.setItem('sems_lang', state.language);
  applyTranslations();

  if (state.user) {
    renderModule(state.activeModule);
  }
}

function setAuthMode(mode) {
  state.authMode = mode;
  elements.showLoginBtn.classList.toggle('active', mode === 'login');
  elements.showRegisterBtn.classList.toggle('active', mode === 'register');
  elements.loginForm.classList.toggle('hidden', mode !== 'login');
  elements.registerForm.classList.toggle('hidden', mode !== 'register');
  clearAuthMessage();
}

function setRegisterRole(role) {
  state.registerRole = role === 'teacher' ? 'teacher' : 'student';
  elements.registerRoleInput.value = state.registerRole;
  elements.registerRoleButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.roleOption === state.registerRole);
  });

  elements.studentFields.classList.toggle('hidden', state.registerRole !== 'student');
  elements.teacherFields.classList.toggle('hidden', state.registerRole !== 'teacher');

  toggleFieldRequired('studentNo', state.registerRole === 'student');
  toggleFieldRequired('major', false);
  toggleFieldRequired('className', false);
  toggleFieldRequired('enrollmentYear', false);
  toggleFieldRequired('teacherNo', state.registerRole === 'teacher');

  updateRegisterSubmitLabel();
}

function updateRegisterSubmitLabel() {
  if (!elements.registerSubmitBtn) {
    return;
  }
  elements.registerSubmitBtn.textContent =
    state.registerRole === 'teacher' ? t('register.submitTeacher') : t('register.submitStudent');
}

function toggleFieldRequired(name, required) {
  const field = elements.registerForm.elements.namedItem(name);
  if (field) {
    field.required = required;
  }
}

function setAuthMessage(message = '', type = 'error') {
  elements.loginMessage.textContent = message;
  elements.loginMessage.dataset.status = message ? type : '';
}

function clearAuthMessage() {
  setAuthMessage('', 'error');
}

async function loadPublicDepartments() {
  try {
    state.publicDepartments = await apiFetch('/api/public/departments', { skipAuth: true });
  } catch (error) {
    console.warn(error);
    state.publicDepartments = [];
    setAuthMessage(t('messages.publicDepartmentsFailed'));
  }

  populateRegisterDepartments();
}

function populateRegisterDepartments() {
  const departments = state.user ? state.lookups?.departments || [] : state.publicDepartments;
  const currentValue = elements.registerDepartmentSelect.value;
  elements.registerDepartmentSelect.innerHTML = '';

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = t('register.selectDepartment');
  elements.registerDepartmentSelect.appendChild(placeholder);

  departments.forEach((department) => {
    const option = document.createElement('option');
    option.value = department.department_id;
    option.textContent = department.department_name;
    elements.registerDepartmentSelect.appendChild(option);
  });

  if (departments.some((department) => String(department.department_id) === String(currentValue))) {
    elements.registerDepartmentSelect.value = currentValue;
  }
}

function showLogin() {
  elements.loginView.classList.remove('hidden');
  elements.appView.classList.add('hidden');
}

function showApp() {
  elements.loginView.classList.add('hidden');
  elements.appView.classList.remove('hidden');
}

async function handleLogin(event) {
  event.preventDefault();
  clearAuthMessage();
  const submitButton = elements.loginForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;

  const formData = new FormData(elements.loginForm);
  const payload = {
    username: formData.get('username'),
    password: formData.get('password'),
  };

  try {
    const response = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
      skipAuth: true,
    });

    persistSession(response.token, response.user);

    showApp();
    await bootstrapApp();
  } catch (error) {
    setAuthMessage(localizeApiMessage(error.message));
  } finally {
    submitButton.disabled = false;
  }
}

async function handleRegister(event) {
  event.preventDefault();
  clearAuthMessage();
  elements.registerSubmitBtn.disabled = true;

  const formData = new FormData(elements.registerForm);
  const payload = Object.fromEntries(formData.entries());

  if (payload.role !== 'student') {
    delete payload.studentNo;
    delete payload.major;
    delete payload.className;
    delete payload.enrollmentYear;
    delete payload.gender;
    delete payload.birthDate;
  }

  if (payload.role !== 'teacher') {
    delete payload.teacherNo;
    delete payload.title;
    delete payload.hireDate;
    delete payload.expertise;
  }

  try {
    const response = await apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
      skipAuth: true,
    });

    elements.registerForm.reset();
    elements.loginForm.elements.namedItem('username').value = payload.username || '';
    setRegisterRole('student');
    setAuthMode('login');
    setAuthMessage(localizeApiMessage(response.message), 'success');
    await loadPublicDepartments();
  } catch (error) {
    setAuthMessage(localizeApiMessage(error.message));
  } finally {
    elements.registerSubmitBtn.disabled = false;
  }
}

function logout() {
  clearSession();
  showLogin();
  setAuthMode('login');
  loadPublicDepartments();
}

async function bootstrapApp() {
  updateTopbarUser();
  await refreshLookups();
  renderTabs();
  await renderModule(getDefaultModule());
}

function getVisibleModules() {
  const navigation = roleNavigation[state.user?.role] || [];
  return navigation
    .map((key) => [key, moduleConfig[key]])
    .filter(([, module]) => module && module.roles.includes(state.user.role));
}

function canAccessModule(moduleKey) {
  const module = moduleConfig[moduleKey];
  return Boolean(module && state.user && module.roles.includes(state.user.role));
}

function canManageEnrollments() {
  return state.user?.role === 'academic_admin';
}

function canEditDepartments() {
  return state.user?.role === 'system_admin';
}

function scopedDepartmentId() {
  return state.user?.role === 'academic_admin' ? String(state.user.departmentId || '') : '';
}

function applyAcademicDepartmentScope(payload) {
  const departmentId = scopedDepartmentId();
  if (departmentId) {
    payload.departmentId = departmentId;
  }
  return payload;
}

function getDefaultModule() {
  const visibleModules = getVisibleModules();
  if (!visibleModules.some(([key]) => key === state.activeModule)) {
    state.activeModule = visibleModules[0][0];
  }
  return state.activeModule;
}

function renderTabs() {
  const visibleModules = getVisibleModules();
  elements.moduleTabs.innerHTML = '';
  const activeModuleInNavigation = visibleModules.some(([key]) => key === state.activeModule);

  visibleModules.forEach(([key, module]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `tab-btn ${activeModuleInNavigation && key === state.activeModule ? 'active' : ''}`;
    button.textContent = t(module.labelKey);
    button.addEventListener('click', () => renderModule(key));
    elements.moduleTabs.appendChild(button);
  });
}

async function renderModule(moduleKey) {
  if (!canAccessModule(moduleKey)) {
    moduleKey = getDefaultModule();
  }

  state.activeModule = moduleKey;
  localStorage.setItem('sems_active_module', state.activeModule);
  renderTabs();

  const module = moduleConfig[moduleKey];
  elements.moduleTitle.textContent = t(module.labelKey);
  elements.moduleDescription.textContent = t(module.descriptionKey);
  elements.moduleFilters.innerHTML = '';
  elements.moduleActions.innerHTML = '';
  elements.moduleForm.innerHTML = '';
  elements.moduleContent.innerHTML = `<div class="notice">${t('messages.loading')}</div>`;
  elements.moduleContent.setAttribute('aria-busy', 'true');

  try {
    await module.loader();
  } catch (error) {
    elements.moduleContent.innerHTML = `<div class="empty-state">${localizeApiMessage(error.message)}</div>`;
  } finally {
    elements.moduleContent.removeAttribute('aria-busy');
  }
}

async function refreshLookups() {
  if (!state.token) {
    return;
  }

  try {
    state.lookups = await apiFetch('/api/lookups');
  } catch (error) {
    console.warn(error);
  }
}

function renderMetricCards(summary = {}) {
  const cards = [
    [t('metrics.users'), summary.user_count || 0],
    [t('metrics.students'), summary.student_count || 0],
    [t('metrics.teachers'), summary.teacher_count || 0],
    [t('metrics.courses'), summary.course_count || 0],
    [t('metrics.enrollments'), summary.enrollment_count || 0],
    [t('metrics.departments'), summary.department_count || 0],
  ];

  elements.metricsGrid.innerHTML = cards
    .map(
      ([label, value]) => `
        <article class="metric-card">
          <p>${label}</p>
          <strong>${value}</strong>
        </article>
      `
    )
    .join('');
}

async function loadDashboardModule() {
  const data = await apiFetch('/api/dashboard');
  renderMetricCards(data.summary);

  const stats = data.scoreStats || {};
  const recent = data.recentEnrollments || [];

  const extra = `
    <div class="notice">
      ${t('dashboard.averageScore')}: <strong>${stats.avg_score ?? '-'}</strong>
      | ${t('dashboard.highestScore')}: <strong>${stats.max_score ?? '-'}</strong>
      | ${t('dashboard.lowestScore')}: <strong>${stats.min_score ?? '-'}</strong>
    </div>
    ${renderTable(
      [t('table.id'), t('table.studentNo'), t('table.studentName'), t('table.course'), t('common.status'), t('table.score'), t('table.enrollDate')],
      recent.map((item) => [item.enrollment_id, item.student_no, item.student_name, item.course_name, formatEnrollmentStatus(item.status), item.score ?? '-', formatDate(item.enroll_date)]),
      t('dashboard.noRecentEnrollments')
    )}
  `;

  elements.moduleContent.innerHTML = extra;
}

async function loadUsersModule() {
  renderSearchForm(
    [
      { name: 'keyword', label: t('common.keyword'), placeholder: t('users.keywordPlaceholder') },
      { name: 'role', label: t('table.role'), type: 'select', options: ['', 'system_admin', 'academic_admin', 'teacher', 'student'] },
    ],
    async (params) => {
      const data = await apiFetch(`/api/users?${new URLSearchParams(params)}`);
      renderUserModuleContent(data);
    }
  );

  renderActionButton(t('users.create'), () => renderUserForm());
  const data = await apiFetch('/api/users');
  renderUserModuleContent(data);
}

function renderUserModuleContent(data) {
  elements.moduleContent.innerHTML = renderTable(
    [t('table.id'), t('table.username'), t('common.name'), t('table.role'), t('common.department'), t('table.phone'), t('table.email'), t('common.status'), t('common.actions')],
    data.map((item) => [
      item.user_id,
      item.username,
      item.full_name,
      t(`roles.${item.role}`),
      item.department_name || '-',
      item.phone || '-',
      item.email || '-',
      formatStatus(item.status),
      actionButtons([
        [t('common.edit'), () => renderUserForm(item)],
        [t('common.delete'), () => deleteRecord(`/api/users/${item.user_id}`)],
      ]),
    ]),
    t('users.empty')
  );
}

function renderUserForm(record = null) {
  renderEntityForm(
    record ? t('users.edit') : t('users.create'),
    [
      field('username', t('table.username'), record?.username || '', 'text', [], { required: true }),
      field('fullName', t('table.fullName'), record?.full_name || '', 'text', [], { required: true }),
      field('password', t('auth.password'), '', 'password', [], { required: !record }),
      field('role', t('table.role'), record?.role || 'academic_admin', 'select', ['system_admin', 'academic_admin', 'teacher', 'student'], { required: true }),
      field('departmentId', t('common.department'), String(record?.department_id || ''), 'select', [{ value: '', label: t('common.none') }, ...lookupOptions('departments', 'department_id', 'department_name')]),
      field('phone', t('table.phone'), record?.phone || ''),
      field('email', t('table.email'), record?.email || '', 'email'),
      field('status', t('common.status'), record?.status || 'active', 'select', ['active', 'disabled'], { required: true }),
    ],
    async (payload) => {
      if (!payload.password) {
        delete payload.password;
      }
      await apiFetch(record ? `/api/users/${record.user_id}` : '/api/users', {
        method: record ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      await renderModule('users');
    }
  );
}

async function loadDepartmentsModule() {
  renderSearchForm([{ name: 'keyword', label: t('common.keyword'), placeholder: t('departments.keywordPlaceholder') }], async (params) => {
    const data = await apiFetch(`/api/departments?${new URLSearchParams(params)}`);
    renderDepartmentContent(data);
  });

  if (canEditDepartments()) {
    renderActionButton(t('departments.create'), () => renderDepartmentForm());
  }
  renderActionButton(t('common.exportCsv'), () => exportDepartmentsCsv(), 'secondary');

  const data = await apiFetch('/api/departments');
  renderDepartmentContent(data);
}

function renderDepartmentContent(data) {
  state.exportRows.departments = data;
  elements.moduleContent.innerHTML = renderTable(
    [t('table.id'), t('table.code'), t('common.name'), t('table.location'), t('table.phone'), t('table.description'), t('common.actions')],
    data.map((item) => [
      item.department_id,
      item.department_code,
      item.department_name,
      item.office_location || '-',
      item.office_phone || '-',
      item.description || '-',
      canEditDepartments()
        ? actionButtons([
            [t('common.edit'), () => renderDepartmentForm(item)],
            [t('common.delete'), () => deleteRecord(`/api/departments/${item.department_id}`)],
          ])
        : '-',
    ]),
    t('departments.empty')
  );
}

function renderDepartmentForm(record = null) {
  if (!canEditDepartments()) {
    return;
  }

  renderEntityForm(
    record ? t('departments.edit') : t('departments.create'),
    [
      field('departmentCode', t('table.departmentCode'), record?.department_code || '', 'text', [], { required: true }),
      field('departmentName', t('table.departmentName'), record?.department_name || '', 'text', [], { required: true }),
      field('officeLocation', t('table.officeLocation'), record?.office_location || ''),
      field('officePhone', t('table.officePhone'), record?.office_phone || ''),
      field('description', t('table.description'), record?.description || '', 'textarea'),
    ],
    async (payload) => {
      await apiFetch(record ? `/api/departments/${record.department_id}` : '/api/departments', {
        method: record ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      await refreshLookups();
      populateRegisterDepartments();
      await renderModule('departments');
    }
  );
}

async function loadTeachersModule() {
  renderSearchForm(
    [
      { name: 'keyword', label: t('common.keyword'), placeholder: t('teachers.keywordPlaceholder') },
      { name: 'departmentId', label: t('common.department'), type: 'select', options: [{ value: '', label: t('common.all') }, ...lookupOptions('departments', 'department_id', 'department_name')] },
    ],
    async (params) => {
      const data = await apiFetch(`/api/teachers?${new URLSearchParams(params)}`);
      renderTeacherContent(filterTeacherView(data));
    }
  );

  if (['system_admin', 'academic_admin'].includes(state.user.role)) {
    renderActionButton(t('teachers.create'), () => renderTeacherForm());
    renderActionButton(t('teachers.batchImport'), () => renderTeacherBatchForm());
  }
  renderActionButton(t('common.exportCsv'), () => exportTeachersCsv(), 'secondary');

  const data = await apiFetch('/api/teachers');
  renderTeacherContent(filterTeacherView(data));
}

function filterTeacherView(data) {
  if (state.user.role !== 'teacher') {
    return data;
  }
  return data.filter((item) => item.username === state.user.username);
}

function renderTeacherContent(data) {
  state.exportRows.teachers = data;
  elements.moduleContent.innerHTML = renderTable(
    [t('table.id'), t('table.teacherNo'), t('common.name'), t('common.department'), t('table.title'), t('table.hireDate'), t('table.expertise'), t('common.actions')],
    data.map((item) => [
      item.teacher_id,
      item.teacher_no,
      item.full_name,
      item.department_name || '-',
      item.title || '-',
      formatDate(item.hire_date),
      item.expertise || '-',
      ['system_admin', 'academic_admin'].includes(state.user.role)
        ? actionButtons([
            [t('common.edit'), () => renderTeacherForm(item)],
            [t('common.delete'), () => deleteRecord(`/api/teachers/${item.teacher_id}`)],
          ])
        : '-',
    ]),
    t('teachers.empty')
  );
}

function renderTeacherForm(record = null) {
  renderEntityForm(
    record ? t('teachers.edit') : t('teachers.create'),
    [
      ...(!record
        ? [
            field('username', t('table.username'), ''),
            field('password', t('auth.password'), '', 'password', [], { placeholder: t('teachers.defaultPasswordHint') }),
          ]
        : []),
      field('fullName', t('table.fullName'), record?.full_name || '', 'text', [], { required: true }),
      field('teacherNo', t('table.teacherNo'), record?.teacher_no || '', 'text', [], { required: true }),
      field('departmentId', t('common.department'), String(record?.department_id || ''), 'select', lookupOptions('departments', 'department_id', 'department_name')),
      field('title', t('table.title'), record?.title || ''),
      field('hireDate', t('table.hireDate'), record?.hire_date ? String(record.hire_date).slice(0, 10) : '', 'date'),
      field('expertise', t('table.expertise'), record?.expertise || '', 'textarea'),
      field('phone', t('table.phone'), record?.phone || ''),
      field('email', t('table.email'), record?.email || '', 'email'),
      field('status', t('common.status'), record?.status || 'active', 'select', ['active', 'disabled'], { required: true }),
    ],
    async (payload) => {
      applyAcademicDepartmentScope(payload);
      await apiFetch(record ? `/api/teachers/${record.teacher_id}` : '/api/teachers', {
        method: record ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      await refreshLookups();
      await renderModule('teachers');
    }
  );
}

function renderTeacherBatchForm() {
  renderBatchImportForm({
    title: t('teachers.batchTitle'),
    description: t('teachers.batchDescription'),
    endpoint: '/api/teachers/batch',
    moduleKey: 'teachers',
    template:
      'fullName,teacherNo,departmentId,title,hireDate,expertise,phone,email,status\n' +
      'Lucy Chen,T2026004,1,Lecturer,2026-09-01,Database Systems,,lucy@example.com,active',
  });
}

async function loadStudentsModule() {
  renderSearchForm(
    [
      { name: 'keyword', label: t('common.keyword'), placeholder: t('students.keywordPlaceholder') },
      { name: 'departmentId', label: t('common.department'), type: 'select', options: [{ value: '', label: t('common.all') }, ...lookupOptions('departments', 'department_id', 'department_name')] },
      { name: 'className', label: t('common.class'), placeholder: t('students.classPlaceholder') },
    ],
    async (params) => {
      const data = await apiFetch(`/api/students?${new URLSearchParams(params)}`);
      renderStudentContent(filterStudentView(data));
    }
  );

  if (['system_admin', 'academic_admin'].includes(state.user.role)) {
    renderActionButton(t('students.create'), () => renderStudentForm());
    renderActionButton(t('students.batchImport'), () => renderStudentBatchForm());
  }
  renderActionButton(t('common.exportCsv'), () => exportStudentsCsv(), 'secondary');

  const data = await apiFetch('/api/students');
  renderStudentContent(filterStudentView(data));
}

function filterStudentView(data) {
  if (state.user.role !== 'student') {
    return data;
  }
  return data.filter((item) => item.username === state.user.username);
}

function renderStudentContent(data) {
  state.exportRows.students = data;
  elements.moduleContent.innerHTML = renderTable(
    [t('table.id'), t('table.studentNo'), t('common.name'), t('common.department'), t('table.major'), t('table.class'), t('table.year'), t('table.gender'), t('common.actions')],
    data.map((item) => [
      item.student_id,
      item.student_no,
      item.full_name,
      item.department_name || '-',
      item.major,
      item.class_name,
      item.enrollment_year,
      formatGender(item.gender),
      ['system_admin', 'academic_admin'].includes(state.user.role)
        ? actionButtons([
            [t('common.edit'), () => renderStudentForm(item)],
            [t('common.delete'), () => deleteRecord(`/api/students/${item.student_id}`)],
          ])
        : '-',
    ]),
    t('students.empty')
  );
}

function renderStudentForm(record = null) {
  renderEntityForm(
    record ? t('students.edit') : t('students.create'),
    [
      ...(!record
        ? [
            field('username', t('table.username'), ''),
            field('password', t('auth.password'), '', 'password', [], { placeholder: t('students.defaultPasswordHint') }),
          ]
        : []),
      field('fullName', t('table.fullName'), record?.full_name || '', 'text', [], { required: true }),
      field('studentNo', t('table.studentNo'), record?.student_no || '', 'text', [], { required: true }),
      field('departmentId', t('common.department'), String(record?.department_id || ''), 'select', lookupOptions('departments', 'department_id', 'department_name')),
      field('major', t('table.major'), record?.major || '', 'text', [], { required: true }),
      field('className', t('table.class'), record?.class_name || '', 'text', [], { required: true }),
      field('enrollmentYear', t('table.enrollmentYear'), record?.enrollment_year || new Date().getFullYear(), 'number', [], { required: true }),
      field('gender', t('table.gender'), record?.gender || '', 'select', [
        { value: '', label: t('common.none') },
        { value: 'Male', label: t('common.male') },
        { value: 'Female', label: t('common.female') },
      ]),
      field('birthDate', t('table.birthDate'), record?.birth_date ? String(record.birth_date).slice(0, 10) : '', 'date'),
      field('phone', t('table.phone'), record?.phone || ''),
      field('email', t('table.email'), record?.email || '', 'email'),
      field('status', t('common.status'), record?.status || 'active', 'select', ['active', 'disabled'], { required: true }),
    ],
    async (payload) => {
      applyAcademicDepartmentScope(payload);
      await apiFetch(record ? `/api/students/${record.student_id}` : '/api/students', {
        method: record ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      await refreshLookups();
      await renderModule('students');
    }
  );
}

function renderStudentBatchForm() {
  renderBatchImportForm({
    title: t('students.batchTitle'),
    description: t('students.batchDescription'),
    endpoint: '/api/students/batch',
    moduleKey: 'students',
    template:
      'fullName,studentNo,departmentId,major,className,enrollmentYear,gender,birthDate,phone,email,status\n' +
      'Amy Wang,S2026009,1,Software Engineering,SE2601,2026,Female,2008-05-12,,amy@example.com,active',
  });
}

async function loadCoursesModule() {
  renderSearchForm(
    [
      { name: 'keyword', label: t('common.keyword'), placeholder: t('courses.keywordPlaceholder') },
      { name: 'departmentId', label: t('common.department'), type: 'select', options: [{ value: '', label: t('common.all') }, ...lookupOptions('departments', 'department_id', 'department_name')] },
      { name: 'semester', label: t('table.semester'), placeholder: t('courses.semesterPlaceholder') },
    ],
    async (params) => {
      const data = await apiFetch(`/api/courses?${new URLSearchParams(params)}`);
      renderCourseContent(data);
    }
  );

  if (state.user.role === 'academic_admin') {
    renderActionButton(t('courses.create'), () => renderCourseForm());
  }

  const data = await apiFetch('/api/courses');
  renderCourseContent(data);
}

function renderCourseContent(data) {
  elements.moduleContent.innerHTML = renderTable(
    [t('table.id'), t('table.code'), t('common.name'), t('common.department'), t('table.credits'), t('table.hours'), t('table.capacity'), t('table.semester'), t('common.actions')],
    data.map((item) => [
      item.course_id,
      item.course_code,
      item.course_name,
      item.department_name || '-',
      item.credits,
      item.total_hours,
      item.capacity,
      item.semester,
      state.user.role === 'academic_admin'
        ? actionButtons([
            [t('common.edit'), () => renderCourseForm(item)],
            [t('common.delete'), () => deleteRecord(`/api/courses/${item.course_id}`)],
          ])
        : '-',
    ]),
    t('courses.empty')
  );
}

function renderCourseForm(record = null) {
  renderEntityForm(
    record ? t('courses.edit') : t('courses.create'),
    [
      field('courseCode', t('table.courseCode'), record?.course_code || '', 'text', [], { required: true }),
      field('courseName', t('table.courseName'), record?.course_name || '', 'text', [], { required: true }),
      field('departmentId', t('common.department'), String(record?.department_id || ''), 'select', lookupOptions('departments', 'department_id', 'department_name')),
      field('credits', t('table.credits'), record?.credits || '3.0', 'number', [], { required: true }),
      field('totalHours', t('table.totalHours'), record?.total_hours || 48, 'number', [], { required: true }),
      field('capacity', t('table.capacity'), record?.capacity || 60, 'number', [], { required: true }),
      field('semester', t('table.semester'), record?.semester || '2025-2026-2', 'text', [], { required: true }),
      field('description', t('table.description'), record?.description || '', 'textarea'),
    ],
    async (payload) => {
      applyAcademicDepartmentScope(payload);
      await apiFetch(record ? `/api/courses/${record.course_id}` : '/api/courses', {
        method: record ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      await refreshLookups();
      await renderModule('courses');
    }
  );
}

async function loadEnrollmentsModule() {
  renderSearchForm(
    [
      { name: 'studentKeyword', label: t('common.student'), placeholder: t('enrollments.studentPlaceholder') },
      { name: 'courseKeyword', label: t('common.course'), placeholder: t('enrollments.coursePlaceholder') },
      { name: 'status', label: t('common.status'), type: 'select', options: ['', 'enrolled', 'completed', 'dropped'] },
    ],
    async (params) => {
      const data = await apiFetch(`/api/enrollments?${new URLSearchParams(params)}`);
      renderEnrollmentContent(filterEnrollmentView(data));
    }
  );

  if (canManageEnrollments()) {
    renderActionButton(t('enrollments.create'), () => renderEnrollmentForm());
    renderActionButton(t('enrollments.enrollClass'), () => renderClassEnrollmentBatchForm());
  }

  const data = await apiFetch('/api/enrollments');
  renderEnrollmentContent(filterEnrollmentView(data));
}

async function loadAssignmentsModule() {
  if (state.user.role === 'academic_admin') {
    renderActionButton(t('assignments.create'), () => renderAssignmentForm());
  }

  const data = await apiFetch('/api/assignments');
  renderAssignmentContent(data);
}

function renderAssignmentContent(data) {
  elements.moduleContent.innerHTML = renderTable(
    [t('table.id'), t('table.course'), t('roles.teacher'), t('table.academicYear'), t('table.classroom'), t('table.schedule'), t('common.actions')],
    data.map((item) => [
      item.assignment_id,
      `${item.course_name} (${item.course_code})`,
      `${item.teacher_name} (${item.teacher_no})`,
      item.academic_year,
      item.classroom || '-',
      item.schedule_text || '-',
      state.user.role === 'academic_admin'
        ? actionButtons([
            [t('common.edit'), () => renderAssignmentForm(item)],
            [t('common.delete'), () => deleteRecord(`/api/assignments/${item.assignment_id}`)],
          ])
        : '-',
    ]),
    t('assignments.empty')
  );
}

function renderAssignmentForm(record = null) {
  renderEntityForm(
    record ? t('assignments.edit') : t('assignments.create'),
    [
      field('courseId', t('common.course'), String(record?.course_id || ''), 'select', lookupOptions('courses', 'course_id', (item) => `${item.course_name} (${item.course_code})`), { required: true }),
      field('teacherId', t('common.teacher'), String(record?.teacher_id || ''), 'select', lookupOptions('teachers', 'teacher_id', (item) => `${item.full_name} (${item.teacher_no})`), { required: true }),
      field('academicYear', t('table.academicYear'), record?.academic_year || '2025-2026', 'text', [], { required: true }),
      field('classroom', t('table.classroom'), record?.classroom || ''),
      field('scheduleText', t('table.schedule'), record?.schedule_text || ''),
    ],
    async (payload) => {
      await apiFetch(record ? `/api/assignments/${record.assignment_id}` : '/api/assignments', {
        method: record ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      await refreshLookups();
      await renderModule('assignments');
    }
  );
}

function filterEnrollmentView(data) {
  if (state.user.role === 'student') {
    return data.filter((item) => item.student_name === state.user.fullName);
  }
  if (state.user.role === 'teacher') {
    return data.filter((item) => item.teacher_name === state.user.fullName);
  }
  return data;
}

function renderEnrollmentContent(data) {
  elements.moduleContent.innerHTML = renderTable(
    [t('table.id'), t('roles.student'), t('table.course'), t('roles.teacher'), t('table.academicYear'), t('common.status'), t('table.score'), t('table.gradePoint'), t('common.actions')],
    data.map((item) => [
      item.enrollment_id,
      `${item.student_name} (${item.student_no})`,
      `${item.course_name} (${item.course_code})`,
      item.teacher_name || '-',
      item.academic_year || '-',
      formatEnrollmentStatus(item.status),
      item.score ?? '-',
      item.grade_point ?? '-',
      renderEnrollmentActions(item),
    ]),
    t('enrollments.empty')
  );
}

function renderEnrollmentActions(item) {
  const actions = [];

  if (canManageEnrollments()) {
    actions.push([t('common.delete'), () => deleteRecord(`/api/enrollments/${item.enrollment_id}`)]);
    actions.push([t('common.grade'), () => renderScoreForm(item)]);
  }

  if (state.user.role === 'teacher') {
    actions.push([t('common.grade'), () => renderScoreForm(item)]);
  }

  return actions.length ? actionButtons(actions) : '-';
}

function renderEnrollmentForm() {
  if (!canManageEnrollments()) {
    return;
  }

  renderEntityForm(
    t('enrollments.create'),
    [
      field('studentId', t('common.student'), '', 'select', lookupOptions('students', 'student_id', (item) => `${item.full_name} (${item.student_no})`), { required: true }),
      field('courseId', t('common.course'), '', 'select', lookupOptions('courses', 'course_id', (item) => `${item.course_name} (${item.course_code})`), { required: true }),
      field('assignmentId', t('common.assignment'), '', 'select', lookupOptions('assignments', 'assignment_id', (item) => `${item.course_name} - ${item.teacher_name} (${item.academic_year})`)),
      field('enrollDate', t('table.enrollDate'), '', 'date'),
      field('status', t('common.status'), 'enrolled', 'select', ['enrolled', 'completed', 'dropped'], { required: true }),
    ],
    async (payload) => {
      await apiFetch('/api/enrollments', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      await renderModule('enrollments');
    }
  );
}

function renderClassEnrollmentBatchForm() {
  if (!canManageEnrollments()) {
    return;
  }

  const wrapper = document.createElement('section');
  wrapper.className = 'panel';
  wrapper.innerHTML = `
    <div class="panel-header">
      <div>
        <p class="eyebrow">${t('batch.operation')}</p>
        <h2>${t('enrollments.batchTitle')}</h2>
      </div>
    </div>
    <div class="notice">${t('enrollments.batchNotice')}</div>
  `;

  const form = document.createElement('form');
  form.className = 'form-grid';
  form.innerHTML = [
    renderFieldMarkup(field('className', t('common.class'), '', 'text', [], { required: true })),
    renderFieldMarkup(field('courseId', t('common.course'), '', 'select', lookupOptions('courses', 'course_id', (item) => `${item.course_name} (${item.course_code})`), { required: true })),
    renderFieldMarkup(field('assignmentId', t('common.assignment'), '', 'select', [{ value: '', label: t('common.none') }, ...lookupOptions('assignments', 'assignment_id', (item) => `${item.course_name} - ${item.teacher_name} (${item.academic_year})`)])),
    renderFieldMarkup(field('enrollDate', t('table.enrollDate'), '', 'date')),
    renderFieldMarkup(field('status', t('common.status'), 'enrolled', 'select', ['enrolled', 'completed', 'dropped'], { required: true })),
  ].join('');

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'primary-btn';
  submit.textContent = t('common.import');

  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.className = 'secondary-btn';
  cancel.textContent = t('common.closeForm');
  cancel.addEventListener('click', () => {
    elements.moduleForm.innerHTML = '';
  });

  const actions = document.createElement('div');
  actions.className = 'form-actions full-span';
  actions.appendChild(submit);
  actions.appendChild(cancel);
  form.appendChild(actions);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;

    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const result = await apiFetch('/api/enrollments/batch', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      await renderModule('enrollments');
      renderBatchResult(result);
    } catch (error) {
      alert(localizeApiMessage(error.message));
      submit.disabled = false;
    }
  });

  wrapper.appendChild(form);
  elements.moduleForm.innerHTML = '';
  elements.moduleForm.appendChild(wrapper);
}

function renderScoreForm(record) {
  renderEntityForm(
    t('enrollments.gradeTitle').replace('{id}', record.enrollment_id),
    [
      field('score', t('table.score'), record.score ?? '', 'number'),
      field('gradePoint', t('table.gradePoint'), record.grade_point ?? '', 'number'),
      field('status', t('common.status'), record.status || 'completed', 'select', ['enrolled', 'completed', 'dropped'], { required: true }),
    ],
    async (payload) => {
      await apiFetch(`/api/enrollments/${record.enrollment_id}/score`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      await renderModule('enrollments');
    }
  );
}

async function loadReportsModule() {
  elements.moduleActions.innerHTML = '';
  elements.moduleForm.innerHTML = `
    <div class="notice">
      ${t('reports.notice')}
    </div>
  `;

  const scoreData = await apiFetch('/api/reports/student-scores');
  const selectionData = await apiFetch('/api/reports/course-selection');

  elements.moduleContent.innerHTML = `
    <h3>${t('reports.scoreTitle')}</h3>
    ${renderTable(
      [t('table.studentNo'), t('table.studentName'), t('table.major'), t('table.class'), t('table.courseCode'), t('table.courseName'), t('table.score'), t('table.gradePoint'), t('common.status')],
      filterReportView(scoreData).map((item) => [item.student_no, item.student_name, item.major, item.class_name, item.course_code, item.course_name, item.score ?? '-', item.grade_point ?? '-', formatEnrollmentStatus(item.status)]),
      t('reports.noScores')
    )}
    <h3>${t('reports.selectionTitle')}</h3>
    ${renderTable(
      [t('table.courseCode'), t('table.courseName'), t('table.semester'), t('table.capacity'), t('table.selectedCount')],
      selectionData.map((item) => [item.course_code, item.course_name, item.semester, item.capacity, item.selected_count]),
      t('reports.noStats')
    )}
  `;
}

function filterReportView(data) {
  if (state.user.role === 'student') {
    return data.filter((item) => item.student_name === state.user.fullName);
  }
  if (state.user.role === 'teacher') {
    return data;
  }
  return data;
}

function renderSearchForm(fields, onSearch) {
  const form = document.createElement('form');
  form.className = 'form-grid';
  form.innerHTML = fields
    .map((item) => {
      if (item.type === 'select') {
        const options = (item.options || []).map(normalizeOption);
        return `
          <label>
            <span>${item.label}</span>
            <select name="${item.name}">
              ${options.map((option) => `<option value="${option.value}">${option.label}</option>`).join('')}
            </select>
          </label>
        `;
      }

      return `
        <label>
          <span>${item.label}</span>
          <input name="${item.name}" placeholder="${item.placeholder || ''}" />
        </label>
      `;
    })
    .join('');

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'secondary-btn';
  submit.textContent = t('common.search');
  form.appendChild(submit);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const params = Object.fromEntries(new FormData(form).entries());
    await onSearch(params);
  });

  elements.moduleFilters.innerHTML = '';
  elements.moduleFilters.appendChild(form);
}

function renderBatchImportForm({ title, description, endpoint, moduleKey, template }) {
  const wrapper = document.createElement('section');
  wrapper.className = 'panel';
  wrapper.innerHTML = `
    <div class="panel-header">
      <div>
        <p class="eyebrow">${t('batch.operation')}</p>
        <h2>${title}</h2>
      </div>
    </div>
    <div class="notice">${description}</div>
  `;

  const form = document.createElement('form');
  form.className = 'form-grid form-grid-single';
  form.innerHTML = `
    <label>
      <span>${t('batch.file')}</span>
      <input name="batchFile" type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values" />
    </label>
    <label>
      <span>${t('batch.preview')}</span>
      <textarea name="batchText" class="batch-textarea"></textarea>
    </label>
  `;
  const textarea = form.querySelector('textarea');
  const fileInput = form.querySelector('input[name="batchFile"]');
  textarea.value = template;
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) {
      return;
    }
    textarea.value = await file.text();
  });

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'primary-btn';
  submit.textContent = t('common.import');

  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.className = 'secondary-btn';
  cancel.textContent = t('common.closeForm');
  cancel.addEventListener('click', () => {
    elements.moduleForm.innerHTML = '';
  });

  const actions = document.createElement('div');
  actions.className = 'form-actions';
  actions.appendChild(submit);
  actions.appendChild(cancel);
  form.appendChild(actions);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;

    try {
      const selectedFile = fileInput.files?.[0];
      const rawText = selectedFile ? await selectedFile.text() : new FormData(form).get('batchText');
      const records = parseBatchRows(rawText);
      const result = await apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify({ records }),
      });
      await refreshLookups();
      await renderModule(moduleKey);
      renderBatchResult(result);
    } catch (error) {
      alert(localizeApiMessage(error.message));
      submit.disabled = false;
    }
  });

  wrapper.appendChild(form);
  elements.moduleForm.innerHTML = '';
  elements.moduleForm.appendChild(wrapper);
}

function parseBatchRows(rawText) {
  const text = String(rawText || '').replace(/^\uFEFF/, '').trim();
  if (!text) {
    throw new Error(t('batch.dataRequired'));
  }

  if (text.startsWith('[') || text.startsWith('{')) {
    const parsed = JSON.parse(text);
    const records = Array.isArray(parsed) ? parsed : parsed.records;
    if (!Array.isArray(records)) {
      throw new Error('JSON import data must be an array or contain a records array.');
    }
    return records;
  }

  const lines = splitDelimitedRecords(text).map((line) => line.trim()).filter(Boolean);
  if (lines.length < 2) {
    throw new Error(t('batch.csvRequired'));
  }

  const delimiter = lines[0].includes('\t') ? '\t' : ',';
  const headers = parseDelimitedLine(lines[0], delimiter).map((header) => header.replace(/^\uFEFF/, '').trim());
  return lines.slice(1).map((line) => {
    const values = parseDelimitedLine(line, delimiter);
    return headers.reduce((record, header, index) => {
      record[header] = values[index] === undefined ? '' : values[index].trim();
      return record;
    }, {});
  });
}

function splitDelimitedRecords(text) {
  const records = [];
  let current = '';
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      current += char + next;
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
      current += char;
    } else if (char === '\n' && !inQuotes) {
      records.push(current.replace(/\r$/, ''));
      current = '';
    } else {
      current += char;
    }
  }

  if (current) {
    records.push(current.replace(/\r$/, ''));
  }

  return records;
}

function parseDelimitedLine(line, delimiter) {
  const values = [];
  let current = '';
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === delimiter && !inQuotes) {
      values.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  values.push(current);
  return values;
}

function renderBatchResult(result) {
  const summary = result.summary || { total: 0, success: 0, failed: 0 };
  const rows = result.results || [];
  elements.moduleForm.innerHTML = `
    <section class="panel">
      <div class="panel-header">
        <div>
          <p class="eyebrow">${t('batch.result')}</p>
          <h2>${t('batch.resultTitle', summary)}</h2>
        </div>
      </div>
      <div class="notice">${t('batch.resultNotice', summary)}</div>
      ${renderTable(
        [t('common.row'), t('common.status'), t('common.code'), t('common.name'), t('common.message')],
        rows.map((item) => [
          item.row,
          item.success ? t('common.ok') : t('common.failed'),
          item.code || '-',
          item.name || '-',
          item.success ? '-' : item.message || t('messages.requestFailed'),
        ]),
        t('batch.noResult')
      )}
    </section>
  `;
}

function renderActionButton(label, handler, variant = 'primary') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = variant === 'secondary' ? 'secondary-btn' : 'primary-btn';
  button.textContent = label;
  button.addEventListener('click', handler);
  elements.moduleActions.appendChild(button);
}

function setModuleStatus(message = '', type = 'success') {
  elements.moduleActions.querySelectorAll('.module-status').forEach((node) => node.remove());
  if (!message) {
    return;
  }

  const status = document.createElement('span');
  status.className = 'module-status';
  status.dataset.status = type;
  status.textContent = message;
  elements.moduleActions.appendChild(status);

  window.setTimeout(() => {
    if (status.isConnected) {
      status.remove();
    }
  }, type === 'success' ? 3200 : 6000);
}

async function loadProfileModule() {
  const profile = await apiFetch('/api/auth/me');
  state.user = profile.user;
  localStorage.setItem('sems_user', JSON.stringify(state.user));
  updateTopbarUser();

  const currentUser = state.user || {};
  let avatarUrl = currentUser.avatarUrl || '';
  elements.moduleFilters.innerHTML = '';
  elements.moduleActions.innerHTML = '';
  elements.moduleForm.innerHTML = '';

  elements.moduleContent.innerHTML = `
    <form id="profile-form" class="profile-page">
      <section class="profile-avatar-pane">
        <p class="eyebrow">${t('profile.avatar')}</p>
        <img id="profile-avatar-preview" class="profile-avatar-preview" alt="" />
        <input id="profile-avatar-input" class="hidden" type="file" accept="image/png,image/jpeg,image/webp,image/gif" />
        <div class="profile-avatar-actions">
          <button id="profile-avatar-upload" class="secondary-btn" type="button">${t('profile.uploadAvatar')}</button>
          <button id="profile-avatar-remove" class="secondary-btn" type="button">${t('profile.removeAvatar')}</button>
        </div>
      </section>

      <section class="profile-fields-pane">
        <div>
          <p class="eyebrow">${t('profile.identity')}</p>
          <div class="form-grid">
            <label>
              <span data-required-label>${t('table.fullName')}</span>
              <input name="fullName" value="${escapeHtml(currentUser.fullName || '')}" required />
            </label>
            <label>
              <span>${t('table.phone')}</span>
              <input name="phone" value="${escapeHtml(currentUser.phone || '')}" />
            </label>
            <label>
              <span>${t('table.email')}</span>
              <input name="email" type="email" value="${escapeHtml(currentUser.email || '')}" />
            </label>
          </div>
        </div>

        <div>
          <p class="eyebrow">${t('profile.security')}</p>
          <div class="form-grid form-grid-single">
            <label>
              <span>${t('auth.password')}</span>
              <input name="password" type="password" autocomplete="new-password" />
              <small>${t('profile.passwordHint')}</small>
            </label>
            <label>
              <span>${t('profile.confirmPassword')}</span>
              <input name="confirmPassword" type="password" autocomplete="new-password" />
            </label>
          </div>
        </div>

        <p id="profile-status" class="status-line"></p>
        <div class="form-actions">
          <button class="primary-btn" type="submit">${t('common.save')}</button>
        </div>
      </section>
    </form>
  `;

  const form = document.getElementById('profile-form');
  const preview = document.getElementById('profile-avatar-preview');
  const input = document.getElementById('profile-avatar-input');
  const uploadButton = document.getElementById('profile-avatar-upload');
  const removeButton = document.getElementById('profile-avatar-remove');
  const status = document.getElementById('profile-status');

  const setPreview = () => {
    preview.src = avatarUrl || defaultAvatarDataUrl(currentUser.fullName || currentUser.username);
  };
  setPreview();

  uploadButton.addEventListener('click', () => input.click());
  removeButton.addEventListener('click', () => {
    avatarUrl = '';
    setPreview();
  });
  input.addEventListener('change', async () => {
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    try {
      avatarUrl = await resizeAvatarFile(file);
      setPreview();
      status.textContent = '';
      status.dataset.status = '';
    } catch (error) {
      status.textContent = error.message;
      status.dataset.status = 'error';
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = '';
    status.dataset.status = '';

    const payload = Object.fromEntries(new FormData(form).entries());
    if ((payload.password || payload.confirmPassword) && payload.password !== payload.confirmPassword) {
      status.textContent = t('profile.passwordMismatch');
      status.dataset.status = 'error';
      return;
    }

    try {
      const response = await apiFetch('/api/auth/me', {
        method: 'PUT',
        body: JSON.stringify({
          fullName: payload.fullName,
          phone: payload.phone,
          email: payload.email,
          password: payload.password,
          avatarUrl,
        }),
      });
      persistSession(response.token, response.user);
      status.textContent = t('profile.saveSuccess');
      status.dataset.status = 'success';
      form.elements.namedItem('password').value = '';
      form.elements.namedItem('confirmPassword').value = '';
    } catch (error) {
      status.textContent = localizeApiMessage(error.message);
      status.dataset.status = 'error';
    }
  });
}

function exportDepartmentsCsv() {
  exportCsv(
    'departments',
    [t('table.departmentId'), t('table.departmentCode'), t('table.departmentName'), t('table.officeLocation'), t('table.officePhone'), t('table.description')],
    state.exportRows.departments.map((item) => [
      item.department_id,
      item.department_code,
      item.department_name,
      item.office_location,
      item.office_phone,
      item.description,
    ])
  );
}

function exportTeachersCsv() {
  exportCsv(
    'teachers',
    [t('table.teacherId'), t('table.teacherNo'), t('table.fullName'), t('common.department'), t('table.title'), t('table.hireDate'), t('table.expertise'), t('table.username'), t('table.phone'), t('table.email'), t('common.status')],
    state.exportRows.teachers.map((item) => [
      item.teacher_id,
      item.teacher_no,
      item.full_name,
      item.department_name,
      item.title,
      csvDate(item.hire_date),
      item.expertise,
      item.username,
      item.phone,
      item.email,
      formatStatus(item.status),
    ])
  );
}

function exportStudentsCsv() {
  exportCsv(
    'students',
    [t('table.studentId'), t('table.studentNo'), t('table.fullName'), t('common.department'), t('table.major'), t('table.class'), t('table.enrollmentYear'), t('table.gender'), t('table.birthDate'), t('table.username'), t('table.phone'), t('table.email'), t('common.status')],
    state.exportRows.students.map((item) => [
      item.student_id,
      item.student_no,
      item.full_name,
      item.department_name,
      item.major,
      item.class_name,
      item.enrollment_year,
      formatGender(item.gender),
      csvDate(item.birth_date),
      item.username,
      item.phone,
      item.email,
      formatStatus(item.status),
    ])
  );
}

function exportCsv(entityName, headers, rows) {
  const csvLines = [headers, ...rows].map((row) => row.map(escapeCsvValue).join(','));
  const csvText = `\uFEFF${csvLines.join('\r\n')}`;
  const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateText = new Date().toISOString().slice(0, 10);

  link.href = url;
  link.download = `${entityName}-${dateText}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function escapeCsvValue(value) {
  if (value === undefined || value === null) {
    return '';
  }

  const text = String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function csvDate(value) {
  return value ? String(value).slice(0, 10) : '';
}

function formatStatus(value) {
  if (value === 'active') {
    return t('common.active');
  }
  if (value === 'disabled') {
    return t('common.disabled');
  }
  return value || '';
}

function formatGender(value) {
  if (value === 'Male') {
    return t('common.male');
  }
  if (value === 'Female') {
    return t('common.female');
  }
  return value || '-';
}

function formatEnrollmentStatus(value) {
  if (['enrolled', 'completed', 'dropped'].includes(value)) {
    return t(`status.${value}`);
  }
  return value || '-';
}

function renderEntityForm(title, fields, onSubmit) {
  const wrapper = document.createElement('section');
  wrapper.className = 'panel';
  wrapper.innerHTML = `
    <div class="panel-header">
      <div>
        <p class="eyebrow">${t('common.edit')}</p>
        <h2>${title}</h2>
      </div>
    </div>
  `;

  const form = document.createElement('form');
  form.className = 'form-grid';
  form.innerHTML = fields.map(renderFieldMarkup).join('');

  const saveBtn = document.createElement('button');
  saveBtn.type = 'submit';
  saveBtn.className = 'primary-btn';
  saveBtn.textContent = t('common.save');

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.className = 'secondary-btn';
  cancelBtn.textContent = t('common.closeForm');
  cancelBtn.addEventListener('click', () => {
    elements.moduleForm.innerHTML = '';
  });

  const actions = document.createElement('div');
  actions.className = 'form-actions full-span';
  actions.appendChild(saveBtn);
  actions.appendChild(cancelBtn);
  form.appendChild(actions);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());
    saveBtn.disabled = true;
    saveBtn.textContent = t('messages.saving');
    try {
      await onSubmit(payload);
      elements.moduleForm.innerHTML = '';
      setModuleStatus(t('messages.saved'), 'success');
    } catch (error) {
      setModuleStatus(localizeApiMessage(error.message), 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = t('common.save');
    }
  });

  wrapper.appendChild(form);
  elements.moduleForm.innerHTML = '';
  elements.moduleForm.appendChild(wrapper);
}

function renderFieldMarkup(item) {
  const requiredLabel = item.required ? ' data-required-label' : '';
  const requiredAttr = item.required ? ' required' : '';
  const label = escapeHtml(item.label);
  const value = escapeHtml(item.value ?? '');
  const placeholder = escapeHtml(item.placeholder || '');

  if (item.type === 'textarea') {
    return `
      <label>
        <span${requiredLabel}>${label}</span>
        <textarea name="${escapeHtml(item.name)}"${requiredAttr}>${value}</textarea>
      </label>
    `;
  }

  if (item.type === 'select') {
    return `
      <label>
        <span${requiredLabel}>${label}</span>
        <select name="${escapeHtml(item.name)}"${requiredAttr}>
          ${(item.options || [])
            .map(normalizeOption)
            .map((option) => `<option value="${escapeHtml(option.value)}" ${String(item.value) === String(option.value) ? 'selected' : ''}>${escapeHtml(option.label)}</option>`)
            .join('')}
        </select>
      </label>
    `;
  }

  return `
    <label>
      <span${requiredLabel}>${label}</span>
      <input name="${escapeHtml(item.name)}" type="${escapeHtml(item.type || 'text')}" value="${value}" placeholder="${placeholder}"${requiredAttr} />
    </label>
  `;
}

function renderTable(headers, rows, emptyText) {
  if (!rows.length) {
    return `<div class="empty-state">${escapeHtml(emptyText)}</div>`;
  }

  return `
    <div class="table-meta">${escapeHtml(t('common.records', { count: rows.length }))}</div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `
                <tr>${row.map((cell) => `<td>${renderTableCell(cell)}</td>`).join('')}</tr>
              `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderTableCell(cell) {
  if (cell === undefined || cell === null || cell === '') {
    return '-';
  }
  const text = String(cell);
  if (text.startsWith('<div class="inline-actions"')) {
    return text;
  }
  return escapeHtml(text);
}

function actionButtons(actions) {
  const id = `actions-${Math.random().toString(36).slice(2)}`;
  setTimeout(() => {
    const container = document.getElementById(id);
    if (!container) {
      return;
    }
    actions.forEach(([label, handler]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = label === 'Delete' || label === t('common.delete') ? 'danger-btn' : 'secondary-btn';
      button.textContent = label;
      button.addEventListener('click', handler);
      container.appendChild(button);
    });
  }, 0);
  return `<div class="inline-actions" id="${id}"></div>`;
}

async function deleteRecord(url) {
  if (!confirm(t('messages.confirmDeletion'))) {
    return;
  }
  try {
    await apiFetch(url, { method: 'DELETE' });
    await refreshLookups();
    await renderModule(state.activeModule);
    setModuleStatus(t('messages.deleted'), 'success');
  } catch (error) {
    setModuleStatus(localizeApiMessage(error.message), 'error');
  }
}

function lookupOptions(key, valueKey, labelKeyOrFn) {
  const items = state.lookups?.[key] || [];
  return items.map((item) => ({
    value: item[valueKey],
    label: typeof labelKeyOrFn === 'function' ? labelKeyOrFn(item) : item[labelKeyOrFn],
  }));
}

function field(name, label, value = '', type = 'text', options = [], config = {}) {
  return { name, label, value, type, options, ...config };
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function defaultAvatarDataUrl(name = '') {
  const initial = String(name || '').trim().charAt(0).toUpperCase() || 'U';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
      <rect width="160" height="160" rx="80" fill="#225a4e"/>
      <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle"
        font-family="Arial, sans-serif" font-size="64" font-weight="700" fill="#fffaf2">${escapeHtml(initial)}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function resizeAvatarFile(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error(t('profile.avatarInvalid')));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error(t('profile.avatarInvalid')));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error(t('profile.avatarInvalid')));
      image.onload = () => {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext('2d');
        const side = Math.min(image.width, image.height);
        const sourceX = Math.max(0, (image.width - side) / 2);
        const sourceY = Math.max(0, (image.height - side) / 2);
        context.drawImage(image, sourceX, sourceY, side, side, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        if (dataUrl.length > 900000) {
          reject(new Error(t('profile.avatarTooLarge')));
          return;
        }
        resolve(dataUrl);
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function normalizeOption(option) {
  if (typeof option === 'object') {
    return option;
  }
  if (option === '') {
    return { value: option, label: t('common.all') };
  }
  if (['system_admin', 'academic_admin', 'teacher', 'student'].includes(option)) {
    return { value: option, label: t(`roles.${option}`) };
  }
  if (['active', 'disabled'].includes(option)) {
    return { value: option, label: formatStatus(option) };
  }
  if (['enrolled', 'completed', 'dropped'].includes(option)) {
    return { value: option, label: formatEnrollmentStatus(option) };
  }
  return { value: option, label: option };
}

function formatDate(value) {
  if (!value) {
    return '-';
  }
  return String(value).slice(0, 10);
}

async function apiFetch(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(options.skipAuth ? {} : { Authorization: `Bearer ${state.token}` }),
      },
      body: options.body,
    });
  } catch (error) {
    throw new Error(t('messages.networkFailed'));
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && !options.skipAuth) {
      expireSession();
    }
    throw new Error(data.message || t('messages.requestFailed'));
  }

  return data;
}
