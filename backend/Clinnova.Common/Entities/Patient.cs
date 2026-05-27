using System.ComponentModel.DataAnnotations.Schema;

namespace Clinnova.Common.Entities;

[Table("Patients")]
public class Patient : BaseEntity
{
    public string FullName { get; set; } = string.Empty;
    public DateTime? DateOfBirth { get; set; }
    public string Gender { get; set; } = "Other";
    public string Phone { get; set; } = string.Empty;
    public string? Address { get; set; }
    public string? Allergies { get; set; }
    
    public string UserId { get; set; } = string.Empty;
    
    [ForeignKey("UserId")]
    public virtual ApplicationUser User { get; set; } = null!;
    
    public virtual ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
    public virtual ICollection<ConsultationRecord> Consultations { get; set; } = new List<ConsultationRecord>();
}

