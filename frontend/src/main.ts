import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { apiInterceptor } from './app/services/api.interceptor';
import { authGuard } from './app/guards/auth.guard';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', redirectTo: '/login', pathMatch: 'full' },
      { path: 'login', loadComponent: () => import('./app/login/login.component').then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./app/register/register.component').then(m => m.RegisterComponent) },
      { path: 'dashboard', loadComponent: () => import('./app/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [authGuard] },
      { path: 'doctors', loadComponent: () => import('./app/doctors/doctors.component').then(m => m.DoctorsComponent), canActivate: [authGuard] },
      { path: 'appointments', loadComponent: () => import('./app/appointments/appointments.component').then(m => m.AppointmentsComponent), canActivate: [authGuard] },
      { path: 'records', loadComponent: () => import('./app/records/records.component').then(m => m.RecordsComponent), canActivate: [authGuard] },
      { path: 'profile', loadComponent: () => import('./app/profile/profile.component').then(m => m.ProfileComponent), canActivate: [authGuard] },
      { path: 'index', redirectTo: '/', pathMatch: 'full' },
      { path: '**', redirectTo: '/dashboard' }
    ]),
    provideHttpClient(withInterceptors([apiInterceptor])),


    importProvidersFrom(BrowserAnimationsModule)
  ]
}).catch(err => console.error(err));

