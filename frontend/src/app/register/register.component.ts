import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Create Clinnova Account</h2>
        <p>Join to book appointments with top doctors</p>
        
        <form (ngSubmit)="onRegister()">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" [(ngModel)]="registerForm.name" name="name" required>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="registerForm.email" name="email" required>
          </div>
          <div class="form-group">
            <label>Phone</label>
            <input type="tel" [(ngModel)]="registerForm.phone" name="phone">
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="registerForm.password" name="password" required>
          </div>
          <div *ngIf="error" class="error">{{error}}</div>
          <button type="submit" class="btn-primary full-width" [disabled]="loading">
            {{ loading ? 'Registering...' : 'Register' }}
          </button>
        </form>
        
        <p class="text-center">
          Already have an account? <a routerLink="/login">Login here</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1rem;
    }
    .auth-card {
      background: white;
      padding: 3rem;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 400px;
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
      font-size: 1rem;
      transition: border-color 0.2s;
    }
    input:focus {
      outline: none;
      border-color: #667eea;
    }
    .full-width {
      width: 100%;
    }
    .text-center {
      text-align: center;
    }
    .error {
      color: #ef4444;
      font-size: 0.875rem;
      margin-bottom: 1rem;
      padding: 0.5rem;
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 4px;
    }
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `]
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm = { name: '', email: '', phone: '', password: '' };
  loading = false;
  error = '';

  onRegister() {
    this.loading = true;
    this.error = '';
    this.authService.register(this.registerForm).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        const status = err?.status;
        const message = err?.error?.message ?? err?.message ?? 'Unknown error';
        this.error = `Registration failed (${status ?? 'no-status'}): ${message}`;
        // Useful for debugging connection/CORS issues
        // eslint-disable-next-line no-console
        console.error('Register failed:', err);
        this.loading = false;
      }
    });
  }
}



