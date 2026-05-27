using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Clinnova.Common.Entities;
using Clinnova.Backend.Data;

namespace Clinnova.Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DoctorsController : ControllerBase
{
    private readonly ClinnovaDbContext _context;

    public DoctorsController(ClinnovaDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetDoctors()
    {
        var doctors = await _context.Doctors
            .Select(d => new {
                d.Id,
                d.FullName,
                d.Specialization,
                d.ExperienceYears,
                d.ConsultationFee,
                d.Rating,
                d.Bio,
                AvailableSlots = _context.DoctorSlots.Where(s => s.IsAvailable).Count()
            })
            .ToListAsync();

        return Ok(doctors);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetDoctor(string id)
    {
        var doctor = await _context.Doctors.FindAsync(id);
        if (doctor == null) return NotFound();

        return Ok(doctor);
    }

    // Additional endpoints for slots, etc.
}

