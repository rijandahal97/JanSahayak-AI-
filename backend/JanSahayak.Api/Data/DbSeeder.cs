using JanSahayak.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace JanSahayak.Api.Data;

public static class DbSeeder
{
    public const int CitizenRoleId = 1;
    public const int StaffRoleId = 2;
    public const int AdminRoleId = 3;

    // Creates one demo Admin and one demo Staff account (development only).
    public static async Task SeedAsync(AppDbContext db, IConfiguration config)
    {
        var adminEmail = (config["Seed:AdminEmail"] ?? "admin@jansahayak.local").ToLowerInvariant();
        var adminPassword = config["Seed:AdminPassword"] ?? throw new InvalidOperationException("Set Seed:AdminPassword in user-secrets");
        var staffEmail = (config["Seed:StaffEmail"] ?? "staff@jansahayak.local").ToLowerInvariant();
        var staffPassword = config["Seed:StaffPassword"] ?? throw new InvalidOperationException("Set Seed:StaffPassword in user-secrets");

        if (!await db.Users.AnyAsync(u => u.Email == adminEmail))
        {
            db.Users.Add(new User
            {
                FullName = "Admin Officer",
                Email = adminEmail,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(adminPassword),
                RoleID = AdminRoleId
            });
        }

        if (!await db.Users.AnyAsync(u => u.Email == staffEmail))
        {
            db.Users.Add(new User
            {
                FullName = "Sita Thapa",
                Email = staffEmail,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(staffPassword),
                RoleID = StaffRoleId,
                StaffProfile = new StaffMember { DepartmentID = 1, Designation = "Field Staff" }
            });
        }

        await db.SaveChangesAsync();
    }
}
