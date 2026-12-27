using System.ComponentModel.DataAnnotations;

namespace JanSahayak.Api.Dtos;

public class CreateStaffRequest
{
    [Required, StringLength(100, MinimumLength = 2)]
    public string FullName { get; set; } = string.Empty;

    [Required, EmailAddress, StringLength(100)]
    public string Email { get; set; } = string.Empty;

    [Required, StringLength(100, MinimumLength = 8)]
    public string Password { get; set; } = string.Empty;

    [StringLength(20)]
    public string? Phone { get; set; }

    [StringLength(100)]
    public string? Designation { get; set; }

    [Required]
    public int DepartmentId { get; set; }
}

public class StaffDto
{
    public int Id { get; set; }          // StaffID
    public int UserId { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public string? Designation { get; set; }
    public int DepartmentId { get; set; }
    public string DepartmentName { get; set; } = string.Empty;
    public int CurrentLoad { get; set; }
    public bool IsActive { get; set; }
}

public class CreateDepartmentRequest
{
    [Required, StringLength(100, MinimumLength = 2)]
    public string Name { get; set; } = string.Empty;

    [StringLength(100)]
    public string? HeadOfDept { get; set; }

    [StringLength(20)]
    public string? ContactNumber { get; set; }
}

public class DepartmentDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? HeadOfDept { get; set; }
    public string? ContactNumber { get; set; }
    public int StaffCount { get; set; }
}

public class CategoryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int DefaultDepartmentId { get; set; }
    public string? DefaultDepartmentName { get; set; }
    public int SlaDays { get; set; }
}
