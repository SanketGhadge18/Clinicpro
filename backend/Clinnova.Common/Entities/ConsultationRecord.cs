using System.ComponentModel.DataAnnotations.Schema;

namespace Clinnova.Common.Entities;

[Table("ConsultationRecords")]
public class ConsultationRecord : BaseEntity
{
    public DateTime ConsultationDate { get; set; }
    public string ChiefComplaint { get; set; } = string.Empty;
    public string SymptomsNotes { get; set; } = string.Empty;
    public string Diagnosis { get; set; } = string.Empty;
    public string AdviceInstructions { get; set; } = string.Empty;
    public string? RecommendedTests { get; set; }
    public DateTime? FollowUpDate { get; set; }
    
    public string AppointmentId { get; set; } = string.Empty;
    public string DoctorId { get; set; } = string.Empty;
    public string PatientId { get; set; } = string.Empty;
    
    [ForeignKey("AppointmentId")]
    public virtual Appointment Appointment { get; set; } = null!;
    
    [ForeignKey("DoctorId")]
    public virtual Doctor Doctor { get; set; } = null!;
    
    [ForeignKey("PatientId")]
    public virtual Patient Patient { get; set; } = null!;
    
    public virtual ICollection<Prescription> Prescriptions { get; set; } = new List<Prescription>();
}

