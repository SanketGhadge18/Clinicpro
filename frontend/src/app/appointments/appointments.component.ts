import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { AppointmentsService, Appointment } from '../services/appointments.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  template: `
    <div class="appointments-page">
      <h1>My Appointments</h1>
      
      <div class="filters">
        <button class="filter-btn active">Upcoming</button>
        <button class="filter-btn">Past</button>
        <button class="filter-btn">Cancelled</button>
      </div>
      
      <div class="appointments-list">
        <div *ngIf="!(appointments$ | async); else appointmentsList" class="loading">
          <p>Loading appointments...</p>
        </div>
        <ng-template #appointmentsList>
          <div class="appointment-item" *ngFor="let appt of appointments$ | async">
            <div class="appt-header">
              <h3>{{appt.doctor}}</h3>
              <span class="status status-{{appt.status}}">{{appt.status | titlecase}}</span>
            </div>
            <div class="appt-details">
              <div>{{appt.date}} at {{appt.time}}</div>
              <button class="btn-primary" *ngIf="appt.status === 'confirmed'">Reschedule</button>
              <button class="btn-secondary">View Details</button>
            </div>
          </div>
        </ng-template>
      </div>
      
      <button class="btn-primary new-appointment">+ New Appointment</button>
    </div>
  `,
  styles: [`
    .appointments-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .appointment-item {
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 1.5rem;
    }
    .status-confirmed { background: #10b981; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem; }
    .status-cancelled { background: #ef4444; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem; }
    .loading {
      text-align: center;
      padding: 2rem;
      color: #6b7280;
    }
    .filters {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .filter-btn {
      padding: 0.5rem 1rem;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      background: white;
      cursor: pointer;
    }
    .filter-btn.active {
      background: #667eea;
      color: white;
    }
    .btn-primary, .btn-secondary {
      padding: 0.5rem 1rem;
      border-radius: 8px;
      cursor: pointer;
      border: none;
    }
    .btn-secondary {
      margin-left: 0.5rem;
    }

    .new-appointment {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      font-size: 1.5rem;
      box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
    }
  `]
})
export class AppointmentsComponent {
  private appointmentsService = inject(AppointmentsService);
  appointments$ = this.appointmentsService.getAppointments();
}

