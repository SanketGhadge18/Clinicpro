using System.ComponentModel.DataAnnotations.Schema;

namespace Clinnova.Common.Entities;

[Table("Prescriptions")]
public class Prescription : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string ConsultationId { get; set; } = string.Empty;
    
    [ForeignKey("ConsultationId")]
    public virtual ConsultationRecord Consultation { get; set; } = null!;
    
    public virtual ICollection<PrescriptionMedicine> Medicines { get; set; } = new List<PrescriptionMedicine>();
}

