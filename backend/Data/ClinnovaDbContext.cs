using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Clinnova.Common.Entities;

namespace Clinnova.Backend.Data;

public class ClinnovaDbContext : IdentityDbContext<ApplicationUser>
{
    public ClinnovaDbContext(DbContextOptions<ClinnovaDbContext> options)
        : base(options)
    {
    }

    public override int SaveChanges()
    {
        UpdateTimestamps();
        return base.SaveChanges();
    }

    public override int SaveChanges(bool acceptAllChangesOnSuccess)
    {
        UpdateTimestamps();
        return base.SaveChanges(acceptAllChangesOnSuccess);
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        UpdateTimestamps();
        return base.SaveChangesAsync(cancellationToken);
    }

    public override Task<int> SaveChangesAsync(bool acceptAllChangesOnSuccess, CancellationToken cancellationToken = default)
    {
        UpdateTimestamps();
        return base.SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken);
    }

    private void UpdateTimestamps()
    {
        var entries = ChangeTracker.Entries<BaseEntity>();

        foreach (var entry in entries)
        {
            switch (entry.State)
            {
                case EntityState.Added:
                    entry.Entity.CreatedAt = DateTime.UtcNow;
                    entry.Entity.UpdatedAt = DateTime.UtcNow;
                    break;
                case EntityState.Modified:
                    entry.Entity.UpdatedAt = DateTime.UtcNow;
                    break;
            }
        }
    }

    public DbSet<Doctor> Doctors { get; set; }
    public DbSet<Patient> Patients { get; set; }
    public DbSet<Appointment> Appointments { get; set; }
    public DbSet<DoctorSlot> DoctorSlots { get; set; }
    public DbSet<ConsultationRecord> ConsultationRecords { get; set; }
    public DbSet<Prescription> Prescriptions { get; set; }
    public DbSet<PrescriptionMedicine> PrescriptionMedicines { get; set; }
    public DbSet<FollowUp> FollowUps { get; set; }
        public DbSet<AuditLog> AuditLogs { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        // Avoid multiple cascade path cycles for SQL Server.
        // This is required because several relationships share the same delete behaviors.
        builder.Entity<Appointment>()
            .HasOne(a => a.Doctor)
            .WithMany(d => d.Appointments)
            .HasForeignKey(a => a.DoctorId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<Appointment>()
            .HasOne(a => a.Patient)
            .WithMany(p => p.Appointments)
            .HasForeignKey(a => a.PatientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<ConsultationRecord>()
            .HasOne(c => c.Patient)
            .WithMany(p => p.Consultations)
            .HasForeignKey(c => c.PatientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<ConsultationRecord>()
            .HasOne(c => c.Doctor)
            .WithMany(d => d.Consultations)
            .HasForeignKey(c => c.DoctorId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<ConsultationRecord>()
            .HasOne(c => c.Appointment)
            .WithOne(a => a.Consultation)
            .HasForeignKey<ConsultationRecord>(c => c.AppointmentId)
            .OnDelete(DeleteBehavior.Restrict);

        base.OnModelCreating(builder);

        // Configure entities with indexes, relationships
        builder.Entity<Doctor>().HasIndex(d => d.Email).IsUnique();
        builder.Entity<Patient>().HasIndex(p => p.Phone).IsUnique();

        // Appointment FK relationships are configured in Appointment entity via navigation + [ForeignKey] attributes.
        // Keeping them here is redundant and can create duplicate FK mappings / multiple cascade paths.
        // Additional configurations...

    }
}

