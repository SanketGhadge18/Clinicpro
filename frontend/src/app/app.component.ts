import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe, NgIf } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AsyncPipe, NgIf, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="clinnova-app">
      <nav class="sidebar" *ngIf="isAuthenticated()">
        <h1>CLINNOVA</h1>
        <div class="user-info" *ngIf="user$ | async as user">
          <p>{{ user.name || user.email }}</p>
        </div>
        <ul class="nav-list">
<li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
          <li><a routerLink="/doctors" routerLinkActive="active">Find Doctors</a></li>
          <li><a routerLink="/appointments" routerLinkActive="active">My Appointments</a></li>
          <li><a routerLink="/records" routerLinkActive="active">Consultations</a></li>
          <li><a routerLink="/profile" routerLinkActive="active">Profile</a></li>
        </ul>
        <button class="logout-btn" (click)="logout()">Logout</button>
      </nav>
      <main class="app-main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .clinnova-app {
      display: flex;
      min-height: 100vh;
    }
    .sidebar {
      width: 250px;
      background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2rem 1rem;
    }
    .sidebar h1 {
      font-size: 1.5rem;
      margin-bottom: 2rem;
      text-align: center;
    }
    .sidebar ul {
      list-style: none;
      padding: 0;
    }
    .sidebar li {
      margin-bottom: 1rem;
    }
    .sidebar a {
      color: white;
      text-decoration: none;
      display: block;
      padding: 0.75rem;
      border-radius: 8px;
      transition: background 0.2s;
    }
    .sidebar a:hover {
      background: rgba(255,255,255,0.2);
    }

    .sidebar a.active {
      background: rgba(255,255,255,0.25);
      box-shadow: inset 0 0 0 1px rgba(255,255,255,0.25);
    }

    main {
      flex: 1;
      padding: 2rem;
    }
    .user-info {
      background: rgba(255,255,255,0.2);
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      text-align: center;
    }
    .user-info p {
      margin: 0;
      font-weight: 500;
    }
    .logout-btn {
      margin-top: 2rem;
      width: 100%;
      padding: 0.75rem;
      background: rgba(255,255,255,0.2);
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .logout-btn:hover {
      background: rgba(255,255,255,0.3);
    }
  `]
})
export class AppComponent {
  title = 'clinnova';
  private authService = inject(AuthService);
  public user$ = this.authService.currentUser$;

  logout() {
    this.authService.logout();
  }

  isAuthenticated() {
    return this.authService.isAuthenticated();
  }
}

