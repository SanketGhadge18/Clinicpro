using System.ComponentModel.DataAnnotations.Schema;

namespace Clinnova.Common.Entities;

[Table("PrescriptionMedicines")]
public class PrescriptionMedicine : BaseEntity
{
    public string MedicineName { get; set; } = string.Empty;
    public string Dosage { get; set; } = string.Empty;
    public string Duration { get; set; } = string.Empty;
    public string Frequency { get; set; } = string.Empty;
    public string Instructions { get; set; } = string.Empty;
    
    public string PrescriptionId { get; set; } = string.Empty;
    
    [ForeignKey("PrescriptionId")]
    public virtual Prescription Prescription { get; set; } = null!;
}

