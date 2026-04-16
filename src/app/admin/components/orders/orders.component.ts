import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageEvent} from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { AdminService } from '../../services/admin.service';
import { Order, OrderStatus, ORDER_STATUS_OPTIONS, ORDER_STATUS_COLORS } from '../../models/order';
import { DataTableColumn } from '../data-table/data-table.component';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css'],
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  totalCount = 0;
  loading = false;

  searchQuery = '';
  selectedStatus: string = '';
  pageSize = 10;
  pageIndex = 0;
  sortBy = 'createdAt';
  sortDir = 'desc';

  statusOptions = ORDER_STATUS_OPTIONS;
  statusColors = ORDER_STATUS_COLORS;

  @ViewChild('actionsTpl') actionsTpl!: TemplateRef<any>;

  columns: DataTableColumn[] = [
    { def: 'orderNumber', header: 'Order #', width: '140px', sortable: true },
    { def: 'customerName', header: 'Customer', sortable: true },
    { def: 'items', header: 'Items', width: '80px', sortable: false, align: 'center' },
    { def: 'totalAmount', header: 'Total', width: '120px', sortable: true, align: 'right' },
    { def: 'status', header: 'Status', width: '140px', sortable: true, align: 'center' },
    { def: 'createdAt', header: 'Date', width: '130px', sortable: true },
  ];

  constructor(
    private adminService: AdminService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    const params: any = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
      sortBy: this.sortBy,
      sortDir: this.sortDir,
    };
    if (this.searchQuery) params.search = this.searchQuery;
    if (this.selectedStatus) params.status = this.selectedStatus;

    this.adminService.getAllOrders(params).subscribe({
      next: res => {
        this.orders = res.items;
        this.totalCount = res.totalCount;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Failed to load orders.', 'Dismiss', { duration: 4000 });
      },
    });
  }

  onSearch(): void {
    this.pageIndex = 0;
    this.loadOrders();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedStatus = '';
    this.pageIndex = 0;
    this.loadOrders();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadOrders();
  }

  onSortChange(event: Sort): void {
    this.sortBy = event.active;
    this.sortDir = event.direction || 'desc';
    this.pageIndex = 0;
    this.loadOrders();
  }

  viewOrder(order: Order): void {
    this.router.navigate(['/admin/orders', order.id]);
  }

  updateStatus(order: Order, newStatus: OrderStatus): void {
    this.adminService.updateOrderStatus(order.id, newStatus).subscribe({
      next: () => {
        order.status = newStatus;
        this.snackBar.open(`Order status updated to ${newStatus}.`, 'Dismiss', { duration: 3000 });
      },
      error: () => this.snackBar.open('Failed to update status.', 'Dismiss', { duration: 4000 }),
    });
  }

  formatCurrency(value: number): string {
    return '₹' + value.toLocaleString('en-IN');
  }

  getStatusChipColor(status: string): string {
    return this.statusColors[status as OrderStatus] || '';
  }
}