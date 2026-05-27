using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Clinnova.Common.Entities;

[Table("Doctors")]
public class Doctor : BaseEntity
{
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Specialization { get; set; } = string.Empty;
    public int ExperienceYears { get; set; }
    public decimal ConsultationFee { get; set; }
    public double Rating { get; set; } = 0.0;
    public string? Bio { get; set; }
    public string Phone { get; set; } = string.Empty;
    
    // Timings
    public TimeSpan StartTime { get; set; } = TimeSpan.FromHours(9);
    public TimeSpan EndTime { get; set; } = TimeSpan.FromHours(18);
    public int SlotDurationMinutes { get; set; } = 30;
    
    public string UserId { get; set; } = string.Empty;
    
    [ForeignKey("UserId")]
    public virtual ApplicationUser User { get; set; } = null!;
    
    public virtual ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
    public virtual ICollection<DoctorSlot> Slots { get; set; } = new List<DoctorSlot>();
    public virtual ICollection<ConsultationRecord> Consultations { get; set; } = new List<ConsultationRecord>();
}

