import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Record {
  id: number;
  date: string;
  doctor: string;
  diagnosis: string;
  medications: string[];
  notes: string;
}

@Injectable({
  providedIn: 'root'
})
export class RecordsService {
  private apiUrl = `${environment.apiUrl}/records`;

  constructor(private http: HttpClient) {}

  getRecords(): Observable<Record[]> {
    return this.http.get<Record[]>(this.apiUrl);
  }
}

