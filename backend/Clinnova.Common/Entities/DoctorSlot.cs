using System.ComponentModel.DataAnnotations.Schema;

namespace Clinnova.Common.Entities;

[Table("DoctorSlots")]
public class DoctorSlot : BaseEntity
{
    public DateTime SlotDate { get; set; }
    public TimeSpan SlotTime { get; set; }
    public bool IsAvailable { get; set; } = true;
    public string DoctorId { get; set; } = string.Empty;
    
    [ForeignKey("DoctorId")]
    public virtual Doctor Doctor { get; set; } = null!;
}

