import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Medicine, MedicineFormData } from '../models/medicine';
import { Category, CategoryFormData } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class MedicineService {
  private baseUrl = environment.apiUrl + '/admin/medicines';
  private categoryUrl = environment.apiUrl + '/admin/categories';

  constructor(private http: HttpClient) {}

  /* ── Medicines CRUD ── */
  getMedicines(params?: {
    search?: string;
    categoryId?: number;
    requiresPrescription?: boolean;
    isActive?: boolean;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortDir?: string;
  }): Observable<{ items: Medicine[]; totalCount: number }> {
    const query = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return this.http.get<{ items: Medicine[]; totalCount: number }>(`${this.baseUrl}${query}`);
  }

  getMedicineById(id: number): Observable<Medicine> {
    return this.http.get<Medicine>(`${this.baseUrl}/${id}`);
  }

  createMedicine(data: MedicineFormData): Observable<Medicine> {
    return this.http.post<Medicine>(this.baseUrl, data);
  }

  updateMedicine(id: number, data: MedicineFormData): Observable<Medicine> {
    return this.http.put<Medicine>(`${this.baseUrl}/${id}`, data);
  }

  deleteMedicine(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  toggleMedicineStatus(id: number, isActive: boolean): Observable<Medicine> {
    return this.http.patch<Medicine>(`${this.baseUrl}/${id}/toggle-status`, { isActive });
  }

  /* ── Categories CRUD ── */
  getCategories(params?: {
    search?: string;
    isActive?: boolean;
    page?: number;
    pageSize?: number;
  }): Observable<{ items: Category[]; totalCount: number }> {
    const query = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return this.http.get<{ items: Category[]; totalCount: number }>(`${this.categoryUrl}${query}`);
  }

  getAllActiveCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.categoryUrl}/active`);
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.categoryUrl}/${id}`);
  }

  createCategory(data: CategoryFormData): Observable<Category> {
    return this.http.post<Category>(this.categoryUrl, data);
  }

  updateCategory(id: number, data: CategoryFormData): Observable<Category> {
    return this.http.put<Category>(`${this.categoryUrl}/${id}`, data);
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.categoryUrl}/${id}`);
  }

  toggleCategoryStatus(id: number, isActive: boolean): Observable<Category> {
    return this.http.patch<Category>(`${this.categoryUrl}/${id}/toggle-status`, { isActive });
  }
}