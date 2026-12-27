using JanSahayak.Api.Data;
using JanSahayak.Api.Dtos;
using JanSahayak.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JanSahayak.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DepartmentsController : ControllerBase
{
    private readonly AppDbContext _db;

    public DepartmentsController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/departments (any logged-in user)
    [HttpGet]
    public async Task<ActionResult<List<DepartmentDto>>> GetAll()
    {
        var list = await _db.Departments
            .OrderBy(d => d.DeptName)
            .Select(d => new DepartmentDto
            {
                Id = d.DepartmentID,
                Name = d.DeptName,
                HeadOfDept = d.HeadOfDept,
                ContactNumber = d.ContactNumber,
                StaffCount = d.StaffMembers.Count
            })
            .ToListAsync();

        return Ok(list);
    }

    // POST /api/departments (Admin only)
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] CreateDepartmentRequest request)
    {
        var name = request.Name.Trim();

        if (await _db.Departments.AnyAsync(d => d.DeptName == name))
            return Conflict(new { message = "A department with this name already exists." });

        var dept = new Department
        {
            DeptName = name,
            HeadOfDept = request.HeadOfDept?.Trim(),
            ContactNumber = request.ContactNumber?.Trim()
        };

        _db.Departments.Add(dept);
        await _db.SaveChangesAsync();

        return Ok(new DepartmentDto
        {
            Id = dept.DepartmentID,
            Name = dept.DeptName,
            HeadOfDept = dept.HeadOfDept,
            ContactNumber = dept.ContactNumber,
            StaffCount = 0
        });
    }
}
