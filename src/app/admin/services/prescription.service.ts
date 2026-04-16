import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Prescription, PrescriptionStatus } from '../models/prescription';

@Injectable({
  providedIn: 'root',
})
export class PrescriptionService {
  private baseUrl = environment.apiUrl + '/admin/prescriptions';

  constructor(private http: HttpClient) {}

  getPrescriptions(params?: {
    status?: PrescriptionStatus;
    search?: string;
    page?: number;
    pageSize?: number;
  }): Observable<{ items: Prescription[]; totalCount: number }> {
    const query = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return this.http.get<{ items: Prescription[]; totalCount: number }>(`${this.baseUrl}${query}`);
  }

  getPrescriptionById(id: number): Observable<Prescription> {
    return this.http.get<Prescription>(`${this.baseUrl}/${id}`);
  }

  approvePrescription(id: number): Observable<Prescription> {
    return this.http.patch<Prescription>(`${this.baseUrl}/${id}/approve`, {});
  }

  rejectPrescription(id: number, reason: string): Observable<Prescription> {
    return this.http.patch<Prescription>(`${this.baseUrl}/${id}/reject`, { rejectionReason: reason });
  }
}