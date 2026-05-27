import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppointmentsService, Appointment } from '../services/appointments.service';
import { DoctorsService } from '../services/doctors.service';
import { combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, AsyncPipe, RouterLink],
  template: `
    <div class="dashboard">
      <div class="welcome-card">
        <h1>Welcome back!</h1>
        <p>Here's what's happening with your healthcare</p>
      </div>
      
      <div class="stats-grid">
        <div class="card">
          <h3>Upcoming Appointments</h3>
          <p class="stat-number">{{ upcomingCount$ | async }}</p>
        </div>
        <div class="card">
          <h3>Available Doctors</h3>
          <p class="stat-number">{{ doctorsCount$ | async }}</p>
        </div>
        <div class="card">
          <h3>Recent Records</h3>
          <p class="stat-number">3</p>
        </div>
      </div>
      
      <div class="recent-section">
        <h2>Recent Activity</h2>
        <div class="activity-list">
          <div *ngFor="let appt of recentAppointments$ | async" class="activity-item">
            • {{appt.doctor}} - {{appt.date}} {{appt.time}}
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      max-width: 1200px;
      margin: 0 auto;
    }
    .welcome-card {
      text-align: center;
      padding: 3rem 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 20px;
      margin-bottom: 2rem;
      box-shadow: 0 20px 60px rgba(102, 126, 234, 0.25);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      text-align: center;
    }
    .recent-section {
      background: #f8fafc;
      padding: 2rem;
      border-radius: 12px;
    }
    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .activity-item {
      padding: 1rem;
      background: white;
      border-radius: 8px;
      border-left: 4px solid #667eea;
    }
  `]
})
export class DashboardComponent {
  private appointmentsService = inject(AppointmentsService);
  private doctorsService = inject(DoctorsService);

  appointments$ = this.appointmentsService.getAppointments();
  doctors$ = this.doctorsService.getDoctors();

  upcomingCount$ = this.appointments$.pipe(
    map(appointments => appointments.filter(appt => appt.status === 'confirmed').length)
  );

  doctorsCount$ = this.doctors$.pipe(
    map(doctors => doctors.length)
  );

  recentAppointments$ = this.appointments$.pipe(
    map(appointments => appointments.slice(0, 3))
  );
}

