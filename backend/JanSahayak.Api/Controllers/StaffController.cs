using JanSahayak.Api.Data;
using JanSahayak.Api.Dtos;
using JanSahayak.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JanSahayak.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class StaffController : ControllerBase
{
    private readonly AppDbContext _db;

    public StaffController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/staff (Admin only)
    [HttpGet]
    public async Task<ActionResult<List<StaffDto>>> GetAll()
    {
        var list = await _db.Staff
            .OrderBy(s => s.User!.FullName)
            .Select(s => new StaffDto
            {
                Id = s.StaffID,
                UserId = s.UserID,
                FullName = s.User!.FullName,
                Email = s.User.Email,
                Phone = s.User.PhoneNumber,
                Designation = s.Designation,
                DepartmentId = s.DepartmentID,
                DepartmentName = s.Department!.DeptName,
                CurrentLoad = s.CurrentLoad,
                IsActive = s.User.IsActive
            })
            .ToListAsync();

        return Ok(list);
    }

    // POST /api/staff (Admin only) -> creates a Users row (role Staff) + a Staff profile row
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateStaffRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();

        if (await _db.Users.AnyAsync(u => u.Email == email))
            return Conflict(new { message = "An account with this email already exists." });

        var dept = await _db.Departments.FindAsync(request.DepartmentId);
        if (dept == null)
            return BadRequest(new { message = "Selected department does not exist." });

        var user = new User
        {
            FullName = request.FullName.Trim(),
            Email = email,
            PhoneNumber = request.Phone?.Trim(),
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            RoleID = DbSeeder.StaffRoleId,
            StaffProfile = new StaffMember
            {
                DepartmentID = dept.DepartmentID,
                Designation = request.Designation?.Trim()
            }
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();   // saves both rows together

        return Ok(new StaffDto
        {
            Id = user.StaffProfile!.StaffID,
            UserId = user.UserID,
            FullName = user.FullName,
            Email = user.Email,
            Phone = user.PhoneNumber,
            Designation = user.StaffProfile.Designation,
            DepartmentId = dept.DepartmentID,
            DepartmentName = dept.DeptName,
            CurrentLoad = 0,
            IsActive = true
        });
    }

    // PUT /api/staff/5/active?value=false (Admin only) -> activate / deactivate the login account
    [HttpPut("{id:int}/active")]
    public async Task<IActionResult> SetActive(int id, [FromQuery] bool value)
    {
        var staff = await _db.Staff.Include(s => s.User).FirstOrDefaultAsync(s => s.StaffID == id);
        if (staff == null || staff.User == null) return NotFound(new { message = "Staff member not found." });

        staff.User.IsActive = value;
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
