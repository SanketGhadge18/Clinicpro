using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Clinnova.Common.Entities;

public enum AppointmentStatus
{
    Scheduled,
    Confirmed,
    InProgress,
    Completed,
    Cancelled,
    Rescheduled
}

public enum ConsultationType
{
    Clinic,
    Online
}

[Table("Appointments")]
public class Appointment : BaseEntity
{
    public DateTime AppointmentDate { get; set; }
    public TimeSpan AppointmentTime { get; set; }
    
    [EnumDataType(typeof(AppointmentStatus))]
    public AppointmentStatus Status { get; set; } = AppointmentStatus.Scheduled;
    
    [EnumDataType(typeof(ConsultationType))]
    public ConsultationType Type { get; set; } = ConsultationType.Clinic;
    
    public string? SymptomsNote { get; set; }
    
    public string DoctorId { get; set; } = string.Empty;
    public string PatientId { get; set; } = string.Empty;
    
    public virtual Doctor Doctor { get; set; } = null!;
    
    public virtual Patient Patient { get; set; } = null!;
    
    public virtual ConsultationRecord? Consultation { get; set; }

}

