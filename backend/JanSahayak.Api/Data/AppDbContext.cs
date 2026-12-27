using JanSahayak.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace JanSahayak.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Role> Roles => Set<Role>();
    public DbSet<User> Users => Set<User>();
    public DbSet<Citizen> Citizens => Set<Citizen>();
    public DbSet<Department> Departments => Set<Department>();
    public DbSet<StaffMember> Staff => Set<StaffMember>();
    public DbSet<Category> Categories => Set<Category>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Role>(e =>
        {
            e.ToTable("Roles");
            e.HasKey(x => x.RoleID);
            e.Property(x => x.RoleName).IsRequired().HasMaxLength(50);
            e.HasIndex(x => x.RoleName).IsUnique();
            e.Property(x => x.Description).HasMaxLength(200);
        });

        modelBuilder.Entity<User>(e =>
        {
            e.ToTable("Users");
            e.HasKey(x => x.UserID);
            e.Property(x => x.FullName).IsRequired().HasMaxLength(100);
            e.Property(x => x.Email).IsRequired().HasMaxLength(100);
            e.HasIndex(x => x.Email).IsUnique();
            e.Property(x => x.PasswordHash).IsRequired().HasMaxLength(255);
            e.Property(x => x.PhoneNumber).HasMaxLength(20);
            e.HasOne(x => x.Role).WithMany(r => r.Users).HasForeignKey(x => x.RoleID).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Citizen>(e =>
        {
            e.ToTable("Citizens");
            e.HasKey(x => x.CitizenID);
            e.Property(x => x.Address).HasMaxLength(255);
            e.Property(x => x.VerificationStatus).IsRequired().HasMaxLength(20);
            e.HasOne(x => x.User).WithOne(u => u.CitizenProfile).HasForeignKey<Citizen>(x => x.UserID).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Department>(e =>
        {
            e.ToTable("Departments");
            e.HasKey(x => x.DepartmentID);
            e.Property(x => x.DeptName).IsRequired().HasMaxLength(100);
            e.HasIndex(x => x.DeptName).IsUnique();
            e.Property(x => x.HeadOfDept).HasMaxLength(100);
            e.Property(x => x.ContactNumber).HasMaxLength(20);
        });

        modelBuilder.Entity<StaffMember>(e =>
        {
            e.ToTable("Staff");
            e.HasKey(x => x.StaffID);
            e.Property(x => x.Designation).HasMaxLength(100);
            e.HasOne(x => x.User).WithOne(u => u.StaffProfile).HasForeignKey<StaffMember>(x => x.UserID).OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.Department).WithMany(d => d.StaffMembers).HasForeignKey(x => x.DepartmentID).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Category>(e =>
        {
            e.ToTable("Categories");
            e.HasKey(x => x.CategoryID);
            e.Property(x => x.CategoryName).IsRequired().HasMaxLength(100);
            e.HasIndex(x => x.CategoryName).IsUnique();
            e.HasOne(x => x.DefaultDept).WithMany().HasForeignKey(x => x.DefaultDeptID).OnDelete(DeleteBehavior.Restrict);
        });

        // ---------- Starter data (fixed IDs and dates so migrations stay stable) ----------
        var seedDate = new DateTime(2026, 12, 27, 0, 0, 0, DateTimeKind.Utc);

        modelBuilder.Entity<Role>().HasData(
            new Role { RoleID = 1, RoleName = "Citizen", Description = "Reports and tracks local problems" },
            new Role { RoleID = 2, RoleName = "Staff", Description = "Department staff who resolve complaints" },
            new Role { RoleID = 3, RoleName = "Admin", Description = "Municipal administrator who verifies and assigns" }
        );

        modelBuilder.Entity<Department>().HasData(
            new Department { DepartmentID = 1, DeptName = "Roads and Infrastructure", CreatedAt = seedDate },
            new Department { DepartmentID = 2, DeptName = "Water Supply", CreatedAt = seedDate },
            new Department { DepartmentID = 3, DeptName = "Waste Management", CreatedAt = seedDate },
            new Department { DepartmentID = 4, DeptName = "Drainage and Sewerage", CreatedAt = seedDate },
            new Department { DepartmentID = 5, DeptName = "Electrical Section", CreatedAt = seedDate }
        );

        modelBuilder.Entity<Category>().HasData(
            new Category { CategoryID = 1, CategoryName = "Road damage", DefaultDeptID = 1, SLA_Days = 7 },
            new Category { CategoryID = 2, CategoryName = "Water supply", DefaultDeptID = 2, SLA_Days = 3 },
            new Category { CategoryID = 3, CategoryName = "Garbage", DefaultDeptID = 3, SLA_Days = 2 },
            new Category { CategoryID = 4, CategoryName = "Drainage", DefaultDeptID = 4, SLA_Days = 4 },
            new Category { CategoryID = 5, CategoryName = "Street lights", DefaultDeptID = 5, SLA_Days = 5 }
        );
    }
}
