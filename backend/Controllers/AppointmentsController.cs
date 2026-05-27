using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Clinnova.Backend.Data;
using Clinnova.Common.Entities;
using Clinnova.Common.DTOs;
using System.Security.Claims;

namespace Clinnova.Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Policy = "PatientOnly")]
public class AppointmentsController : ControllerBase
{
    private readonly ClinnovaDbContext _context;

    public AppointmentsController(ClinnovaDbContext context)
    {
        _context = context;
    }

    [HttpPost("book")]
    public async Task<IActionResult> BookAppointment(BookAppointmentDto dto)
    {
        // Check slot availability
        var slot = await _context.DoctorSlots.FirstOrDefaultAsync(s => s.DoctorId == dto.DoctorId 
            && s.SlotDate.Date == dto.AppointmentDate.Date 
            && s.SlotTime == dto.AppointmentTime 
            && s.IsAvailable);

        if (slot == null) return BadRequest("Slot not available");

        var appointment = new Appointment
        {
            DoctorId = dto.DoctorId,
            PatientId = GetCurrentUserId(), // Impl via claims
            AppointmentDate = dto.AppointmentDate.Date,
            AppointmentTime = dto.AppointmentTime,
            Type = dto.Type,
            SymptomsNote = dto.SymptomsNote,
            Status = AppointmentStatus.Confirmed
        };

        _context.Appointments.Add(appointment);
        slot.IsAvailable = false;
        _context.SaveChanges();

        return Ok(new { message = "Appointment booked successfully", appointmentId = appointment.Id });
    }

    [HttpGet("my-appointments")]
    public async Task<IActionResult> GetMyAppointments()
    {
        var userId = GetCurrentUserId();
        var appointments = await _context.Appointments
            .Include(a => a.Doctor)
            .Where(a => a.PatientId == userId)
            .OrderBy(a => a.AppointmentDate)
            .ToListAsync();

        return Ok(appointments);
    }

    private string GetCurrentUserId()
    {
        return User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value ?? string.Empty;
    }
}

public class BookAppointmentDto
{
    public string DoctorId { get; set; } = string.Empty;
    public DateTime AppointmentDate { get; set; }
    public TimeSpan AppointmentTime { get; set; }
    public ConsultationType Type { get; set; }
    public string SymptomsNote { get; set; } = string.Empty;
}

