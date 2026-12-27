using System.Security.Claims;
using JanSahayak.Api.Data;
using JanSahayak.Api.Dtos;
using JanSahayak.Api.Models;
using JanSahayak.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JanSahayak.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly TokenService _tokens;

    public AuthController(AppDbContext db, TokenService tokens)
    {
        _db = db;
        _tokens = tokens;
    }

    // POST /api/auth/register -> creates a Users row (role Citizen) + a Citizens profile row
    [HttpPost("register")]
    [AllowAnonymous]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();

        if (await _db.Users.AnyAsync(u => u.Email == email))
            return Conflict(new { message = "An account with this email already exists." });

        var user = new User
        {
            FullName = request.FullName.Trim(),
            Email = email,
            PhoneNumber = request.Phone?.Trim(),
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            RoleID = DbSeeder.CitizenRoleId,
            CitizenProfile = new Citizen
            {
                Address = request.Address?.Trim(),
                WardNumber = request.WardNumber
            }
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        user.Role = await _db.Roles.FirstAsync(r => r.RoleID == user.RoleID);
        return Ok(BuildResponse(user));
    }

    // POST /api/auth/login -> returns JWT token
    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await LoadUsers().FirstOrDefaultAsync(u => u.Email == email);

        if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            return Unauthorized(new { message = "Invalid email or password." });

        if (!user.IsActive)
            return Unauthorized(new { message = "This account is deactivated. Contact the administrator." });

        return Ok(BuildResponse(user));
    }

    // GET /api/auth/me -> current logged-in user (needs token)
    [HttpGet("me")]
    [Authorize]
    public async Task<IActionResult> Me()
    {
        var idText = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!int.TryParse(idText, out var id)) return Unauthorized();

        var user = await LoadUsers().FirstOrDefaultAsync(u => u.UserID == id);
        if (user == null) return Unauthorized();

        return Ok(ToDto(user));
    }

    // Users with their role and (for staff) department loaded
    private IQueryable<User> LoadUsers()
    {
        return _db.Users
            .Include(u => u.Role)
            .Include(u => u.StaffProfile)
            .ThenInclude(s => s!.Department);
    }

    private AuthResponse BuildResponse(User user)
    {
        var (token, expires) = _tokens.CreateToken(user, user.Role!.RoleName);
        return new AuthResponse { Token = token, ExpiresAt = expires, User = ToDto(user) };
    }

    internal static UserDto ToDto(User user)
    {
        return new UserDto
        {
            Id = user.UserID,
            FullName = user.FullName,
            Email = user.Email,
            Role = user.Role?.RoleName ?? string.Empty,
            DepartmentId = user.StaffProfile?.DepartmentID,
            DepartmentName = user.StaffProfile?.Department?.DeptName,
            IsActive = user.IsActive
        };
    }
}
