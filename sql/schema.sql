DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS teaching_assignments;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS teachers;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS departments;

CREATE TABLE departments (
    department_id SERIAL PRIMARY KEY,
    department_code VARCHAR(20) NOT NULL UNIQUE,
    department_name VARCHAR(100) NOT NULL,
    office_location VARCHAR(100),
    office_phone VARCHAR(20),
    description VARCHAR(255)
);

CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(128) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(30) NOT NULL,
    department_id INTEGER REFERENCES departments(department_id),
    phone VARCHAR(20),
    email VARCHAR(100),
    avatar_url TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_user_role CHECK (role IN ('system_admin', 'academic_admin', 'teacher', 'student')),
    CONSTRAINT chk_user_status CHECK (status IN ('active', 'disabled'))
);

CREATE TABLE teachers (
    teacher_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
    teacher_no VARCHAR(30) NOT NULL UNIQUE,
    department_id INTEGER REFERENCES departments(department_id),
    title VARCHAR(50),
    hire_date DATE,
    expertise VARCHAR(255)
);

CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
    student_no VARCHAR(30) NOT NULL UNIQUE,
    department_id INTEGER REFERENCES departments(department_id),
    major VARCHAR(100) NOT NULL,
    class_name VARCHAR(100) NOT NULL,
    enrollment_year INTEGER NOT NULL,
    gender VARCHAR(10),
    birth_date DATE
);

CREATE TABLE courses (
    course_id SERIAL PRIMARY KEY,
    course_code VARCHAR(30) NOT NULL UNIQUE,
    course_name VARCHAR(100) NOT NULL,
    department_id INTEGER REFERENCES departments(department_id),
    credits NUMERIC(4,1) NOT NULL,
    total_hours INTEGER NOT NULL,
    capacity INTEGER NOT NULL,
    semester VARCHAR(30) NOT NULL,
    description VARCHAR(255)
);

CREATE TABLE teaching_assignments (
    assignment_id SERIAL PRIMARY KEY,
    course_id INTEGER NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
    teacher_id INTEGER NOT NULL REFERENCES teachers(teacher_id) ON DELETE CASCADE,
    academic_year VARCHAR(20) NOT NULL,
    classroom VARCHAR(50),
    schedule_text VARCHAR(100),
    UNIQUE (course_id, teacher_id, academic_year)
);

CREATE TABLE enrollments (
    enrollment_id SERIAL PRIMARY KEY,
    course_id INTEGER NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
    student_id INTEGER NOT NULL REFERENCES students(student_id) ON DELETE CASCADE,
    assignment_id INTEGER REFERENCES teaching_assignments(assignment_id) ON DELETE SET NULL,
    enroll_date DATE NOT NULL DEFAULT CURRENT_DATE,
    score NUMERIC(5,2),
    grade_point NUMERIC(3,1),
    status VARCHAR(20) NOT NULL DEFAULT 'enrolled',
    UNIQUE (course_id, student_id),
    CONSTRAINT chk_enrollment_status CHECK (status IN ('enrolled', 'completed', 'dropped'))
);

CREATE OR REPLACE FUNCTION update_modified_time()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE PROCEDURE update_modified_time();
