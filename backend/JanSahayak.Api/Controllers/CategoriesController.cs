using JanSahayak.Api.Data;
using JanSahayak.Api.Dtos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JanSahayak.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _db;

    public CategoriesController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/categories (public - needed by the complaint form later)
    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<List<CategoryDto>>> GetAll()
    {
        var list = await _db.Categories
            .OrderBy(c => c.CategoryName)
            .Select(c => new CategoryDto
            {
                Id = c.CategoryID,
                Name = c.CategoryName,
                DefaultDepartmentId = c.DefaultDeptID,
                DefaultDepartmentName = c.DefaultDept!.DeptName,
                SlaDays = c.SLA_Days
            })
            .ToListAsync();

        return Ok(list);
    }
}
