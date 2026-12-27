-- Run in SQL Server Management Studio (SSMS) connected to Rijan\SQLEXPRESS
USE JanSahayakDb;
GO

-- 1) All users with their role (password is stored as a BCrypt hash, never plain text)
SELECT u.UserID, u.FullName, u.Email, r.RoleName, u.IsActive, u.CreatedAt,
       LEFT(u.PasswordHash, 20) + '...' AS PasswordHashPreview
FROM dbo.Users u
JOIN dbo.Roles r ON r.RoleID = u.RoleID;

-- 2) Departments
SELECT * FROM dbo.Roles;
SELECT * FROM dbo.Departments;
SELECT * FROM dbo.Citizens;

-- 3) Categories and the department that normally handles them
SELECT c.CategoryID, c.CategoryName, d.DeptName AS DefaultDepartment, c.SLA_Days
FROM dbo.Categories c
JOIN dbo.Departments d ON d.DepartmentID = c.DefaultDeptID;

-- 4) Staff with their department
SELECT s.StaffID, u.FullName, u.Email, s.Designation, d.DeptName AS Department, s.CurrentLoad, u.IsActive
FROM dbo.Staff s
JOIN dbo.Users u ON u.UserID = s.UserID
JOIN dbo.Departments d ON d.DepartmentID = s.DepartmentID;

-- 5) Number of users per role
SELECT r.RoleName, COUNT(*) AS Total
FROM dbo.Users u JOIN dbo.Roles r ON r.RoleID = u.RoleID
GROUP BY r.RoleName;

-- 6) Migration history (proof that the schema is version-controlled)
SELECT * FROM dbo.__EFMigrationsHistory;
