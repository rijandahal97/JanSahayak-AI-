namespace JanSahayak.Api.Models;

// ERD table: Departments
public class Department
{
    public int DepartmentID { get; set; }
    public string DeptName { get; set; } = string.Empty;
    public string? HeadOfDept { get; set; }
    public string? ContactNumber { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<StaffMember> StaffMembers { get; set; } = new List<StaffMember>();
}
