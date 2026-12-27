namespace JanSahayak.Api.Models;

// ERD table: Citizens (profile of a citizen account)
public class Citizen
{
    public int CitizenID { get; set; }
    public int UserID { get; set; }
    public User? User { get; set; }

    public string? Address { get; set; }
    public int? WardNumber { get; set; }
    public string VerificationStatus { get; set; } = "Unverified";
}
