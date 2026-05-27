using System.ComponentModel.DataAnnotations.Schema;

namespace Clinnova.Common.Entities;

[Table("FollowUps")]
public class FollowUp : BaseEntity
{
    public DateTime ScheduledDate { get; set; }
    public string Notes { get; set; } = string.Empty;
    public bool IsCompleted { get; set; } = false;
    
    public string ConsultationId { get; set; } = string.Empty;
    
    [ForeignKey("ConsultationId")]
    public virtual ConsultationRecord Consultation { get; set; } = null!;
}

