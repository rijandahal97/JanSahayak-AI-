namespace JanSahayak.Api.Models;

// ERD table: Users (login account for every person: citizen, staff, admin)
public class User
{
    public int UserID { get; set; }
    public int RoleID { get; set; }
    public Role? Role { get; set; }

    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public bool IsActive { get; set; } = true;

    // One user has at most one profile (Citizen OR Staff)
    public Citizen? CitizenProfile { get; set; }
    public StaffMember? StaffProfile { get; set; }
}
