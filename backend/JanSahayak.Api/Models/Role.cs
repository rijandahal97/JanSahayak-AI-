namespace JanSahayak.Api.Models;

// ERD table: Roles
public class Role
{
    public int RoleID { get; set; }
    public string RoleName { get; set; } = string.Empty;   // Citizen, Staff, Admin
    public string? Description { get; set; }

    public ICollection<User> Users { get; set; } = new List<User>();
}
