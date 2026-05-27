using Microsoft.AspNetCore.Identity;

namespace Clinnova.Common.Entities;

public class ApplicationUser : IdentityUser
{
    public string FullName { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
    
    // Role-specific navigation
    public virtual Patient? Patient { get; set; }
    public virtual Doctor? Doctor { get; set; }
}

