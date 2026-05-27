# CLINNOVA - Clinic Appointment Booking & Consultation Management System

## Overview
Production-ready responsive web application for:
- Patient appointment booking
- Doctor appointment management  
- Consultation record & prescription management

**Tech Stack:**
- Frontend: Angular 18+
- Backend: ASP.NET Core 8 Web API
- Database: SQL Server
- Auth: JWT + Refresh Tokens
- Roles: Patient, Doctor, Admin

## Project Structure
```
Clinicpro/
├── backend/           # ASP.NET Core Web API
├── frontend/          # Angular 18 App
├── database/          # SQL Scripts & Migrations
└── docs/             # Documentation
```

## Setup Instructions
1. **Backend**: `cd backend &amp;&amp; dotnet restore &amp;&amp; dotnet ef migrations add Initial &amp;&amp; dotnet ef database update`
2. **Frontend**: `cd frontend &amp;&amp; npm install &amp;&amp; ng serve`
3. **Database**: Run scripts in `database/` against SQL Server

## API Documentation
Swagger at `https://localhost:7000/swagger`

## Key Features
- ✅ Patient Registration/Login
- ✅ Doctor Search & Appointment Booking
- ✅ Real-time Slot Management
- ✅ Consultation Records & PDF Prescriptions
- ✅ Role-based Access Control
- ✅ Responsive SaaS UI
- ✅ Audit Logging

**MVP Complete - Ready for Production Deployment**

