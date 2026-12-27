namespace JanSahayak.Api.Models;

// ERD table: Categories
public class Category
{
    public int CategoryID { get; set; }
    public int DefaultDeptID { get; set; }
    public Department? DefaultDept { get; set; }

    public string CategoryName { get; set; } = string.Empty;
    public int SLA_Days { get; set; }
}
