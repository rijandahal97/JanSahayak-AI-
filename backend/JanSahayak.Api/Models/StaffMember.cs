namespace JanSahayak.Api.Models;

// ERD table: Staff (profile of a staff account, belongs to one department)
public class StaffMember
{
    public int StaffID { get; set; }
    public int UserID { get; set; }
    public User? User { get; set; }

    public int DepartmentID { get; set; }
    public Department? Department { get; set; }

    public string? Designation { get; set; }
    public int CurrentLoad { get; set; }
}
