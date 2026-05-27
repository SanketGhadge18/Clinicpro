import { Component, inject } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService, Profile } from '../services/profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, NgIf],
  template: `
    <div class="profile-page">
      <h1>My Profile</h1>
      
      <div class="profile-grid">
        <div class="profile-card">
          <h2>Personal Information</h2>
          <form (ngSubmit)="updateProfile()">
            <div class="form-group">
              <label>Full Name</label>
              <input [(ngModel)]="profile.name" name="name">
            </div>
            <div class="form-group">
              <label>Email</label>
              <input [(ngModel)]="profile.email" name="email" type="email">
            </div>
            <div class="form-group">
              <label>Phone</label>
              <input [(ngModel)]="profile.phone" name="phone" type="tel">
            </div>
            <button type="submit" class="btn-primary" [disabled]="loading">
              {{ loading ? 'Updating...' : 'Update Profile' }}
            </button>
          </form>
        </div>
        
        <div class="profile-card">
          <h2>Emergency Contact</h2>
          <div>{{profile.emergencyContact}}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }
    @media (max-width: 768px) {
      .profile-grid {
        grid-template-columns: 1fr;
      }
    }
    .profile-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }
    input {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
    }
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `]
})
export class ProfileComponent {
  private profileService = inject(ProfileService);
  profile: Profile = { name: '', email: '', phone: '', emergencyContact: '' };
  loading = false;

  constructor() {
    this.loadProfile();
  }

  loadProfile() {
    this.profileService.getProfile().subscribe(profile => {
      this.profile = profile;
    });
  }

  updateProfile() {
    this.loading = true;
    this.profileService.updateProfile(this.profile).subscribe({
      next: (updatedProfile) => {
        this.profile = updatedProfile;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}

