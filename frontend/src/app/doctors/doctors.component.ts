import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { DoctorsService, Doctor } from '../services/doctors.service';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  template: `
    <div class="doctors-page">
      <div class="page-header">
        <h1>Find Doctors</h1>
        <input type="text" placeholder="Search doctors, specialties..." class="search-input">
      </div>
      
      <div class="doctors-grid">
        <div *ngIf="!(doctors$ | async); else doctorsList" class="loading">
          <p>Loading doctors...</p>
        </div>
        <ng-template #doctorsList>
          <div class="doctor-card" *ngFor="let doctor of doctors$ | async">
            <div class="doctor-avatar">Dr</div>
            <div class="doctor-info">
              <h3>{{doctor.name}}</h3>
              <p class="specialty">{{doctor.specialty}}</p>
              <div class="rating">★ {{doctor.rating || 0}}/5</div>
              <div class="availability">{{doctor.availability || 'N/A'}}</div>
            </div>
            <button class="btn-primary">Book Now</button>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .doctors-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .loading {
      grid-column: 1 / -1;
      text-align: center;
      padding: 2rem;
      color: #6b7280;
    }
    .doctor-card {
      display: flex;
      gap: 1rem;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      transition: transform 0.2s;
    }
    .doctor-card:hover {
      transform: translateY(-4px);
    }
    .doctor-avatar {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
    }
    .search-input {
      padding: 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
      max-width: 300px;
    }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
  `]
})
export class DoctorsComponent {
  private doctorsService = inject(DoctorsService);
  doctors$ = this.doctorsService.getDoctors();
}

