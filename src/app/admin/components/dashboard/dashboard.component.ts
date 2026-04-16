import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AdminService } from '../../services/admin.service';
import { DashboardStats, RevenueDataPoint, TopSellingMedicine, RecentOrder } from '../../models/dashboard';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  stats!: DashboardStats;
  revenueData: RevenueDataPoint[] = [];
  topSelling: TopSellingMedicine[] = [];
  recentOrders: RecentOrder[] = [];
  loading = true;
  error = '';
  maxRevenue: number = 0;
  constructor(
    private adminService: AdminService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
    this.maxRevenue = Math.max(...this.revenueData.map(d => d.revenue), 0);
  }

  loadDashboard(): void {
    this.loading = true;
    this.error = '';

    this.adminService.getDashboardStats().subscribe({
      next: stats => {
        this.stats = stats;
        this.loading = false;
      },
      error: err => {
        this.error = 'Failed to load dashboard data.';
        this.loading = false;
        this.snackBar.open(this.error, 'Dismiss', { duration: 4000 });
      },
    });
    this.adminService.getRevenueData('6months').subscribe({
      next: data => {
        this.revenueData = data;
        this.buildChart();
      },
    });

    this.adminService.getTopSellingMedicines(5).subscribe({
      next: data => this.topSelling = data,
    });

    this.adminService.getRecentOrders(8).subscribe({
      next: data => this.recentOrders = data,
    });
  }

  /* Simple bar chart drawn with pure DOM */
  buildChart(): void {
    // Chart rendering handled in template with inline styles
  }

  getStatusColor(status: string): string {
    const map: Record<string, string> = {
      Pending: '#f59e0b',
      Confirmed: '#3b82f6',
      Processing: '#8b5cf6',
      Shipped: '#0d9488',
      Delivered: '#10b981',
      Cancelled: '#ef4444',
      Returned: '#f97316',
    };
    return map[status] || '#94a3b8';
  }

  formatCurrency(value: number): string {
    return '₹' + value.toLocaleString('en-IN');
  }
}