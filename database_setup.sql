-- =====================================================
-- PIMS - Project Information Management System
-- Database Setup Script for SQL Server
-- Created: June 3, 2026
-- =====================================================

-- Step 1: Create Database
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'ProjectSWP391')
BEGIN
    CREATE DATABASE ProjectSWP391;
END
GO

-- Step 2: Use the database
USE ProjectSWP391;
GO

-- Step 3: Create Tables

-- Users Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'users')
BEGIN
    CREATE TABLE users (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        username NVARCHAR(255) NOT NULL UNIQUE,
        password NVARCHAR(255) NOT NULL,
        role NVARCHAR(50) NOT NULL,
        approved BIT NOT NULL DEFAULT 0,
        profile_complete BIT NOT NULL DEFAULT 0,
        full_name NVARCHAR(255),
        phone NVARCHAR(20),
        department NVARCHAR(255),
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE()
    );
    
    CREATE INDEX idx_users_username ON users(username);
    CREATE INDEX idx_users_role ON users(role);
    CREATE INDEX idx_users_approved ON users(approved);
    PRINT 'Table users created successfully';
END
ELSE
BEGIN
    PRINT 'Table users already exists';
END
GO

-- Projects Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'projects')
BEGIN
    CREATE TABLE projects (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(255) NOT NULL,
        description NVARCHAR(MAX),
        status NVARCHAR(50) NOT NULL,
        start_date DATETIME NOT NULL,
        end_date DATETIME,
        group_id NVARCHAR(50) NOT NULL,
        mentor_id BIGINT,
        progress INT DEFAULT 0,
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (mentor_id) REFERENCES users(id) ON DELETE SET NULL
    );
    
    CREATE INDEX idx_projects_group_id ON projects(group_id);
    CREATE INDEX idx_projects_status ON projects(status);
    CREATE INDEX idx_projects_mentor_id ON projects(mentor_id);
    PRINT 'Table projects created successfully';
END
ELSE
BEGIN
    PRINT 'Table projects already exists';
END
GO

-- Tasks Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'tasks')
BEGIN
    CREATE TABLE tasks (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        title NVARCHAR(255) NOT NULL,
        description NVARCHAR(MAX),
        status NVARCHAR(50) NOT NULL,
        priority INT NOT NULL,
        project_id BIGINT NOT NULL,
        assigned_to_id BIGINT,
        due_date DATETIME NOT NULL,
        progress INT DEFAULT 0,
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
        FOREIGN KEY (assigned_to_id) REFERENCES users(id) ON DELETE SET NULL
    );
    
    CREATE INDEX idx_tasks_project_id ON tasks(project_id);
    CREATE INDEX idx_tasks_status ON tasks(status);
    CREATE INDEX idx_tasks_assigned_to_id ON tasks(assigned_to_id);
    PRINT 'Table tasks created successfully';
END
ELSE
BEGIN
    PRINT 'Table tasks already exists';
END
GO

-- Step 4: Insert Sample Data

-- Insert Admin User
IF NOT EXISTS (SELECT * FROM users WHERE username = 'admin@fpt.edu.vn')
BEGIN
    INSERT INTO users (username, password, role, approved, profile_complete, full_name, phone, department)
    VALUES ('admin@fpt.edu.vn', 'admin123', 'Admin', 1, 1, 'Admin User', '0123456789', 'IT');
    PRINT 'Admin user created';
END
GO

-- Insert Mentor Users
IF NOT EXISTS (SELECT * FROM users WHERE username = 'mentor@fpt.edu.vn')
BEGIN
    INSERT INTO users (username, password, role, approved, profile_complete, full_name, phone, department)
    VALUES 
    ('mentor@fpt.edu.vn', 'mentor123', 'Mentor', 1, 1, 'Dr. Smith', '0123456780', 'IT'),
    ('mentor2@fpt.edu.vn', 'mentor123', 'Mentor', 1, 1, 'Prof. Johnson', '0123456781', 'Business'),
    ('mentor3@fpt.edu.vn', 'mentor123', 'Mentor', 1, 1, 'Ms. Williams', '0123456782', 'Design');
    PRINT 'Mentor users created';
END
GO

-- Insert Committee Users
IF NOT EXISTS (SELECT * FROM users WHERE username = 'committee@fpt.edu.vn')
BEGIN
    INSERT INTO users (username, password, role, approved, profile_complete, full_name, phone, department)
    VALUES 
    ('committee@fpt.edu.vn', 'committee123', 'Committee', 1, 1, 'Chairman Lee', '0123456783', 'Administration'),
    ('committee2@fpt.edu.vn', 'committee123', 'Committee', 1, 1, 'Vice Dean', '0123456784', 'Academic');
    PRINT 'Committee users created';
END
GO

-- Insert Student Users
IF NOT EXISTS (SELECT * FROM users WHERE username = 'student@fpt.edu.vn')
BEGIN
    INSERT INTO users (username, password, role, approved, profile_complete, full_name, phone, department)
    VALUES 
    ('student@fpt.edu.vn', 'student123', 'Student', 1, 1, 'Nguyễn Văn A', '0987654321', 'IT'),
    ('student2@fpt.edu.vn', 'student123', 'Student', 1, 1, 'Trần Thị B', '0987654322', 'IT'),
    ('student3@fpt.edu.vn', 'student123', 'Student', 1, 1, 'Phạm Văn C', '0987654323', 'Business'),
    ('student4@fpt.edu.vn', 'student123', 'Student', 1, 1, 'Hoàng Thị D', '0987654324', 'IT'),
    ('student5@fpt.edu.vn', 'student123', 'Student', 1, 1, 'Võ Văn E', '0987654325', 'IT'),
    ('student6@fpt.edu.vn', 'student123', 'Student', 1, 1, 'Lê Thị F', '0987654326', 'Business'),
    ('student7@fpt.edu.vn', 'student123', 'Student', 1, 1, 'Đặng Văn G', '0987654327', 'Design'),
    ('student8@fpt.edu.vn', 'student123', 'Student', 1, 1, 'Tạ Thị H', '0987654328', 'IT');
    PRINT 'Student users created';
END
GO

-- Insert Sample Projects
IF NOT EXISTS (SELECT * FROM projects WHERE group_id = 'SE1701')
BEGIN
    INSERT INTO projects (name, description, status, start_date, end_date, group_id, mentor_id, progress)
    VALUES 
    ('SmartTeam PIMS', 'Project Information Management System for FPT University', 'In Progress', 
     '2024-01-01', '2024-06-30', 'SE1701', 
     (SELECT id FROM users WHERE username = 'mentor@fpt.edu.vn'), 85),
    
    ('EcoTrack Mobile', 'Environmental tracking mobile application', 'Completed', 
     '2024-01-01', '2024-05-30', 'SE1704', 
     (SELECT id FROM users WHERE username = 'mentor2@fpt.edu.vn'), 100),
    
    ('EduChain Ledger', 'Educational blockchain system for credential verification', 'On Hold', 
     '2024-02-01', '2024-08-31', 'IA1501', 
     (SELECT id FROM users WHERE username = 'mentor@fpt.edu.vn'), 30),
    
    ('AI Assistant Bot', 'Intelligent chatbot for customer service', 'In Progress', 
     '2024-03-01', '2024-07-31', 'AI1604', 
     (SELECT id FROM users WHERE username = 'mentor3@fpt.edu.vn'), 65),
    
    ('Game of Learning', 'Educational game platform', 'Planning', 
     '2024-04-01', '2024-09-30', 'GD1705', 
     (SELECT id FROM users WHERE username = 'mentor2@fpt.edu.vn'), 15),
    
    ('Data Analytics Dashboard', 'Real-time analytics dashboard', 'In Progress', 
     '2024-02-15', '2024-07-15', 'SE1702', 
     (SELECT id FROM users WHERE username = 'mentor@fpt.edu.vn'), 72),
    
    ('Social Network Platform', 'Community-based social network', 'In Progress', 
     '2024-03-15', '2024-08-15', 'SE1703', 
     (SELECT id FROM users WHERE username = 'mentor3@fpt.edu.vn'), 55);
    
    PRINT 'Sample projects created';
END
GO

-- Insert Sample Tasks for each Project
IF NOT EXISTS (SELECT * FROM tasks WHERE title = 'Setup project infrastructure')
BEGIN
    DECLARE @project1_id BIGINT = (SELECT id FROM projects WHERE group_id = 'SE1701' LIMIT 1);
    DECLARE @project2_id BIGINT = (SELECT id FROM projects WHERE group_id = 'SE1704' LIMIT 1);
    DECLARE @project3_id BIGINT = (SELECT id FROM projects WHERE group_id = 'IA1501' LIMIT 1);
    
    DECLARE @student1_id BIGINT = (SELECT id FROM users WHERE username = 'student@fpt.edu.vn');
    DECLARE @student2_id BIGINT = (SELECT id FROM users WHERE username = 'student2@fpt.edu.vn');
    DECLARE @student3_id BIGINT = (SELECT id FROM users WHERE username = 'student3@fpt.edu.vn');
    DECLARE @student4_id BIGINT = (SELECT id FROM users WHERE username = 'student4@fpt.edu.vn');
    
    -- Tasks for Project 1 (SE1701)
    INSERT INTO tasks (title, description, status, priority, project_id, assigned_to_id, due_date, progress)
    VALUES 
    ('Setup project infrastructure', 'Initialize repository and project structure', 'Completed', 3, @project1_id, @student1_id, '2024-02-01', 100),
    ('Design database schema', 'Create database design and entity relationship diagram', 'Completed', 3, @project1_id, @student2_id, '2024-02-15', 100),
    ('Implement authentication module', 'Build user login and registration system', 'In Progress', 3, @project1_id, @student1_id, '2024-04-01', 90),
    ('Create dashboard UI', 'Design and implement dashboard interface', 'In Review', 2, @project1_id, @student3_id, '2024-05-01', 85),
    ('Setup testing environment', 'Configure unit and integration tests', 'To Do', 2, @project1_id, @student4_id, '2024-06-01', 0),
    ('API documentation', 'Write comprehensive API documentation', 'In Progress', 1, @project1_id, @student2_id, '2024-06-15', 60);
    
    -- Tasks for Project 2 (SE1704)
    INSERT INTO tasks (title, description, status, priority, project_id, assigned_to_id, due_date, progress)
    VALUES 
    ('Mobile app development', 'Build iOS/Android application', 'Completed', 3, @project2_id, @student1_id, '2024-04-15', 100),
    ('User testing', 'Conduct user acceptance testing', 'Completed', 2, @project2_id, @student2_id, '2024-05-15', 100),
    ('Deployment preparation', 'Prepare for app store submission', 'Completed', 2, @project2_id, @student3_id, '2024-05-30', 100);
    
    -- Tasks for Project 3 (IA1501)
    INSERT INTO tasks (title, description, status, priority, project_id, assigned_to_id, due_date, progress)
    VALUES 
    ('Research blockchain technology', 'Study blockchain implementation', 'To Do', 3, @project3_id, @student4_id, '2024-05-01', 0),
    ('Design system architecture', 'Plan system design and components', 'To Do', 3, @project3_id, @student1_id, '2024-06-01', 0);
    
    PRINT 'Sample tasks created';
END
GO

-- Step 5: Display Summary Statistics
PRINT '================================================';
PRINT 'Database Setup Complete!';
PRINT '================================================';

SELECT 'Total Users: ' + CAST(COUNT(*) AS NVARCHAR) FROM users;
SELECT 'Total Projects: ' + CAST(COUNT(*) AS NVARCHAR) FROM projects;
SELECT 'Total Tasks: ' + CAST(COUNT(*) AS NVARCHAR) FROM tasks;

PRINT '';
PRINT 'User Summary:';
SELECT role, COUNT(*) AS count FROM users GROUP BY role;

PRINT '';
PRINT 'Project Status Summary:';
SELECT status, COUNT(*) AS count FROM projects GROUP BY status;

PRINT '';
PRINT 'Task Status Summary:';
SELECT status, COUNT(*) AS count FROM tasks GROUP BY status;

PRINT '';
PRINT '================================================';
PRINT 'Sample Login Credentials:';
PRINT '================================================';
PRINT 'Admin: admin@fpt.edu.vn / admin123';
PRINT 'Mentor: mentor@fpt.edu.vn / mentor123';
PRINT 'Committee: committee@fpt.edu.vn / committee123';
PRINT 'Student: student@fpt.edu.vn / student123';
PRINT '================================================';

GO
