using System.Collections.Concurrent;
using System.Net;
using System.Net.Mail;
using System.Security.Cryptography;
using JanSahayak.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JanSahayak.Api.Controllers;

public record ForgotRequest(string Email);
public record ResetRequest(string Email, string Code, string NewPassword);

[ApiController]
[Route("api/password")]
public class PasswordController(AppDbContext db, IConfiguration config) : ControllerBase
{
    private class Entry { public string Code = ""; public DateTime Sent; public int Tries; }
    // Codes are kept in memory: they are cleared when the API restarts
    private static readonly ConcurrentDictionary<string, Entry> Codes = new();

    [HttpPost("forgot")]
    public async Task<IActionResult> Forgot(ForgotRequest request)
    {
        var from = config["Email:User"];
        var pass = config["Email:AppPassword"]?.Replace(" ", "");
        if (string.IsNullOrEmpty(from) || string.IsNullOrEmpty(pass))
            return StatusCode(500, new { message = "Email is not configured on the server." });

        var email = request.Email.Trim().ToLowerInvariant();
        var reply = Ok(new { message = "If this email is registered, a code has been sent." });
        if (Codes.TryGetValue(email, out var old) && DateTime.UtcNow - old.Sent < TimeSpan.FromMinutes(1)) return reply;
        if (!await db.Users.AnyAsync(u => u.Email == email && u.IsActive)) return reply;

        var code = RandomNumberGenerator.GetInt32(100000, 1000000).ToString();
        using var smtp = new SmtpClient("smtp.gmail.com", 587) { EnableSsl = true, Credentials = new NetworkCredential(from, pass) };
        await smtp.SendMailAsync(new MailMessage(from, email, "JanSahayak AI password reset code",
            $"Your code is {code}. It expires in 10 minutes. If you did not ask for it, ignore this email."));
        Codes[email] = new Entry { Code = code, Sent = DateTime.UtcNow };
        return reply;
    }

    [HttpPost("reset")]
    public async Task<IActionResult> Reset(ResetRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        if (request.NewPassword.Length < 8 || request.NewPassword.Length > 100)
            return BadRequest(new { message = "Password must be 8 to 100 characters." });

        var bad = BadRequest(new { message = "Wrong or expired code." });
        if (!Codes.TryGetValue(email, out var e) || DateTime.UtcNow - e.Sent > TimeSpan.FromMinutes(10)) return bad;
        if (Interlocked.Increment(ref e.Tries) > 5 || e.Code != request.Code.Trim()) return bad;

        var user = await db.Users.FirstOrDefaultAsync(u => u.Email == email && u.IsActive);
        if (user == null) return bad;
        user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
        await db.SaveChangesAsync();
        Codes.TryRemove(email, out _);
        return Ok(new { message = "Password changed. You can log in now." });
    }
}