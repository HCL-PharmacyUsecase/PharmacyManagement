import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AdminService } from '../../services/admin.service';
import { Order, OrderStatus, ORDER_STATUS_OPTIONS } from '../../models/order';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.css'],
})
export class OrderDetailComponent implements OnInit {
  order!: Order;
  loading = true;
  error = '';
  statusOptions = ORDER_STATUS_OPTIONS;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadOrder(+id);
    }
  }

  loadOrder(id: number): void {
    this.loading = true;
    this.adminService.getOrderById(id).subscribe({
      next: order => {
        this.order = order;
        this.loading = false;
      },
      error: () => {
        this.error = 'Order not found.';
        this.loading = false;
      },
    });
  }

  updateStatus(newStatus: OrderStatus): void {
    this.adminService.updateOrderStatus(this.order.id, newStatus).subscribe({
      next: () => {
        this.order.status = newStatus;
        this.snackBar.open(`Status updated to ${newStatus}.`, 'Dismiss', { duration: 3000 });
      },
      error: () => this.snackBar.open('Failed to update status.', 'Dismiss', { duration: 4000 }),
    });
  }

  goBack(): void {
    this.router.navigate(['/admin/orders']);
  }

  formatCurrency(value: number): string {
    return '₹' + value.toLocaleString('en-IN');
  }

  getStatusColorClass(status: string): string {
    const map: Record<string, string> = {
      Pending: 'status-pending',
      Confirmed: 'status-confirmed',
      Processing: 'status-processing',
      Shipped: 'status-shipped',
      Delivered: 'status-delivered',
      Cancelled: 'status-cancelled',
      Returned: 'status-returned',
    };
    return map[status] || '';
  }
}