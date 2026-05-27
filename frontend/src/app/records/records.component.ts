import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RecordsService, Record } from '../services/records.service';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  template: `
    <div class="records-page">
      <h1>Consultation Records</h1>
      
      <div class="records-list">
        <div *ngIf="!(records$ | async); else recordsList" class="loading">
          <p>Loading records...</p>
        </div>
        <ng-template #recordsList>
          <div class="record-card" *ngFor="let record of records$ | async">
            <div class="record-header">
              <h3>{{record.doctor}} - {{record.date}}</h3>
              <span class="diagnosis">{{record.diagnosis}}</span>
            </div>
            <div class="medications">
              <strong>Medications:</strong>
              <span *ngFor="let med of record.medications" class="med-tag">{{med}}</span>
            </div>
            <div class="notes">{{record.notes}}</div>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .records-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .record-card {
      border-left: 4px solid #667eea;
      padding: 1.5rem;
      background: #f8fafc;
      border-radius: 8px;
    }
    .med-tag {
      display: inline-block;
      background: #e0e7ff;
      color: #3730a3;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      margin-right: 0.5rem;
      margin-top: 0.5rem;
      font-size: 0.875rem;
    }
    .loading {
      text-align: center;
      padding: 2rem;
      color: #6b7280;
    }
  `]
})
export class RecordsComponent {
  private recordsService = inject(RecordsService);
  records$ = this.recordsService.getRecords();
}

