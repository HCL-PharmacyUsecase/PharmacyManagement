import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../src/environments/environment';
import { DashboardStats, RevenueDataPoint, TopSellingMedicine, RecentOrder } from '../models/dashboard';
import { Order, OrderStatus } from '../models/order';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private baseUrl = environment.apiUrl + '/admin';

  constructor(private http: HttpClient) {}

  /* ── Dashboard ── */
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.baseUrl}/dashboard/stats`);
  }

  getRevenueData(period: string = '6months'): Observable<RevenueDataPoint[]> {
    return this.http.get<RevenueDataPoint[]>(`${this.baseUrl}/dashboard/revenue?period=${period}`);
  }

  getTopSellingMedicines(limit: number = 5): Observable<TopSellingMedicine[]> {
    return this.http.get<TopSellingMedicine[]>(`${this.baseUrl}/dashboard/top-selling?limit=${limit}`);
  }

  getRecentOrders(limit: number = 10): Observable<RecentOrder[]> {
    return this.http.get<RecentOrder[]>(`${this.baseUrl}/dashboard/recent-orders?limit=${limit}`);
  }

  /* ── Orders ── */
  getAllOrders(params?: {
    status?: OrderStatus;
    search?: string;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortDir?: string;
  }): Observable<{ items: Order[]; totalCount: number }> {
    const query = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return this.http.get<{ items: Order[]; totalCount: number }>(`${this.baseUrl}/orders${query}`);
  }

  getOrderById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/orders/${id}`);
  }

  updateOrderStatus(id: number, status: OrderStatus): Observable<Order> {
    return this.http.patch<Order>(`${this.baseUrl}/orders/${id}/status`, { status });
  }
}